# Feedback-Flow

**A micro-SaaS exit-intent feedback platform with enterprise-grade security and full white-label customization.**

Capture exit-intent feedback with beautiful, branded popups. Full-stack application with React frontend and Node.js backend.

---

## ✨ Key Features

🎯 **Instant Exit-Intent Detection** - Captures visitors before they leave (0ms display delay)  
🔒 **Secure Embed Scripts** - Domain whitelisting + unique site keys  
🎨 **Full White-Label Branding** - Logo, colors, 1400+ fonts, custom CSS  
📊 **Real-Time Analytics** - Beautiful dashboard with charts and insights  
⚡ **Blazing Fast** - Preloaded iframe for instant popup display  
🌐 **Production Ready** - Vercel deployment, Supabase integration  
💎 **Modern Stack** - React + Vite + Tailwind + shadcn/ui + Express + Supabase  

---

## 🚀 Quick Start (Monorepo Setup)

### 1. Install All Dependencies

```bash
# Install both backend and frontend dependencies
npm run install:all

# OR install separately:
npm install              # Backend
cd frontend && npm install  # Frontend
```

### 2. Configure Environment Variables

**Backend** (create `.env` in root):
```env
JWT_SECRET=your-secret-key-min-32-chars
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key
PORT=3000
```

**Frontend** (create `frontend/.env`):
```env
VITE_API_URL=http://localhost:3000
```

### 3. Setup Database

```bash
# Go to Supabase SQL Editor and run:
# SUPABASE_COMPLETE_SETUP.sql
```

### 4. Seed Demo Data (Optional)

```bash
npm run seed
```

Demo account: `demo@feedback-flow.test` / `Password123!`

### 5. Start Development Servers

```bash
# Run both frontend and backend together
npm run dev:all

# Backend: http://localhost:3000
# Frontend: http://localhost:5173
```

---

## 📖 Documentation

- **[MONOREPO_GUIDE.md](./MONOREPO_GUIDE.md)** - Complete monorepo workflow guide
- **[FRONTEND_SETUP.md](./FRONTEND_SETUP.md)** - Frontend-specific setup and development
- **[API_REFERENCE.md](./API_REFERENCE.md)** - Complete API documentation
- **[PROJECT.md](./PROJECT.md)** - Technical architecture and design decisions
- **[GETTING_STARTED.md](./GETTING_STARTED.md)** - Quick setup guide

---

## 🏗️ Project Structure

```
feedback-flow/
├── frontend/           # React + Vite frontend
│   ├── src/
│   │   ├── components/  # UI components (shadcn/ui)
│   │   ├── pages/       # Page components
│   │   ├── lib/         # API client & utilities
│   │   └── store/       # Zustand stores
│   ├── package.json
│   └── vite.config.js
├── server/             # Node.js + Express backend
│   ├── routes/         # API endpoints
│   ├── middlewares/    # Auth, rate limiting
│   └── index.js
├── scripts/
│   └── seed.js        # Database seeding
└── package.json       # Root scripts (backend + monorepo)
```

---

## 🎨 Features

### Backend
- ✅ RESTful API with JWT authentication
- ✅ Multiple-choice feedback questions
- ✅ Domain whitelisting for security
- ✅ Exit-intent embed script generation
- ✅ Logo upload to Supabase Storage
- ✅ Rate limiting and security headers
- ✅ Vercel serverless deployment

### Frontend
- ✅ Beautiful landing page with pricing
- ✅ Authentication (login/signup)
- ✅ Analytics dashboard with charts
- ✅ Feedback viewer with CSV export
- ✅ Questions management (CRUD)
- ✅ Design customizer (logo, colors, fonts, CSS)
- ✅ Embed setup with instructions
- ✅ Domain management
- ✅ Settings page
- ✅ Dark mode toggle
- ✅ Fully responsive (mobile-first)
- ✅ Smooth animations (Framer Motion)

### Embed Script
```html
<!-- One-line installation -->
<script src="https://yourapp.com/embed/SITE_KEY.js"></script>
```

---

## 📜 Available Scripts

### Monorepo Scripts (from root)

```bash
npm run dev              # Start backend only
npm run dev:frontend     # Start frontend only
npm run dev:all          # Start both (recommended)
npm start               # Production backend server
npm run seed            # Seed demo data
npm test                # Run backend tests
npm run install:all     # Install all dependencies
npm run build:frontend  # Build frontend for production
```

### Frontend Scripts (from `frontend/`)

```bash
npm run dev             # Start Vite dev server
npm run build           # Build for production
npm run preview         # Preview production build
```

---

## 🚀 Deployment

### Backend → Vercel

1. Push to GitHub
2. Import to Vercel
3. Root directory: `.` (project root)
4. Set environment variables:
   ```
   JWT_SECRET=...
   SUPABASE_URL=...
   SUPABASE_SERVICE_KEY=...
   NODE_ENV=production
   ```
5. Deploy

### Frontend → Vercel/Netlify

1. Same repository
2. Root directory: `frontend`
3. Build command: `npm run build`
4. Output directory: `dist`
5. Set environment variable:
   ```
   VITE_API_URL=https://your-backend.vercel.app
   ```
6. Deploy

**vercel.json** is already configured for backend.

---

## 💻 Tech Stack

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express
- **Database**: Supabase PostgreSQL
- **Storage**: Supabase Storage (CDN)
- **Auth**: JWT + Bcrypt
- **Deployment**: Vercel Serverless

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix + Tailwind)
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Forms**: React Hook Form + Zod
- **Routing**: React Router v6
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel / Netlify

---

## 🎯 What Makes This Special

### Security
✅ Unique site keys per customer  
✅ Domain whitelisting  
✅ Multiple validation layers  
✅ Secure iframe isolation  

### Performance
✅ Preloaded iframe (0ms display)  
✅ CDN logo delivery  
✅ Instant exit detection (no delay)  
✅ Lazy-loaded fonts  

### Customization
✅ Full brand control  
✅ 1400+ Google Fonts  
✅ Custom CSS editor  
✅ Logo upload  
✅ 4 color pickers  

### User Experience
✅ Simple 1-line embed  
✅ Beautiful responsive design  
✅ Loading spinners  
✅ Clear error messages  
✅ Intuitive dashboard  

---

## 📜 License

MIT License - See [LICENSE](./LICENSE)

---

## 🆘 Support

**For detailed information**:

- 📦 [MONOREPO_GUIDE.md](./MONOREPO_GUIDE.md) - Monorepo workflow
- 🎨 [FRONTEND_SETUP.md](./FRONTEND_SETUP.md) - Frontend development
- 📡 [API_REFERENCE.md](./API_REFERENCE.md) - API documentation
- 🏗️ [PROJECT.md](./PROJECT.md) - Architecture details
- 🚀 [GETTING_STARTED.md](./GETTING_STARTED.md) - Quick start

---

## 🎯 What Makes This Special

### Security
✅ Unique site keys per customer  
✅ Domain whitelisting  
✅ JWT authentication  
✅ Rate limiting  
✅ Secure iframe isolation  

### Performance
✅ Preloaded iframe (0ms display)  
✅ CDN logo delivery  
✅ Vite HMR for instant development  
✅ Code splitting & lazy loading  
✅ React Query caching  

### User Experience
✅ Beautiful, modern UI  
✅ Fully responsive design  
✅ Dark mode support  
✅ Smooth animations  
✅ Toast notifications  
✅ Loading states everywhere  

---

**Built with ❤️ for capturing valuable user insights**

**Frontend + Backend = Complete Solution** 🚀
