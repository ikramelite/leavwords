# 📦 Feedback-Flow Monorepo Guide

Complete guide for working with the Feedback-Flow monorepo containing both backend (Node.js + Express) and frontend (React + Vite).

---

## 🏗️ Project Structure

```
feedback-flow/
├── frontend/                # React + Vite frontend
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
├── server/                  # Node.js + Express backend
│   ├── routes/
│   ├── middlewares/
│   ├── utils/
│   └── index.js
├── scripts/
│   └── seed.js             # Database seeding
├── package.json            # Root package.json (backend + scripts)
├── vercel.json             # Backend deployment config
├── SUPABASE_COMPLETE_SETUP.sql
├── API_REFERENCE.md
├── PROJECT.md
├── GETTING_STARTED.md
├── FRONTEND_SETUP.md       # Frontend-specific guide
└── README.md               # Main README
```

---

## 🚀 Quick Start

### 1. Initial Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd feedback-flow

# Install all dependencies (backend + frontend)
npm run install:all

# OR install separately:
npm install              # Backend
cd frontend && npm install  # Frontend
```

### 2. Environment Configuration

**Backend** (create `.env` in root):
```env
JWT_SECRET=your-secret-key-min-32-chars
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key
PORT=3000
NODE_ENV=development
```

**Frontend** (create `frontend/.env`):
```env
VITE_API_URL=http://localhost:3000
```

### 3. Database Setup

1. Go to [Supabase](https://supabase.com) and create a project
2. Copy SQL from `SUPABASE_COMPLETE_SETUP.sql`
3. Run in Supabase SQL Editor
4. Get your `SUPABASE_URL` and `SUPABASE_SERVICE_KEY`

### 4. Seed Database (Optional)

```bash
npm run seed
```

Creates demo account:
- Email: `demo@feedback-flow.test`
- Password: `Password123!`

### 5. Run Development Servers

**Option A: Run everything together**
```bash
npm run dev:all
```

- Backend: `http://localhost:3000`
- Frontend: `http://localhost:5173`

**Option B: Run separately**

Terminal 1 (Backend):
```bash
npm run dev
```

Terminal 2 (Frontend):
```bash
npm run dev:frontend
```

---

## 📜 Available Scripts

### Root Level (Backend + Scripts)

```bash
npm run dev              # Start backend dev server
npm run dev:frontend     # Start frontend dev server
npm run dev:all          # Start both (concurrently)
npm start               # Start backend in production
npm run seed            # Seed database with demo data
npm test                # Run backend tests
npm run install:frontend # Install frontend dependencies
npm run install:all     # Install both backend and frontend
npm run build:frontend  # Build frontend for production
```

### Frontend Level (`cd frontend`)

```bash
npm run dev             # Start Vite dev server
npm run build           # Build for production
npm run preview         # Preview production build
npm run lint            # Lint with ESLint
```

---

## 🔄 Development Workflow

### Working on Backend

```bash
# Start backend only
npm run dev

# Make changes to files in server/
# Server auto-restarts with nodemon

# Test API endpoints
curl http://localhost:3000/api/health
```

### Working on Frontend

```bash
# Start both backend and frontend
npm run dev:all

# Make changes to files in frontend/src/
# Browser auto-refreshes with Vite HMR

# Frontend calls backend via proxy:
# Frontend: http://localhost:5173
# API calls: http://localhost:3000/api/*
```

### Working on Both

```bash
# Terminal 1: Backend
npm run dev

# Terminal 2: Frontend
npm run dev:frontend

# Terminal 3: Watch tests
npm run test:watch
```

---

## 📦 Adding Dependencies

### Backend Dependencies

```bash
# From root directory
npm install <package-name>
```

### Frontend Dependencies

```bash
# From frontend directory
cd frontend
npm install <package-name>
```

---

## 🌐 Deployment

### Option 1: Separate Deployments (Recommended)

**Backend → Vercel**

1. Push to GitHub
2. Import to Vercel
3. Set root directory: `.` (root)
4. Add environment variables (JWT_SECRET, SUPABASE_URL, etc.)
5. Deploy

**Frontend → Vercel/Netlify**

1. Same repository
2. Set root directory: `frontend`
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add environment variable: `VITE_API_URL=https://your-backend.vercel.app`
6. Deploy

### Option 2: Unified Deployment

Serve frontend from backend in production:

```javascript
// server/server.js
const path = require('path')

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/dist')))
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/dist/index.html'))
  })
}
```

Build steps:
```bash
npm run build:frontend
npm start
```

---

## 🧪 Testing

### Backend Tests

```bash
npm test              # Run all tests
npm run test:watch    # Watch mode
```

### Frontend Tests

```bash
cd frontend
npm run lint          # Lint with ESLint
```

---

## 📂 Working with Git

### .gitignore

Make sure you have:

```
# Backend
node_modules/
.env

# Frontend  
frontend/node_modules/
frontend/dist/
frontend/.env
frontend/.vite/

# Editor
.vscode/
.idea/
```

### Commit Strategy

```bash
# Backend changes
git commit -m "feat(backend): add new API endpoint"

# Frontend changes
git commit -m "feat(frontend): add analytics dashboard"

# Both
git commit -m "feat: integrate feedback export feature"
```

---

## 🔧 Common Tasks

### Add New Backend Route

1. Create route file in `server/routes/`
2. Register in `server/server.js`
3. Update `API_REFERENCE.md`

### Add New Frontend Page

1. Create page component in `frontend/src/pages/`
2. Add route in `frontend/src/App.jsx`
3. Add navigation link if needed

### Add New UI Component

```bash
# Use existing shadcn/ui components
# Or create custom in frontend/src/components/
```

### Update API Endpoint

1. Modify backend route
2. Update `frontend/src/lib/api.js`
3. Update components using the API
4. Test with both dev servers running

---

## 🐛 Troubleshooting

### "EADDRINUSE: Port 3000 already in use"

```bash
# Kill process on port 3000
# macOS/Linux:
lsof -ti:3000 | xargs kill

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### "Cannot connect to backend"

- Backend must be running on port 3000
- Check `VITE_API_URL` in `frontend/.env`
- Verify Vite proxy in `frontend/vite.config.js`

### "Module not found"

```bash
# Reinstall all dependencies
rm -rf node_modules frontend/node_modules
npm run install:all
```

### CORS Errors

Backend CORS is configured for development. Check `server/server.js` for CORS settings.

---

## 📊 Monitoring

### Development

- Backend logs: Terminal running `npm run dev`
- Frontend logs: Browser console
- React Query Devtools: Available in development mode

### Production

- Backend: Vercel logs
- Frontend: Browser console + Vercel analytics

---

## 🎯 Best Practices

### Code Organization

- **Backend**: Follow Express conventions, use middleware, separate concerns
- **Frontend**: Component composition, custom hooks, centralized API calls

### State Management

- **Auth**: Zustand store (`frontend/src/store/auth-store.js`)
- **Server Data**: TanStack Query (automatic caching)
- **UI State**: React useState/useContext

### Error Handling

- **Backend**: Try-catch blocks, return proper HTTP status codes
- **Frontend**: Toast notifications, error boundaries

### Performance

- **Backend**: Database indexing, caching, rate limiting
- **Frontend**: Code splitting, lazy loading, memoization

---

## 📚 Documentation

- `README.md` - Project overview
- `PROJECT.md` - Complete technical documentation
- `API_REFERENCE.md` - API endpoints and examples
- `GETTING_STARTED.md` - Quick setup guide
- `FRONTEND_SETUP.md` - Frontend-specific guide (this file)
- `MONOREPO_GUIDE.md` - Monorepo workflow

---

## ✅ Pre-Deployment Checklist

### Backend

- [ ] All environment variables configured
- [ ] Database migrations run
- [ ] API tests passing
- [ ] Rate limiting configured
- [ ] CORS configured for production domain

### Frontend

- [ ] `VITE_API_URL` points to production API
- [ ] Build succeeds without errors
- [ ] All routes accessible
- [ ] Dark mode works
- [ ] Mobile responsive

### Both

- [ ] SSL/HTTPS enabled
- [ ] Environment variables secured
- [ ] Error monitoring set up
- [ ] Backup strategy in place

---

## 🆘 Getting Help

- Check `PROJECT.md` for architecture details
- Review `API_REFERENCE.md` for API documentation
- Check GitHub Issues
- Review commit history for examples

---

**Happy Building! 🚀**

