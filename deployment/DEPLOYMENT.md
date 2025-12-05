# VPS Deployment Guide for Leavewords

This guide will help you deploy your Leavewords project (React + Vite frontend + Node.js backend) on a VPS with a custom domain.

## Prerequisites

- VPS with Ubuntu/Debian Linux
- Domain name pointing to your VPS IP
- Node.js 18+ installed
- Nginx installed
- SSL certificate (Let's Encrypt recommended)

## Step 1: Install Dependencies

### Install Node.js (if not already installed)
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### Install Nginx
```bash
sudo apt-get update
sudo apt-get install -y nginx
```

### Install PM2 (Process Manager - Optional but Recommended)
```bash
sudo npm install -g pm2
```

## Step 2: Clone and Prepare Your Project

```bash
cd /home/fazla/p/leavewords
git pull  # or clone if needed
```

## Step 3: Configure Backend Environment

1. Copy the production environment template:
```bash
cp deployment/backend.env.production server/.env
```

2. Edit `server/.env` and fill in your credentials:
```bash
nano server/.env
```

**Critical settings (already configured for leavewords.com):**
- `ALLOWED_ORIGINS`: Already set to `https://leavewords.com,https://www.leavewords.com`
- `APP_BASE_URL`: Already set to `https://leavewords.com`
- Fill in all Supabase credentials
- Fill in LemonSqueezy credentials if using billing

## Step 4: Configure Frontend Environment

1. Create production environment file:
```bash
cp deployment/frontend.env.production frontend/.env.production
```

2. Edit `frontend/.env.production` (if needed):
```bash
nano frontend/.env.production
```

**Already configured:**
- `VITE_API_URL=https://leavewords.com` (already set)

## Step 5: Build Frontend

```bash
cd frontend
npm install
npm run build
cd ..
```

This creates the `frontend/dist` directory with production-ready files.

## Step 6: Install Backend Dependencies

```bash
cd server
npm install
cd ..
```

## Step 7: Configure Nginx

1. Copy the nginx configuration template:
```bash
sudo cp deployment/nginx.conf.example /etc/nginx/sites-available/leavewords
```

2. Edit the configuration:
```bash
sudo nano /etc/nginx/sites-available/leavewords
```

**Already configured for leavewords.com:**
- Domain is set to `leavewords.com` and `www.leavewords.com`
- SSL certificate paths are set to `/etc/letsencrypt/live/leavewords.com/`

3. Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/leavewords /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default  # Remove default if exists
```

4. Test nginx configuration:
```bash
sudo nginx -t
```

5. Reload nginx:
```bash
sudo systemctl reload nginx
```

## Step 8: Setup SSL Certificate (Let's Encrypt)

```bash
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d leavewords.com -d www.leavewords.com
```

Follow the prompts. Certbot will automatically update your nginx configuration.

## Step 9: Start Backend Server

### Option A: Using systemd (Recommended)

1. Copy the systemd service file:
```bash
sudo cp deployment/leavewords-backend.service /etc/systemd/system/
```

2. Update the service file if needed (user, paths):
```bash
sudo nano /etc/systemd/system/leavewords-backend.service
```

3. Enable and start the service:
```bash
sudo systemctl daemon-reload
sudo systemctl enable leavewords-backend
sudo systemctl start leavewords-backend
```

4. Check status:
```bash
sudo systemctl status leavewords-backend
```

5. View logs:
```bash
sudo journalctl -u leavewords-backend -f
```

### Option B: Using PM2

```bash
cd server
pm2 start index.js --name leavewords-backend
pm2 save
pm2 startup  # Follow instructions to enable startup on boot
```

## Step 10: Verify Deployment

1. **Check backend is running:**
```bash
curl http://localhost:3000/api/health
```

2. **Check nginx is serving frontend:**
```bash
curl https://leavewords.com
```

3. **Test API through domain:**
```bash
curl https://leavewords.com/api/health
```

4. **Open in browser:**
   - Visit `https://leavewords.com`
   - Try logging in
   - Check browser console for any CORS errors

## Troubleshooting

### CORS Errors

If you see CORS errors in the browser console:

1. **Check backend `.env`:**
   - Ensure `ALLOWED_ORIGINS` includes your domain with `https://` protocol
   - No trailing slashes
   - Should be: `ALLOWED_ORIGINS=https://leavewords.com,https://www.leavewords.com`

2. **Check frontend `.env.production`:**
   - Ensure `VITE_API_URL=https://leavewords.com` (with https, no trailing slash)

3. **Restart backend:**
```bash
sudo systemctl restart leavewords-backend
# or
pm2 restart leavewords-backend
```

### Backend Not Starting

1. Check logs:
```bash
sudo journalctl -u leavewords-backend -n 50
# or
pm2 logs leavewords-backend
```

2. Check environment variables:
```bash
cd server
node -e "require('dotenv').config(); console.log(process.env.ALLOWED_ORIGINS)"
```

3. Test backend manually:
```bash
cd server
node index.js
```

### Nginx 502 Bad Gateway

1. Check if backend is running:
```bash
sudo systemctl status leavewords-backend
curl http://localhost:3000/api/health
```

2. Check nginx error logs:
```bash
sudo tail -f /var/log/nginx/error.log
```

3. Verify backend is listening on port 3000:
```bash
sudo netstat -tlnp | grep 3000
```

### Frontend Not Loading

1. Check if build was successful:
```bash
ls -la frontend/dist
```

2. Rebuild if needed:
```bash
cd frontend
npm run build
```

3. Check nginx is serving the correct directory:
```bash
sudo nginx -T | grep root
```

## Updating the Application

When you need to update:

1. **Pull latest code:**
```bash
cd /home/fazla/p/leavewords
git pull
```

2. **Update dependencies (if needed):**
```bash
cd frontend && npm install && cd ..
cd server && npm install && cd ..
```

3. **Rebuild frontend:**
```bash
cd frontend
npm run build
cd ..
```

4. **Restart backend:**
```bash
sudo systemctl restart leavewords-backend
# or
pm2 restart leavewords-backend
```

5. **Reload nginx (usually not needed, but safe):**
```bash
sudo systemctl reload nginx
```

## Security Checklist

- [ ] SSL certificate installed and auto-renewing
- [ ] Backend `.env` file has secure values (not committed to git)
- [ ] `ALLOWED_ORIGINS` only includes your domain(s)
- [ ] Firewall configured (UFW recommended)
- [ ] Backend running as non-root user
- [ ] Regular backups configured
- [ ] Domain validation enabled in production (`DOMAIN_CHECK_OFF` not set)

## Firewall Setup (Optional but Recommended)

```bash
sudo ufw allow 22/tcp    # SSH
sudo ufw allow 80/tcp    # HTTP
sudo ufw allow 443/tcp   # HTTPS
sudo ufw enable
```

## Monitoring

### View Backend Logs
```bash
sudo journalctl -u leavewords-backend -f
# or
pm2 logs leavewords-backend
```

### View Nginx Logs
```bash
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

## Notes

- The embed script will automatically use your domain since it reads from `VITE_API_URL`
- All API calls from frontend will go through the same domain (no CORS issues)
- The backend validates origins strictly in production mode
- Make sure your domain DNS is properly configured before starting

