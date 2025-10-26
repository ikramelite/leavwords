# Feedback-Flow Frontend

Production-ready React frontend for the Feedback-Flow exit-intent feedback platform.

## Tech Stack

- **Framework:** React 18 with Vite
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui (Radix UI + Tailwind)
- **State Management:** Zustand
- **Data Fetching:** TanStack Query (React Query)
- **Forms:** React Hook Form + Zod
- **Routing:** React Router v6
- **Charts:** Recharts
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Getting Started

### Install Dependencies

```bash
npm install
```

### Environment Setup

Copy `.env.example` to `.env` and configure:

```env
VITE_API_URL=http://localhost:3000
```

### Development

```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable components
│   │   ├── ui/         # shadcn/ui components
│   │   ├── DashboardLayout.jsx
│   │   └── ProtectedRoute.jsx
│   ├── contexts/        # React contexts
│   │   └── ThemeContext.jsx
│   ├── hooks/           # Custom hooks
│   │   └── use-toast.js
│   ├── lib/             # Utilities and API
│   │   ├── api.js      # API client
│   │   └── utils.js    # Helper functions
│   ├── pages/           # Page components
│   │   ├── dashboard/  # Dashboard pages
│   │   ├── Landing.jsx
│   │   ├── Login.jsx
│   │   └── Signup.jsx
│   ├── store/           # Zustand stores
│   │   └── auth-store.js
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## Features

### Pages

- **Landing Page** - Marketing site with features and pricing
- **Authentication** - Login and signup pages
- **Dashboard** - Analytics with charts and metrics
- **Feedback** - View and filter collected feedback
- **Questions** - Manage multiple-choice questions
- **Design** - Customize popup appearance (logo, colors, fonts)
- **Embed Setup** - Copy embed code and installation guide
- **Domains** - Whitelist allowed domains
- **Settings** - Account and popup behavior settings

### UI Components

All components built with shadcn/ui for consistency and accessibility:

- Button, Input, Label, Textarea
- Card, Dialog, Dropdown Menu
- Toast notifications
- Switch, Separator
- Avatar

### Features

- **Dark Mode** - Toggle between light and dark themes
- **Responsive Design** - Mobile-first, works on all devices
- **Protected Routes** - Authentication required for dashboard
- **Real-time Updates** - React Query for data synchronization
- **Form Validation** - Zod schemas for type-safe validation
- **Error Handling** - Toast notifications for user feedback
- **Loading States** - Skeleton loaders and spinners
- **Animations** - Smooth transitions with Framer Motion

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import repository in Vercel
3. Set environment variables:
   - `VITE_API_URL=https://your-backend-api.com`
4. Deploy

### Netlify

1. Build command: `npm run build`
2. Publish directory: `dist`
3. Set environment variables

### Custom Server

```bash
npm run build
# Serve the dist/ folder with any static file server
```

## API Integration

The frontend connects to the backend API via `/src/lib/api.js`. All API calls include:

- JWT authentication headers
- Error handling
- Type-safe responses

See `API_REFERENCE.md` in the root for complete API documentation.

## Contributing

1. Follow the existing code style
2. Use TypeScript JSDoc comments for complex functions
3. Test on mobile devices
4. Ensure accessibility standards

## License

MIT License - See LICENSE file for details

