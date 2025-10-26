#!/usr/bin/env node

require('dotenv').config();

const { getSupabaseClient } = require('../server/supabaseClient');
const db = require('../server/dbConfig');

async function seed() {
  try {
    const email = 'demo@feedback-flow.test';
    const password = 'Password123!';
    
    const supabase = getSupabaseClient();
    // Ensure user exists in Supabase Auth
    const { data: existing, error: getErr } = await supabase.auth.admin.listUsers({ page: 1, perPage: 1, email })
    let authUserId;
    if (getErr) throw getErr;
    if (existing?.users?.length) {
      authUserId = existing.users[0].id;
      // eslint-disable-next-line no-console
      console.log('✓ Demo user already exists in auth.');
    } else {
      const { data: created, error: createErr } = await supabase.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { name: 'Demo User' } })
      if (createErr) throw createErr;
      authUserId = created.user.id;
      // eslint-disable-next-line no-console
      console.log('✓ Demo user created in auth.');
    }

    // Ensure profile row
    await db.ensureProfile(authUserId);

    // Create settings (upsert)
    await db.upsertSettings(authUserId, {
      survey_question: 'What stopped you from completing your purchase/signup today?',
      placeholder_text: 'Your feedback is valuable...',
      close_button_enabled: false,
      close_button_behavior: 'simple',
      close_button_delay: 5,
      show_on_every_page_load: true
    });

    // eslint-disable-next-line no-console
    console.log('\n=== Seed completed successfully! ===');
    // eslint-disable-next-line no-console
    console.log(`Email: ${email}`);
    // eslint-disable-next-line no-console
    console.log(`Password: ${password}`);
    // eslint-disable-next-line no-console
    const profile = await db.findUserById(authUserId);
    // eslint-disable-next-line no-console
    console.log(`API Key: ${profile.api_key}`);
    // eslint-disable-next-line no-console
    console.log(`Site Key: ${profile.site_key}`);
    // eslint-disable-next-line no-console
    console.log('===================================\n');
    
    process.exit(0);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('❌ Seed failed:', error.message);
    // eslint-disable-next-line no-console
    console.error(error);
    process.exit(1);
  }
}

seed();

