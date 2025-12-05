#!/bin/bash
# Quick deployment script for Leavewords
# Usage: ./quick-deploy.sh YOUR_DOMAIN

set -e

if [ -z "$1" ]; then
    echo "Usage: ./quick-deploy.sh YOUR_DOMAIN"
    echo "Example: ./quick-deploy.sh leavewords.com"
    exit 1
fi

DOMAIN=$1
PROJECT_DIR="/home/fazla/p/leavewords"

echo "🚀 Starting deployment for domain: $DOMAIN"
echo ""

# Check if running as correct user
if [ "$USER" != "fazla" ]; then
    echo "⚠️  Warning: This script should be run as user 'fazla'"
    read -p "Continue anyway? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

cd "$PROJECT_DIR"

# Step 1: Setup backend .env
echo "📝 Setting up backend environment..."
if [ ! -f "server/.env" ]; then
    cp deployment/backend.env.production server/.env
    sed -i "s/YOUR_DOMAIN/$DOMAIN/g" server/.env
    echo "✅ Created server/.env"
    echo "⚠️  IMPORTANT: Edit server/.env and fill in Supabase and other credentials!"
else
    echo "⚠️  server/.env already exists, skipping..."
fi

# Step 2: Setup frontend .env.production
echo "📝 Setting up frontend environment..."
if [ ! -f "frontend/.env.production" ]; then
    cp deployment/frontend.env.production frontend/.env.production
    sed -i "s/YOUR_DOMAIN/$DOMAIN/g" frontend/.env.production
    echo "✅ Created frontend/.env.production"
else
    echo "⚠️  frontend/.env.production already exists, skipping..."
fi

# Step 3: Install dependencies
echo "📦 Installing dependencies..."
cd frontend && npm install && cd ..
cd server && npm install && cd ..
echo "✅ Dependencies installed"

# Step 4: Build frontend
echo "🏗️  Building frontend..."
cd frontend
npm run build
cd ..
echo "✅ Frontend built"

# Step 5: Setup nginx (requires sudo)
echo "🌐 Setting up nginx..."
if [ -f "/etc/nginx/sites-available/leavewords" ]; then
    echo "⚠️  Nginx config already exists, skipping..."
else
    sudo cp deployment/nginx.conf.example /etc/nginx/sites-available/leavewords
    sudo sed -i "s/YOUR_DOMAIN/$DOMAIN/g" /etc/nginx/sites-available/leavewords
    sudo sed -i "s/www\.YOUR_DOMAIN/www.$DOMAIN/g" /etc/nginx/sites-available/leavewords
    sudo ln -s /etc/nginx/sites-available/leavewords /etc/nginx/sites-enabled/ 2>/dev/null || true
    echo "✅ Nginx configuration created"
    echo "⚠️  Run: sudo nginx -t && sudo systemctl reload nginx"
fi

# Step 6: Setup systemd service (requires sudo)
echo "⚙️  Setting up systemd service..."
if [ -f "/etc/systemd/system/leavewords-backend.service" ]; then
    echo "⚠️  Systemd service already exists, skipping..."
else
    sudo cp deployment/leavewords-backend.service /etc/systemd/system/
    sudo systemctl daemon-reload
    sudo systemctl enable leavewords-backend
    echo "✅ Systemd service created and enabled"
    echo "⚠️  Run: sudo systemctl start leavewords-backend"
fi

echo ""
echo "✅ Quick setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Edit server/.env and fill in all required credentials (Supabase, etc.)"
echo "2. Ensure ALLOWED_ORIGINS in server/.env includes: https://$DOMAIN,https://www.$DOMAIN"
echo "3. Test nginx config: sudo nginx -t"
echo "4. Reload nginx: sudo systemctl reload nginx"
echo "5. Setup SSL: sudo certbot --nginx -d $DOMAIN -d www.$DOMAIN"
echo "6. Start backend: sudo systemctl start leavewords-backend"
echo "7. Check status: sudo systemctl status leavewords-backend"
echo ""
echo "📖 See deployment/DEPLOYMENT.md for detailed instructions"

