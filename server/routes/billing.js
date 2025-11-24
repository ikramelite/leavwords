const express = require('express');
const crypto = require('crypto');
const { getSupabaseClient } = require('../supabaseClient');

const router = express.Router();

function getVariantsFromEnv() {
  return {
    standard: {
      monthly: process.env.LEMON_VARIANT_STANDARD_MONTHLY,
      yearly: process.env.LEMON_VARIANT_STANDARD_YEARLY,
    },
    business: {
      monthly: process.env.LEMON_VARIANT_BUSINESS_MONTHLY,
      yearly: process.env.LEMON_VARIANT_BUSINESS_YEARLY,
    },
  };
}

function mapVariantIdToTier(variantId) {
  const variants = getVariantsFromEnv();
  const id = String(variantId || '');
  if (!id) return null;
  if (id === String(variants.standard.monthly) || id === String(variants.standard.yearly)) {
    return 'standard';
  }
  if (id === String(variants.business.monthly) || id === String(variants.business.yearly)) {
    return 'business';
  }
  return null;
}

const { checkoutLimiter } = require('../middlewares/rateLimiter');

// POST /api/billing/checkout
router.post('/checkout', checkoutLimiter, async (req, res) => {
  try {
    const { plan, interval } = req.body || {};
    const userId = req.user?.id;
    const email = req.user?.email;

    if (!userId || !email) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const allowedPlans = new Set(['standard', 'business']);
    const allowedIntervals = new Set(['monthly', 'yearly']);
    const selectedPlan = String(plan || '').toLowerCase();
    const selectedInterval = String(interval || '').toLowerCase();

    if (!allowedPlans.has(selectedPlan) || !allowedIntervals.has(selectedInterval)) {
      return res.status(400).json({ error: 'Invalid plan or interval' });
    }

    const variants = getVariantsFromEnv();
    const variantId = variants[selectedPlan]?.[selectedInterval];
    if (!variantId) {
      return res.status(400).json({ error: 'Variant not configured' });
    }

    const appBaseUrl = process.env.APP_BASE_URL || 'http://localhost:5173';

    // Hosted checkout URL (Lemon Squeezy)
    const url =
      `https://store.lemonsqueezy.com/checkout/buy/${encodeURIComponent(variantId)}` +
      `?checkout[email]=${encodeURIComponent(email)}` +
      `&checkout[custom][user_id]=${encodeURIComponent(userId)}` +
      `&checkout[custom][plan]=${encodeURIComponent(selectedPlan)}` +
      `&checkout[success_url]=${encodeURIComponent(`${appBaseUrl}/pricing?status=success`)}` +
      `&checkout[cancel_url]=${encodeURIComponent(`${appBaseUrl}/pricing?status=cancel`)}`;

    return res.json({ url });
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('Checkout error', e);
    return res.status(500).json({ error: 'Failed to create checkout' });
  }
});

// Raw webhook handler (mounted with express.raw in server.js)
async function webhook(req, res) {
  try {
    const signature = req.headers['x-signature'] || req.headers['X-Signature'];
    const primarySecret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET || '';
    const altSecret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET_ALT || '';
    if (!primarySecret && !altSecret) {
      return res.status(500).json({ error: 'Webhook secret not configured' });
    }
    if (!signature) {
      return res.status(400).json({ error: 'Missing signature' });
    }

    const rawBody = Buffer.isBuffer(req.body) ? req.body : Buffer.from(req.body || '');
    const primaryDigest = primarySecret
      ? crypto.createHmac('sha256', primarySecret).update(rawBody).digest('hex')
      : '';
    const altDigest = altSecret
      ? crypto.createHmac('sha256', altSecret).update(rawBody).digest('hex')
      : '';
    const validPrimary =
      primaryDigest &&
      signature.length === primaryDigest.length &&
      crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(primaryDigest));
    const validAlt =
      altDigest &&
      signature.length === altDigest.length &&
      crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(altDigest));
    const valid = Boolean(validPrimary || validAlt);

    if (!valid) {
      return res.status(400).json({ error: 'Invalid signature' });
    }

    const payload = JSON.parse(rawBody.toString('utf8'));
    const eventName =
      payload?.meta?.event_name ||
      payload?.event_name ||
      payload?.type ||
      '';

    const supabase = getSupabaseClient();

    // Idempotency: compute event key (prefer data.id; fallback to primary digest)
    const eventKey =
      String(payload?.data?.id || '') ||
      (primaryDigest || altDigest);
    if (!eventKey) {
      return res.status(400).json({ error: 'Missing event key' });
    }
    const { error: idemErr } = await supabase
      .from('billing_webhook_events')
      .upsert({ event_key: eventKey }, { onConflict: 'event_key', ignoreDuplicates: true });
    if (idemErr && idemErr.code !== '23505') {
      // unique violation would be 23505; any other error => 500 to trigger retry
      // eslint-disable-next-line no-console
      console.error('Webhook idempotency error', idemErr);
      return res.status(500).json({ error: 'Idempotency check failed' });
    }
    if (!idemErr) {
      // Inserted new event; continue. If duplicate, upsert with ignoreDuplicates does nothing and we proceed to handle safely
    }

    // Extract identifiers
    const variantId = String(
      payload?.data?.attributes?.variant_id ??
      payload?.data?.attributes?.first_subscription_item?.variant_id ??
      ''
    );
    const subscriptionId = String(payload?.data?.id || '');
    const attrs = payload?.data?.attributes || {};
    const userId = payload?.meta?.custom_data?.user_id || null;

    if (!userId) {
      // eslint-disable-next-line no-console
      console.warn('Webhook received without user_id in custom_data; skipping');
      return res.status(200).json({ ok: true });
    }

    // Upsert subscription canonical record
    const status = String(attrs.status || '').toLowerCase();
    const record = {
      user_id: userId,
      subscription_id: subscriptionId || `${userId}:${variantId}`,
      status,
      variant_id: variantId || null,
      product_id: attrs.product_id ? String(attrs.product_id) : null,
      customer_id: attrs.customer_id ? String(attrs.customer_id) : null,
      store_id: attrs.store_id ? String(attrs.store_id) : null,
      plan_tier: mapVariantIdToTier(variantId),
      renews_at: attrs.renews_at || null,
      ends_at: attrs.ends_at || null,
      trial_ends_at: attrs.trial_ends_at || null,
      paused: status === 'paused',
      updated_at: new Date().toISOString(),
    };
    const { error: upsertErr } = await supabase
      .from('subscriptions')
      .upsert(record, { onConflict: 'user_id,subscription_id' });
    if (upsertErr) {
      // eslint-disable-next-line no-console
      console.error('Webhook subscription upsert error', upsertErr);
      return res.status(500).json({ error: 'Failed to upsert subscription' });
    }

    // Update plan_tier immediately based on subscription status
    if (status === 'active' || status === 'on_trial') {
      const tier = mapVariantIdToTier(variantId);
      if (tier) {
        const { error: planErr } = await supabase.from('profiles').update({ plan_tier: tier }).eq('user_id', userId);
        if (planErr) {
          // eslint-disable-next-line no-console
          console.error('Webhook plan update error', planErr);
          return res.status(500).json({ error: 'Failed to update plan' });
        }
      }
    } else if (['cancelled', 'expired', 'unpaid', 'paused'].includes(status)) {
      const { error: planErr } = await supabase.from('profiles').update({ plan_tier: 'free' }).eq('user_id', userId);
      if (planErr) {
        // eslint-disable-next-line no-console
        console.error('Webhook downgrade plan update error', planErr);
        return res.status(500).json({ error: 'Failed to downgrade plan' });
      }
    }

    // Reconciliation will still ensure any missed downgrades run after ends_at.
    return res.status(200).json({ ok: true });
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('Webhook error', e);
    // Return 500 to allow provider to retry on transient failures
    return res.status(500).json({ error: 'Webhook processing failed' });
  }
}

module.exports = { router, webhook };

// Authenticated reconcile: downgrade users whose ended subscriptions passed ends_at
router.post('/reconcile', async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });
    const supabase = getSupabaseClient();
    const nowIso = new Date().toISOString();

    const { data: subs, error } = await supabase
      .from('subscriptions')
      .select('status, ends_at')
      .eq('user_id', userId)
      .in('status', ['cancelled', 'expired', 'unpaid', 'paused'])
      .lt('ends_at', nowIso);
    if (error) {
      // eslint-disable-next-line no-console
      console.error('Reconcile query error', error);
      return res.status(500).json({ error: 'Failed to query subscriptions' });
    }

    if (subs && subs.length > 0) {
      const { error: updErr } = await supabase.from('profiles').update({ plan_tier: 'free' }).eq('user_id', userId);
      if (updErr) {
        // eslint-disable-next-line no-console
        console.error('Reconcile downgrade error', updErr);
        return res.status(500).json({ error: 'Failed to downgrade plan' });
      }
    }
    return res.json({ ok: true, downgraded: Boolean(subs && subs.length > 0) });
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('Reconcile error', e);
    return res.status(500).json({ error: 'Reconcile failed' });
  }
});

// Cron reconcile for all users (guarded by CRON_SECRET header)
async function cronReconcile(req, res) {
  try {
    const secret = process.env.CRON_SECRET || '';
    const provided = req.headers['x-cron-secret'];
    if (!secret || !provided || provided !== secret) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const supabase = getSupabaseClient();
    const nowIso = new Date().toISOString();

    const { data: subs, error } = await supabase
      .from('subscriptions')
      .select('user_id')
      .in('status', ['cancelled', 'expired', 'unpaid', 'paused'])
      .lt('ends_at', nowIso);
    if (error) {
      // eslint-disable-next-line no-console
      console.error('Cron reconcile query error', error);
      return res.status(500).json({ error: 'Failed to query subscriptions' });
    }
    const userIds = Array.from(new Set((subs || []).map((s) => s.user_id))).filter(Boolean);
    if (userIds.length > 0) {
      const { error: updErr } = await supabase.from('profiles').update({ plan_tier: 'free' }).in('user_id', userIds);
      if (updErr) {
        // eslint-disable-next-line no-console
        console.error('Cron reconcile downgrade error', updErr);
        return res.status(500).json({ error: 'Failed to downgrade plans' });
      }
    }
    return res.json({ ok: true, downgradedCount: userIds.length });
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('Cron reconcile error', e);
    return res.status(500).json({ error: 'Cron reconcile failed' });
  }
}

module.exports.cronReconcile = cronReconcile;


