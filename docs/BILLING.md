# Lemon Squeezy Integration

## Required environment variables (server)
Copy `server/env.example` to `server/.env` (locally) or add these to your hosting env:

```
LEMONSQUEEZY_STORE_ID=
LEMONSQUEEZY_API_KEY=
LEMONSQUEEZY_WEBHOOK_SECRET=
LEMONSQUEEZY_WEBHOOK_SECRET_ALT=

LEMON_VARIANT_STANDARD_MONTHLY=
LEMON_VARIANT_STANDARD_YEARLY=
LEMON_VARIANT_BUSINESS_MONTHLY=
LEMON_VARIANT_BUSINESS_YEARLY=

APP_BASE_URL=http://localhost:5173
CRON_SECRET=
CHECKOUT_RATE_LIMIT_WINDOW=300000
CHECKOUT_RATE_LIMIT_MAX=10
```

## Endpoints
- `POST /api/billing/checkout` (auth required)
  - Body: `{ "plan": "standard" | "business", "interval": "monthly" | "yearly" }`
  - Returns: `{ "url": "https://store.lemonsqueezy.com/..." }`
- `POST /api/billing/webhook` (no auth, raw JSON)
  - Verifies `X-Signature` using `LEMONSQUEEZY_WEBHOOK_SECRET` (or `_ALT` during rotation)
  - Idempotent using `billing_webhook_events` table
  - Upserts canonical record into `subscriptions`
  - Updates `profiles.plan_tier` only when `status` is `active` or `on_trial`
- `POST /api/billing/reconcile` (auth required)
  - Downgrades to `free` if subscription is ended (e.g. `cancelled`, `expired`, `unpaid`, `paused`) and `ends_at` has passed
- `POST /api/billing/cron-reconcile` (guarded by `x-cron-secret`)
  - Performs the same downgrade for all affected users (use Vercel Cron)

## Variant mapping
Configure your Lemon Squeezy variant IDs in env:
- `LEMON_VARIANT_STANDARD_MONTHLY`
- `LEMON_VARIANT_STANDARD_YEARLY`
- `LEMON_VARIANT_BUSINESS_MONTHLY`
- `LEMON_VARIANT_BUSINESS_YEARLY`

## Database schema
We add two tables via `server/migrations/add_subscriptions_and_billing_events.sql`:
- `subscriptions`: stores canonical Lemon Squeezy subscription state keyed by `user_id` + `subscription_id`
- `billing_webhook_events`: stores `event_key` for webhook idempotency

## Cron setup (Vercel)
Create a Vercel Cron job (e.g., every hour) hitting:
- `POST https://<your-api-domain>/api/billing/cron-reconcile`
with header: `x-cron-secret: ${CRON_SECRET}`

## Testing
1. Set env vars locally and start backend + frontend.
2. From Pricing, choose Standard/Business and Monthly/Yearly; you should be redirected to Lemon hosted checkout.
3. In Lemon Squeezy, send a test webhook to `/api/billing/webhook` with your secret.
4. Verify `subscriptions` upserts and `billing_webhook_events` contains the event key.
5. Verify `profiles.plan_tier` updates to paid tier on `active`/`on_trial`.
6. After cancel, ensure downgrade happens only after `ends_at` via reconcile endpoint/cron.


