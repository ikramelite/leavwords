# 🚀 Getting Started with Feedback-Flow

**Quick setup guide for backend API**

---

## Step 1: Install Dependencies

```bash
npm install
```

---

## Step 2: Configure Environment

Create a `.env` file in the root directory:

```env
# Required
JWT_SECRET=your-secret-key-min-32-chars
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key

# Optional
PORT=3000
NODE_ENV=development
DOMAIN_CHECK_OFF=true
```

---

## Step 3: Setup Supabase Database

1. Go to https://supabase.com
2. Create a new project
3. Wait for setup to complete
4. Go to **SQL Editor**
5. Copy content from `SUPABASE_COMPLETE_SETUP.sql`
6. Run the SQL script

---

## Step 4: Seed Demo User (Optional)

```bash
npm run seed
```

This creates a demo account:
- **Email**: `demo@feedback-flow.test`
- **Password**: `Password123!`

---

## Step 5: Start the Server

```bash
npm run dev
```

Server will run on `http://localhost:3000`

---

## Step 6: Test the API

Use the API endpoints to:
- Create user accounts (POST `/api/auth/signup`)
- Login (POST `/api/auth/login`)
- Manage questions (CRUD at `/api/questions`)
- Configure popup settings (GET/PUT `/api/settings`)
- Manage domains (GET/PUT `/api/domains`)
- View feedback (GET `/api/feedback`)

---

## Step 7: Get Embed Script

After creating a user and adding questions, get the site_key from the user object and use:

```html
<script src="http://localhost:3000/embed/YOUR-SITE-KEY.js"></script>
```

Add this to any website to enable exit-intent feedback collection.

---

## 🚀 Deploy to Production

### Deploy to Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables:
   ```
   JWT_SECRET=your-production-secret
   SUPABASE_URL=https://xxx.supabase.co
   SUPABASE_SERVICE_KEY=your-key
   NODE_ENV=production
   ```
4. Deploy!

---

## ✅ You're Done!

Your Feedback-Flow API is ready to use!

---

## 📖 API Documentation

See **[PROJECT.md](./PROJECT.md)** for complete API reference and technical documentation.

