### Supabase Auth Integration Guide

This project has been upgraded to use Supabase Auth for all authentication. This guide shows how to configure Supabase, set environment variables, and run the app with email verification, password reset, and Google/Microsoft OAuth.

---

## 1) Prerequisites
- Supabase project created
- Access to Supabase Dashboard
- Local Node 18+ environment

---

## 2) Database setup
Run this file in the Supabase SQL editor:
- `SUPABASE_COMPLETE_SETUP.sql`

What it does:
- Introduces `profiles` table keyed by `auth.users.id`
- Rep points all FKs (`questions`, `feedback`, `settings`) to `profiles(user_id)`
- Enables RLS for all application tables

Note: Authentication credentials are managed by Supabase (`auth.users`); the project stores only profile/business data in `profiles` and related tables.

---

## 3) Supabase Dashboard configuration
1. Authentication → Email templates / Policies
   - Enable “Confirm email” on sign-up
2. Authentication → URL configuration
   - Add your site URL(s). For local dev, you can use: `http://localhost:5173`
3. Authentication → Providers
   - Google: enable and provide Client ID/Secret
   - Microsoft (Azure): enable and provide Client ID/Secret
   - The callback/redirect URL is managed by Supabase (the built-in callback). No custom API callback is needed.

---

## 4) Environment variables

Backend (`server/.env`):
```
SUPABASE_URL=YOUR_SUPABASE_URL
SUPABASE_SERVICE_KEY=YOUR_SUPABASE_SERVICE_ROLE_KEY

# Optional but recommended
PASSWORD_RESET_REDIRECT_TO=http://localhost:5173/reset-password
ALLOWED_ORIGINS=http://localhost:5173
NODE_ENV=development
```

Frontend (`frontend/.env`):
```
VITE_SUPABASE_URL=YOUR_SUPABASE_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
VITE_API_URL=http://localhost:3000
```

---

## 5) Install dependencies
```
cd frontend
npm i
```

Backend already uses `@supabase/supabase-js` via service role; frontend uses it via anon key.

---

## 6) OAuth and email/password flows

Frontend (key files):
- `frontend/src/pages/Signup.jsx`
  - Uses Supabase `signUp` and shows a “check email” prompt
- `frontend/src/pages/Login.jsx`
  - Uses `signInWithPassword`
  - Includes "Continue with Google" and "Continue with Microsoft" via `signInWithOAuth`
- `frontend/src/pages/ForgotPassword.jsx`
  - Starts the reset by calling backend: `POST /api/auth/forgot-password`
- `frontend/src/pages/ResetPassword.jsx`
  - Uses the Supabase recovery session to `auth.updateUser({ password })`
- `frontend/src/components/ProtectedRoute.jsx`
  - Restores session using Supabase on page load and requires verified email
- `frontend/src/store/auth-store.js`
  - Stores Supabase access token in `sb-access-token`

Backend (key files):
- `server/middlewares/auth.js`: Validates Supabase JWT using `auth.getUser(token)` and blocks non-verified emails
- `server/routes/auth-unified.js`:
  - `/signup`: Creates user via `auth.admin.createUser`, sends invite/verification, ensures profile
  - `/login`: Sign-in with password (helper for parity if used by the client); returns Supabase access token
  - `/forgot-password`: Starts a password reset email with redirect to `PASSWORD_RESET_REDIRECT_TO`
- `server/supabaseDb.js`: Uses `profiles` for user data and business settings
- `server/server.js`: No custom JWT; all protected routes rely on `requireAuth`

---

## 7) Development workflow
1. Start backend (e.g., via your existing process; Vercel serverless or local Express)
2. Start frontend
   ```
   cd frontend
   npm run dev
   ```
3. Visit `http://localhost:5173`
4. Sign up; check email for verification link; then log in
5. Try OAuth (Google/Microsoft) once configured in the Supabase Dashboard
6. Test forgot/reset password flow

---

## 8) Seeding demo data
The seed script now uses Supabase Admin APIs and ensures a matching `profiles` row:
- `scripts/seed.js`

Run with required backend env vars set. It creates (or finds) a demo auth user, ensures a `profiles` row, and upserts default settings.

---

## 9) Notes and troubleshooting
- Ensure `SUPABASE_SERVICE_KEY` is set for the backend; do NOT expose it on the frontend
- Ensure `VITE_SUPABASE_ANON_KEY` is an anon key (safe for client)
- If OAuth redirects to your app but you aren’t logged in, double-check domain/URL settings in Supabase → Authentication → URL configuration
- If protected endpoints return 401/403, verify you’re sending the `Authorization: Bearer <sb-access-token>` header (handled automatically by `frontend/src/lib/api.js`)
- If password reset page shows “Invalid or expired reset link”, ensure your reset link redirect matches `PASSWORD_RESET_REDIRECT_TO`

---

## 10) Summary of key changes
- Replaced custom auth with Supabase Auth
- Added `profiles` table referencing `auth.users`
- Enforced verified emails on all protected routes
- Implemented forgot/reset password via Supabase
- Added Google and Microsoft OAuth sign-in


