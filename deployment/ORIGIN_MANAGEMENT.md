# Origin Management for VPS Deployment

## Problem Statement

When deploying from localhost to a VPS with a domain, you need to handle origin management correctly to avoid CORS errors and ensure the embed script works properly.

## Solution Overview

The deployment uses **nginx as a reverse proxy** to serve both frontend and backend through the same domain. This eliminates CORS issues because:

1. **Frontend and backend share the same origin** (your domain)
2. **No cross-origin requests** - everything goes through the same domain
3. **Embed script uses the domain URL** automatically

## Architecture

```
Internet → Domain (HTTPS) → Nginx (Port 443)
                              ├─ / → Frontend (React build)
                              ├─ /api → Backend (Node.js :3000)
                              ├─ /embed → Backend (Node.js :3000)
                              └─ /embed-frame → Backend (Node.js :3000)
```

## Key Configuration Points

### 1. Backend CORS Configuration (`server/.env`)

```env
ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
NODE_ENV=production
```

**Why:** The backend checks the `Origin` header against `ALLOWED_ORIGINS` for protected endpoints. Since nginx proxies requests, the origin will be your domain.

### 2. Frontend API URL (`frontend/.env.production`)

```env
VITE_API_URL=https://yourdomain.com
```

**Why:** The frontend uses this to make API calls. Since it's the same domain, no CORS issues occur.

### 3. Embed Script Generation

The embed script is generated in `frontend/src/pages/dashboard/EmbedSetup.jsx`:

```javascript
const BACKEND_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '')
const embedCode = `<script src="${BACKEND_URL}/embed/${user?.site_key}.js"></script>`
```

**Why:** This automatically uses your domain URL in production, so the embed script loads from your domain.

### 4. Nginx Configuration

Nginx serves:
- **Frontend** at `/` (from `frontend/dist`)
- **Backend API** at `/api` (proxied to `localhost:3000`)
- **Embed endpoints** at `/embed` and `/embed-frame` (proxied to `localhost:3000`)

All through the same domain, so same-origin policy is satisfied.

## How It Works

### Local Development
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3000`
- Vite proxy handles `/api` → `localhost:3000`
- CORS allows `localhost:5173` by default

### Production (VPS)
- Frontend: `https://yourdomain.com/`
- Backend API: `https://yourdomain.com/api`
- Nginx proxies everything through the same domain
- CORS allows `https://yourdomain.com` (from `ALLOWED_ORIGINS`)

## Origin Flow in Production

1. **User visits:** `https://yourdomain.com`
   - Nginx serves React app from `frontend/dist`

2. **Frontend makes API call:** `fetch('https://yourdomain.com/api/...')`
   - Browser sends request to nginx
   - Nginx proxies to `localhost:3000/api/...`
   - Backend sees origin as `https://yourdomain.com`
   - CORS check passes (domain in `ALLOWED_ORIGINS`)

3. **Embed script loads:** `<script src="https://yourdomain.com/embed/xxx.js">`
   - Browser requests from nginx
   - Nginx proxies to backend
   - Backend serves script (public endpoint, no CORS restrictions)

4. **Embed script creates iframe:** `https://yourdomain.com/embed-frame?key=xxx`
   - Loads from same domain
   - No CORS issues

## Important Notes

### ✅ What Works Automatically

- Frontend → Backend API calls (same origin)
- Embed script generation (uses `VITE_API_URL`)
- Embed script loading (public endpoint)
- Iframe embedding (same origin)

### ⚠️ What You Must Configure

1. **Backend `.env`:**
   - Set `ALLOWED_ORIGINS` with your domain(s)
   - Set `NODE_ENV=production`
   - Set `APP_BASE_URL` to your domain

2. **Frontend `.env.production`:**
   - Set `VITE_API_URL` to your domain (with `https://`)

3. **Nginx:**
   - Configure SSL certificate
   - Set correct paths for frontend build
   - Proxy backend correctly

### 🔒 Security Considerations

- **Domain Validation:** Backend validates domains for embed scripts in production
- **CORS:** Only allows origins in `ALLOWED_ORIGINS` for protected endpoints
- **Public Endpoints:** `/embed`, `/embed-frame`, `/api/feedback` allow any origin (by design)
- **HTTPS Required:** Use SSL certificate for production

## Troubleshooting Origin Issues

### Error: "Not allowed by CORS"

**Check:**
1. `ALLOWED_ORIGINS` in `server/.env` includes your domain with `https://`
2. No trailing slashes in `ALLOWED_ORIGINS`
3. `NODE_ENV=production` is set
4. Restart backend after changing `.env`

### Error: "Network request failed"

**Check:**
1. `VITE_API_URL` in `frontend/.env.production` matches your domain
2. Frontend was rebuilt after changing `.env.production`
3. Nginx is proxying `/api` correctly

### Embed script not loading

**Check:**
1. `VITE_API_URL` is set correctly (used for embed script generation)
2. Nginx is proxying `/embed` correctly
3. Backend is running and accessible

## Testing

### Test Backend Directly
```bash
curl http://localhost:3000/api/health
```

### Test Through Domain
```bash
curl https://yourdomain.com/api/health
```

### Test CORS
```bash
curl -H "Origin: https://yourdomain.com" \
     -H "Access-Control-Request-Method: GET" \
     -X OPTIONS \
     https://yourdomain.com/api/health
```

### Test in Browser
1. Open `https://yourdomain.com`
2. Open browser DevTools → Network tab
3. Check API requests - should all go to `https://yourdomain.com/api/...`
4. Check Console - no CORS errors

## Summary

The key to avoiding origin issues is:
1. **Same domain** for frontend and backend (via nginx reverse proxy)
2. **Correct `ALLOWED_ORIGINS`** in backend `.env`
3. **Correct `VITE_API_URL`** in frontend `.env.production`
4. **Rebuild frontend** after changing environment variables
5. **Restart backend** after changing environment variables

This setup ensures all requests are same-origin, eliminating CORS issues while maintaining security through origin validation.

