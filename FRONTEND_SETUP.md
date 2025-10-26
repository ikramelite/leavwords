# 🚀 Frontend Setup Guide

Complete guide to set up and run the Feedback-Flow React frontend.

---

## 📋 Prerequisites

- Node.js 18+ installed
- Backend server running on `http://localhost:3000`
- npm or yarn package manager

---

## 🛠️ Installation

### Option 1: Install Everything at Once

From the project root:

```bash
# Install both backend and frontend dependencies
npm run install:all
```

### Option 2: Install Frontend Only

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install
```

---

## ⚙️ Environment Configuration

1. Create `.env` file in the `frontend/` directory:

```bash
cd frontend
cp .env.example .env
```

2. Configure the API URL in `.env`:

```env
VITE_API_URL=http://localhost:3000
```

For production:
```env
VITE_API_URL=https://your-production-api.com
```

---

## 🚀 Running the Frontend

### Development Mode

**Option 1: Run frontend only**

```bash
cd frontend
npm run dev
```

Frontend will be available at: `http://localhost:5173`

**Option 2: Run both frontend and backend together (from root)**

```bash
npm run dev:all
```

This runs:
- Backend on `http://localhost:3000`
- Frontend on `http://localhost:5173`

**Option 3: Separate terminals**

Terminal 1 (Backend):
```bash
npm run dev
```

Terminal 2 (Frontend):
```bash
npm run dev:frontend
```

---

## 📦 Building for Production

### Build Frontend

```bash
# From root
npm run build:frontend

# OR from frontend folder
cd frontend
npm run build
```

Output will be in `frontend/dist/`

### Preview Production Build

```bash
cd frontend
npm run preview
```

---

## 🎯 Features Included

### Pages

✅ **Landing Page** - Beautiful marketing site with features and pricing  
✅ **Authentication** - Login and signup with JWT  
✅ **Dashboard** - Analytics with Recharts visualizations  
✅ **Feedback Viewer** - View, filter, and export feedback as CSV  
✅ **Questions Manager** - CRUD operations for feedback questions  
✅ **Design Customizer** - Logo upload, color pickers, font selection, CSS editor  
✅ **Embed Setup** - Copy embed code with instructions  
✅ **Domain Management** - Whitelist allowed domains  
✅ **Settings** - Account info and popup behavior configuration  

### UI Features

✅ **Dark Mode** - Toggle between light and dark themes  
✅ **Responsive Design** - Mobile-first, works on all screen sizes  
✅ **Animations** - Smooth transitions with Framer Motion  
✅ **Toast Notifications** - User feedback for actions  
✅ **Loading States** - Skeleton loaders and spinners  
✅ **Form Validation** - React Hook Form + Zod schemas  
✅ **Protected Routes** - Authentication required for dashboard  

---

## 🎨 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Accessible UI components (Radix + Tailwind)
- **TanStack Query** - Data fetching and caching
- **Zustand** - State management
- **React Router v6** - Client-side routing
- **React Hook Form** - Form handling
- **Zod** - Schema validation
- **Recharts** - Data visualization
- **Framer Motion** - Animations
- **Lucide React** - Icon library

---

## 📁 Project Structure

```
frontend/
├── public/              # Static assets
│   └── vite.svg
├── src/
│   ├── components/      # Reusable components
│   │   ├── ui/         # shadcn/ui components
│   │   ├── DashboardLayout.jsx
│   │   └── ProtectedRoute.jsx
│   ├── contexts/        # React contexts
│   │   └── ThemeContext.jsx
│   ├── hooks/           # Custom hooks
│   │   └── use-toast.js
│   ├── lib/             # Utilities and API client
│   │   ├── api.js
│   │   └── utils.js
│   ├── pages/           # Page components
│   │   ├── dashboard/  # Dashboard pages
│   │   │   ├── Analytics.jsx
│   │   │   ├── Feedback.jsx
│   │   │   ├── Questions.jsx
│   │   │   ├── Design.jsx
│   │   │   ├── EmbedSetup.jsx
│   │   │   ├── Domains.jsx
│   │   │   └── Settings.jsx
│   │   ├── Landing.jsx
│   │   ├── Login.jsx
│   │   └── Signup.jsx
│   ├── store/           # Zustand stores
│   │   └── auth-store.js
│   ├── App.jsx          # Main app with routing
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── .env                 # Environment variables
├── .env.example         # Example env file
├── index.html           # HTML template
├── package.json
├── tailwind.config.js   # Tailwind configuration
├── vite.config.js       # Vite configuration
├── jsconfig.json        # Path aliases
└── README.md
```

---

## 🌐 Deployment

### Deploy to Vercel

1. **Connect GitHub repository** to Vercel

2. **Configure build settings:**
   - Framework Preset: `Vite`
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`

3. **Set environment variables:**
   ```
   VITE_API_URL=https://your-backend-api.vercel.app
   ```

4. **Deploy!**

### Deploy to Netlify

1. **Build settings:**
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `frontend/dist`

2. **Environment variables:**
   ```
   VITE_API_URL=https://your-backend-api.com
   ```

3. **Deploy!**

### Serve Statically

```bash
# Build the frontend
npm run build:frontend

# Serve with any static file server
# Example with serve:
npx serve frontend/dist
```

---

## 🔧 Development Tips

### Hot Module Replacement (HMR)

Vite provides instant HMR. Changes reflect immediately in the browser without full page reload.

### Path Aliases

Use `@/` to import from `src/`:

```javascript
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/store/auth-store'
```

### Dark Mode

Toggle dark mode with the moon/sun icon in the dashboard header. Theme preference is saved to localStorage.

### API Client

All API calls go through `src/lib/api.js`:

```javascript
import { auth, questions, feedback } from '@/lib/api'

// Usage
const response = await auth.login({ email, password })
const questions = await questions.list()
```

### Toast Notifications

```javascript
import { useToast } from '@/hooks/use-toast'

const { toast } = useToast()

toast({
  title: 'Success!',
  description: 'Your changes have been saved.',
})

// Error toast
toast({
  title: 'Error',
  description: 'Something went wrong.',
  variant: 'destructive',
})
```

---

## 🐛 Troubleshooting

### "Cannot connect to API"

- Ensure backend is running on `http://localhost:3000`
- Check `VITE_API_URL` in `.env`
- Verify CORS is enabled in backend

### "Module not found" errors

```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Port already in use

```bash
# Change port in vite.config.js
server: {
  port: 5174,  // Use different port
}
```

### Build fails

```bash
# Clear cache and rebuild
cd frontend
rm -rf dist node_modules .vite
npm install
npm run build
```

---

## 📚 Additional Resources

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [TanStack Query](https://tanstack.com/query/latest)
- [React Router](https://reactrouter.com/)

---

## ✅ Quick Start Checklist

- [ ] Install Node.js 18+
- [ ] Install backend dependencies: `npm install`
- [ ] Install frontend dependencies: `npm run install:frontend`
- [ ] Configure `.env` in frontend folder
- [ ] Start backend: `npm run dev`
- [ ] Start frontend: `npm run dev:frontend` (or `npm run dev:all`)
- [ ] Visit `http://localhost:5173`
- [ ] Create an account via signup page
- [ ] Explore the dashboard!

---

**Happy Coding! 🎉**

