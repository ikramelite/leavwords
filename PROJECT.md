# Feedback-Flow - Complete Project Documentation

**AI-Ready Documentation**: This document contains the complete project context for AI assistants to understand and work with this codebase.

---

## 📋 Project Overview

**Feedback-Flow** is a micro-SaaS platform for collecting exit-intent feedback through customizable popups. Users can embed a secure script on their website to capture visitor feedback before they leave.

### Core Value Proposition
- Capture exit-intent feedback with beautiful, customizable popups
- Full white-label branding (logo, colors, fonts, custom CSS)
- Secure embed script with domain whitelisting
- Real-time analytics dashboard
- Multi-question surveys with checkboxes

---

## 🏗️ Architecture

### Tech Stack
- **Backend**: Node.js + Express
- **Database**: Supabase PostgreSQL
- **Authentication**: JWT tokens
- **Storage**: Supabase Storage (for logos)
- **Deployment**: Vercel-ready (serverless)

### Key Design Decisions
1. **Supabase Backend**: Production-ready PostgreSQL database with automatic scaling
2. **Iframe Isolation**: Popup renders in iframe to prevent CSS conflicts with host page
3. **Preloading**: Iframe loads hidden on page load for instant display (0ms delay)
4. **Security**: site_key + domain whitelisting prevents unauthorized usage

---

## 📁 Project Structure

```
mous-exit-intent/
├── server/                    # Backend (Node.js + Express)
│   ├── server.js             # Express app configuration
│   ├── index.js              # Server entry point
│   ├── supabaseDb.js         # Supabase database operations
│   ├── dbConfig.js           # Database configuration
│   ├── supabaseClient.js     # Supabase client wrapper
│   ├── middlewares/
│   │   ├── auth.js           # JWT authentication
│   │   └── rateLimiter.js    # Rate limiting
│   ├── routes/
│   │   ├── auth-unified.js   # Login/signup
│   │   ├── questions-unified.js  # CRUD for questions
│   │   ├── feedback-unified.js   # Feedback submission
│   │   ├── settings-unified.js   # Popup settings
│   │   ├── domains.js        # Domain whitelisting
│   │   ├── embed.js          # Serve embed script
│   │   ├── embed-frame.js    # Serve popup iframe content
│   │   ├── apikey.js         # API key management
│   │   ├── public-questions.js  # Public question API
│   │   └── public-settings.js   # Public settings API
│   └── utils/
│       ├── hash.js           # Password hashing (bcrypt)
│       ├── jwtSecret.js      # JWT secret management
│       └── validators.js     # Input validation
│
├── scripts/
│   └── seed.js               # Seed demo data
│
├── SUPABASE_COMPLETE_SETUP.sql  # Complete Supabase schema
├── package.json
├── vercel.json               # Vercel deployment config
├── README.md                 # Public-facing README
├── PROJECT.md                # Complete technical documentation
├── GETTING_STARTED.md        # Quick setup guide
└── LICENSE                   # MIT License
```

---

## 🔑 Core Features

### 1. Exit-Intent Detection
**Location**: `server/routes/embed.js`

**How it works**:
- Script preloads iframe popup (hidden) on page load
- Desktop: Detects mouse movement to top of browser (no delay)
- Mobile: Detects rapid upward scroll
- Shows modal instantly when exit detected (0ms)

**Key improvements**:
- NO 3-second delay (instant detection)
- Preloaded iframe for instant display
- Session management per user settings

### 2. Secure Embed Script System
**Files**: `server/routes/embed.js`, `server/routes/embed-frame.js`

**Security layers**:
1. **Unique site_key** - Each user gets UUID site key
2. **Domain whitelisting** - Only allowed domains can load script
3. **Iframe isolation** - Popup CSS protected from host page
4. **Backend validation** - All submissions verified server-side

**Embed flow**:
```
Customer adds: <script src="yourapp.com/embed/SITE_KEY.js"></script>
   ↓
Server validates site_key + domain
   ↓
Serves loader script
   ↓
Loader creates iframe → /embed-frame?key=SITE_KEY
   ↓
Iframe loads with user's questions + design
   ↓
User submits → Validated against site_key + domain
   ↓
Saved to database
```

### 3. Full Brand Customization
**Files**: `client/app/design.html`, `server/routes/upload.js`

**Customization options**:
- **Logo**: Upload to Supabase Storage (CDN delivery)
- **Colors**: 4 color pickers (primary, button, background, text)
- **Fonts**: 1400+ Google Fonts with search + lazy loading
- **Custom CSS**: Full CSS editor with examples

**Storage**:
```javascript
design_settings: {
  logo: "https://supabase.co/storage/.../logo.png",  // CDN URL
  primaryColor: "#4F46E5",
  backgroundColor: "#ffffff",
  textColor: "#111827",
  buttonColor: "#4F46E5",
  fontFamily: "Inter",
  customCSS: "/* user's CSS */"
}
```

### 4. Multiple-Choice Questions
**Files**: `client/app/questions.html`, `server/routes/questions-unified.js`

**Features**:
- All questions are multiple-choice (checkboxes)
- Add/edit/delete/toggle active
- At least 1 question required
- Displayed in popup as clickable cards

**Validation**:
- Must select at least 1 checkbox
- Comments are optional
- Prevents empty submissions

### 5. Popup Behavior Control
**Files**: `client/app/popup-behavior.html`, `server/routes/settings-unified.js`

**Settings**:
- **Close button**: Enable/disable
- **Close behavior**: Simple (instant) or Delayed (countdown)
- **Delay**: 1-30 seconds with countdown (8, 7, 6, ..., 1, ×)
- **Display frequency**: Show on every page load OR once per session

### 6. Domain Whitelisting
**Files**: `client/app/domains.html`, `server/routes/domains.js`

**Purpose**: Security - only allowed domains can use embed script

**Features**:
- Add/remove domains
- Validates on script load AND feedback submission
- Empty list = allow all (with warning)
- Supports subdomains and ports (localhost:3000)

---

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name VARCHAR(255),
  api_key UUID UNIQUE,              -- Legacy support
  site_key UUID UNIQUE NOT NULL,    -- Secure embed key
  allowed_domains TEXT[],           -- Domain whitelist
  design_settings JSONB,            -- Brand customization
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

### Questions Table
```sql
CREATE TABLE questions (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  question_text TEXT NOT NULL,
  placeholder_text TEXT NOT NULL,
  question_type VARCHAR(50) DEFAULT 'multiple',  -- Always 'multiple'
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

### Feedback Table
```sql
CREATE TABLE feedback (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  content TEXT NOT NULL,
  page_url TEXT NOT NULL,
  selected_questions TEXT[],
  created_at TIMESTAMP
);
```

### Settings Table
```sql
CREATE TABLE settings (
  id UUID PRIMARY KEY,
  user_id UUID UNIQUE REFERENCES users(id),
  survey_question TEXT,              -- Legacy (not used with questions)
  placeholder_text TEXT,             -- Legacy
  close_button_enabled BOOLEAN DEFAULT false,
  close_button_behavior VARCHAR(20) DEFAULT 'simple',
  close_button_delay INTEGER DEFAULT 5,
  show_on_every_page_load BOOLEAN DEFAULT true,
  updated_at TIMESTAMP
);
```

---

## 🔐 Authentication & Security

### JWT Authentication
**Files**: `server/middlewares/auth.js`, `server/routes/auth-unified.js`

**Flow**:
1. User signs up → Password hashed with bcrypt (12 rounds)
2. JWT token issued (7-day expiry)
3. Token stored in localStorage
4. Protected routes check `Authorization: Bearer <token>`

**Password requirements**:
- Minimum 8 characters
- 1 uppercase, 1 lowercase, 1 number, 1 special character

### Security Layers
1. **Password**: Bcrypt hashing
2. **JWT**: 7-day tokens with secret
3. **Rate limiting**: IP-based on feedback endpoint
4. **CORS**: Configurable allowed origins
5. **Helmet**: Security headers
6. **Input validation**: All user input sanitized
7. **Domain whitelisting**: Only approved domains can submit

---


## 🔌 API Endpoints

### Public Endpoints (No Auth)
```
POST   /api/feedback              # Submit feedback (requires site_key header)
GET    /api/public/questions      # Get active questions
GET    /api/public/settings       # Get popup settings
GET    /embed/:site_key.js        # Serve embed script
GET    /embed-frame?key=:site_key # Serve popup iframe
```

### Protected Endpoints (Requires JWT)
```
# Auth
POST   /api/auth/signup           # Create account
POST   /api/auth/login            # Login

# Questions
GET    /api/questions             # List questions
POST   /api/questions             # Create question
PUT    /api/questions/:id         # Update question
DELETE /api/questions/:id         # Delete question

# Feedback
GET    /api/feedback              # List feedback

# Settings
GET    /api/settings              # Get popup settings
PUT    /api/settings              # Update settings

# Design

# Domains
GET    /api/domains               # Get allowed domains
PUT    /api/domains               # Update domains

# Upload
POST   /api/upload/logo           # Upload logo to Supabase Storage
DELETE /api/upload/logo           # Delete logo

# API Key
POST   /api/apikey/regenerate     # Regenerate API key
```

---

## 🚀 Deployment

### Environment Variables

**Required**:
```env
JWT_SECRET=your-secret-min-32-chars
PORT=3000
```

**For Supabase** (recommended for production):
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key
```

**Optional**:
```env
ALLOWED_ORIGINS=https://yourdomain.com
RATE_LIMIT_WINDOW=900000
RATE_LIMIT_MAX=10
RATE_LIMIT_API_KEY_MAX=100
BCRYPT_SALT_ROUNDS=12
```

### Vercel Deployment
1. Push to GitHub
2. Import to Vercel
3. Set environment variables
4. Deploy (vercel.json already configured)

**vercel.json** routes:
- `/api/*` → serverless functions
- `/*` → static client files

---

## 💾 Database

**Files**: `server/supabaseDb.js`, `server/supabaseClient.js`, `server/dbConfig.js`

- PostgreSQL database via Supabase
- Row-level security policies
- Automatic backups
- Scalable to millions of users
- Unified database interface in `dbConfig.js`

---

## 🎨 Brand Customization System

### Logo Upload Flow
```
User uploads image → Converted to base64 → POST /api/upload/logo
   ↓
Server creates buffer → Uploads to Supabase Storage bucket
   ↓
Returns public CDN URL → Stored in design_settings.logo
   ↓
Popup loads logo from CDN (fast!)
```

**Storage bucket**: `feedback-flow-logos`
**Structure**: `{user_id}/{uuid}.{ext}`
**Access**: Public read, authenticated write

### Color System
- **Primary Color**: Checkboxes, accents, links
- **Button Color**: Submit button background
- **Background Color**: Popup background
- **Text Color**: All text in popup

### Font System
- **1400+ Google Fonts** loaded from API
- **Lazy loading**: Shows 100, loads 50 more on scroll
- **Search**: Real-time filtering
- **Preview**: Live preview with alphabet
- Fonts loaded from Google Fonts CDN

### Custom CSS
- Full CSS editor with syntax highlighting
- Example CSS provided as placeholder
- Applied to iframe popup
- Use `!important` to override defaults

---

## 🎯 Exit-Intent Detection

### Desktop Detection (3 methods)
1. **Rapid upward movement**: deltaY > 40px && Y < 100px
2. **Mouse exit top**: Y <= 10px when leaving page
3. **Visibility change**: Tab switch, minimize, etc.

### Mobile Detection (2 methods)
1. **Rapid scroll to top**: 100px change in <300ms
2. **Visibility change**: App backgrounding

### Key Features
- **NO delay** - Instant detection (removed 3s delay)
- **Preloaded iframe** - 0ms display time
- **Session management** - Respects user settings
- **Smart triggering** - Only when actually leaving

---

## 📊 Popup Behavior Settings

### Close Button
- **Disabled** (default): Users must submit
- **Simple**: Can close immediately with ×
- **Delayed**: Countdown shows (8...7...6...1...×) then clickable

**Implementation**: 
- Countdown shows numbers, not disabled state
- Simple styling (no border, shadow, or background)
- × appears after countdown completes

### Display Frequency
- **On every page load**: Popup can show again after refresh
- **Once per session**: Shows once, stored in sessionStorage

**How it works**:
```javascript
if (show_on_every_page_load) {
  // Only prevent showing twice on same page
  check: !modalShown
} else {
  // Prevent for entire browser session
  check: !sessionStorage.getItem('shown')
}
```

---

## 📝 Question System

### Current Implementation
- **All questions are multiple-choice** (checkboxes)
- **Question type field** hidden (always "multiple")
- **Minimum 1 required** - Popup won't work without questions
- **Optional comments** - Textarea for additional feedback

### Validation Rules
1. At least 1 checkbox must be selected
2. Comments are optional (not required)
3. Can't submit with only comments (must select option)

### Display
- Questions shown as clickable cards with checkboxes
- Click anywhere on card to toggle checkbox
- Hover effect with primary color
- Text area below for optional comments

---

## 🔄 Request Flow

### Embed Script Load
```
1. Customer page loads
2. <script src="/embed/SITE_KEY.js">
3. Server checks:
   - Is site_key valid?
   - Is referer domain in allowed_domains?
4. Returns loader script
5. Loader preloads iframe (hidden)
6. Exit intent detected → Shows iframe
```

### Feedback Submission
```
1. User selects checkboxes + optional comment
2. Clicks Submit
3. Shows spinner: "🔄 Submitting..."
4. POST /api/feedback with site_key header
5. Server validates:
   - Is site_key valid?
   - Is origin domain allowed?
   - Is content valid?
6. Saves to database
7. Returns success
8. Shows: "✓ Thank you!"
9. Closes after 2 seconds
```

---

## 🧪 Testing

### Start Server
```bash
npm run dev
# Server runs on http://localhost:3000
```

### Test Embed Script
1. Create user via API and get site_key
2. Add test domain to allowed_domains
3. Create test HTML file with embed script
4. Move mouse to top → Popup appears instantly
5. Submit feedback → Check via GET /api/feedback

### Unit Tests
```bash
npm test
```

Tests cover:
- Authentication (signup, login, JWT)
- Settings CRUD
- Feedback submission
- Input validation

---

## 📦 Dependencies

### Production
- `express` - Web framework
- `@supabase/supabase-js` - Supabase client
- `bcrypt` - Password hashing
- `jsonwebtoken` - JWT authentication
- `cors` - CORS middleware
- `helmet` - Security headers
- `express-rate-limit` - Rate limiting
- `dotenv` - Environment variables
- `uuid` - Generate unique IDs
- `serverless-http` - Vercel serverless

### Development
- `nodemon` - Hot reload
- `jest` - Testing framework
- `supertest` - API testing

---

## 🎨 UI/UX Features

### Dashboard
- Sidebar navigation (9 pages)
- Responsive design
- Professional styling
- Color-coded status indicators

### Popup (Iframe)
- Clean, modern design
- Mobile responsive
- Customizable branding
- Smooth animations
- Loading spinner on submit
- Success/error messages

### Design System
- CSS variables for theming
- Consistent spacing
- Professional color palette
- Accessible forms
- Loading states

---

## 🔧 Configuration

### Database Switching
**File**: `server/dbConfig.js`

```javascript
if (SUPABASE_URL && SUPABASE_SERVICE_KEY) {
  // Use Supabase PostgreSQL
  db = require('./supabaseDb');
} else {
  // Use JSON file
  db = require('./db');
}
```

Both provide same interface - routes don't need to change.

### CORS Configuration
**File**: `server/server.js`

- **Restricted CORS**: Dashboard/auth routes (same-origin in dev)
- **Public CORS**: Feedback submission, embed scripts (any origin)

---

## 🚀 Performance Optimizations

### 1. Iframe Preloading
- Iframe created and loaded on page load (hidden)
- Just shows overlay when exit detected
- **Result**: 0ms popup display time

### 2. Logo CDN
- Logos uploaded to Supabase Storage
- Served via Cloudflare CDN
- Only URL stored in database (not base64)
- **Result**: Fast image loading, no database bloat

### 3. Lazy Loading Fonts
- Shows 100 fonts initially
- Loads 50 more on scroll
- Prevents freezing with 1400+ fonts
- **Result**: Smooth dropdown experience

### 4. Instant Exit Detection
- No artificial delays
- Immediate mouse tracking
- **Result**: Catches exit intent faster

---

## 📚 User Workflow

### Setup Flow (Via API)
```
1. Create account (POST /api/auth/signup)
2. Login (POST /api/auth/login) → Get JWT token
3. Add questions (POST /api/questions)
   - "What stopped you from completing your purchase?"
   - "Are the prices too high?"
   - etc.
   - Upload logo
   - Pick brand colors
   - Select font
5. Configure behavior (PUT /api/settings)
   - Enable close button (optional)
   - Set display frequency
6. Add allowed domains (PUT /api/domains)
   - example.com
   - www.example.com
7. Get site_key from user object
8. Add embed script to their website
9. View feedback (GET /api/feedback)
```

### End User Experience (Website Visitors)
```
1. Visits customer website
2. Browses normally
3. Moves to leave (mouse to top)
4. Popup appears INSTANTLY
5. Sees branded popup with logo
6. Selects options (checkboxes)
7. Optionally adds comments
8. Clicks Submit → Loading spinner
9. Success message → Closes after 2s
10. Feedback saved to customer's dashboard
```

---

## 🔑 Important Implementation Details

### Why Iframe?
- **CSS Isolation**: Host page can't break popup styles
- **Security**: Sandbox'd execution
- **Performance**: Preload without showing
- **Flexibility**: Complete design control

### Why site_key Instead of api_key?
- **Better security**: Separate key for embed vs API
- **Domain validation**: Can restrict to specific sites
- **Prevents theft**: Script won't work on unauthorized domains
- **Backward compatible**: api_key still works

### Why Preload Popup?
- **User experience**: Instant display when exit detected
- **No lag**: All resources loaded beforehand
- **Smooth**: No flash of loading content

### Why Supabase?
- **Storage**: CDN for logos
- **Database**: Production-ready PostgreSQL
- **Free tier**: Generous limits
- **Scaling**: Handles growth automatically

---

## 🐛 Common Issues & Solutions

### "Domain not authorized"
- **Cause**: Origin not in allowed_domains
- **Fix**: Add domain to `/app/domains` (include port if needed: `localhost:3000`)

### "site_key is undefined"
- **Cause**: Old user object in localStorage
- **Fix**: Log out and log back in

### Popup not showing
- **Causes**:
  - No active questions
  - Already shown (check sessionStorage)
  - Iframe blocked by browser
- **Fix**: Add questions, clear sessionStorage, check browser console

### Design settings not saving
- **Cause**: design_settings column missing in Supabase
- **Fix**: Run `SUPABASE_DESIGN_UPDATE.sql`

### Logo upload fails
- **Cause**: Supabase Storage bucket doesn't exist
- **Fix**: Create `feedback-flow-logos` bucket in Supabase Storage (or auto-created on first upload)

---

## 📝 SQL Migration Files

### For New Supabase Setup
**File**: `SUPABASE_SETUP.sql`
- Complete schema from scratch
- Includes all tables, indexes, functions
- RLS policies included

### For Existing Supabase (Updates)
**File**: `SUPABASE_SECURITY_UPDATE.sql`
- Adds site_key and allowed_domains

**File**: `SUPABASE_DESIGN_UPDATE.sql`
- Adds design_settings JSONB column

**Run in order**:
1. SUPABASE_SETUP.sql (if new) OR
2. SUPABASE_SECURITY_UPDATE.sql (if updating)
3. SUPABASE_DESIGN_UPDATE.sql

---

## 🎯 Key Files for AI to Understand

### Core Application Logic
1. **server/server.js** - Express app, route registration, CORS
2. **server/dbConfig.js** - Database configuration
3. **server/routes/embed.js** - Embed script generation
4. **server/routes/embed-frame.js** - Popup HTML generation
5. **server/routes/feedback-unified.js** - Feedback submission logic

### Database
1. **server/supabaseDb.js** - Supabase database operations
2. **server/supabaseClient.js** - Supabase client wrapper
3. **SUPABASE_COMPLETE_SETUP.sql** - Database schema

---

## 💡 Design Philosophy

### Simplicity
- RESTful API design
- Minimal dependencies
- Clear file structure
- Self-documenting code

### Security First
- Multiple validation layers
- Domain whitelisting
- Secure storage
- No client-side secrets

### Performance
- Preloading for instant display
- CDN for static assets
- Lazy loading where needed
- Efficient database queries

### Flexibility
- Dual database support (JSON/Supabase)
- Full white-label customization
- Configurable behavior
- Extensible architecture

---

## 🔄 Data Flow Diagram

```
┌─────────────┐
│   Customer  │
│   Website   │
└──────┬──────┘
       │ Loads embed script
       ↓
┌──────────────────┐
│ /embed/SITE_KEY  │ ← Validates domain
└────────┬─────────┘
         │ Returns loader
         ↓
┌────────────────────┐
│ Loader Script      │ ← Preloads iframe
│ (Hidden initially) │
└────────┬───────────┘
         │ Exit detected
         ↓
┌─────────────────────┐
│  Shows Popup        │ ← Instant (0ms)
│  (Iframe visible)   │
└────────┬────────────┘
         │ User submits
         ↓
┌──────────────────────┐
│ POST /api/feedback   │ ← Validates domain again
└────────┬─────────────┘
         │ Saves
         ↓
┌──────────────────┐
│    Database      │
│ (JSON/Supabase)  │
└────────┬─────────┘
         │
         ↓
┌──────────────────┐
│   Dashboard      │ ← Customer sees feedback
└──────────────────┘
```

---

## 🎬 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure .env with Supabase credentials

# 3. Run SUPABASE_COMPLETE_SETUP.sql in Supabase

# 4. Seed demo user
npm run seed

# 5. Start development server
npm run dev

# 6. Use API to create users, questions, and manage settings

# 7. Get embed script with site_key

# 8. Test embed script on any HTML page
```

---

## 🎨 Branding Features

### What Customers Can Customize
1. **Logo** - Upload their company logo
2. **Colors** - 4 color pickers for complete control
3. **Typography** - Choose from 1400+ Google Fonts
4. **Custom CSS** - Full CSS control for advanced users

### What Can't Be Changed (By Design)
- Core popup structure (for consistency)
- Security features (protect SaaS value)
- "Powered by Feedback-Flow" branding (legal protection)

---

## 🔒 Security Implementation

### Layers of Protection
1. **site_key validation**: Each customer unique key
2. **Domain whitelisting**: Only approved domains work
3. **Origin checking**: Verified on every submission
4. **JWT tokens**: Protect dashboard/API
5. **Password hashing**: Bcrypt with 12 rounds
6. **Input sanitization**: All user input cleaned
7. **Rate limiting**: Prevent abuse
8. **CORS**: Controlled access

### What's Protected
✅ Database access  
✅ Customer data isolation  
✅ Unauthorized domain usage  
✅ Script theft (won't work without backend)  
✅ Brute force attacks (rate limiting)  

### What's Not Protected (By Design)
❌ Embed script source code (public by nature)  
❌ Popup HTML/CSS (viewable in browser)  

**Why**: Real value is in the backend and API.

---

## 📈 Scalability

### Current Capacity
- Supabase: Millions of users, unlimited feedback

### Bottlenecks
- None identified
- Supabase handles scaling automatically
- Vercel serverless scales on demand

### Future Enhancements
- Add Redis caching for settings
- Implement CDN for embed script
- Add webhook notifications
- Real-time analytics with subscriptions

---

## 🎯 Business Model

### Target Customers
- E-commerce stores (cart abandonment)
- SaaS companies (signup dropoff)
- Lead generation sites (form abandonment)
- Any website wanting exit feedback

### Pricing (Example)
- Free: 100 responses/month, 3 questions
- Starter ($9.50/mo): 1K responses, unlimited questions
- Professional ($14.50/mo): Unlimited responses, advanced features

### Value Proposition
- Understand why visitors leave
- Increase conversion rates
- Easy 1-line installation
- Full white-label branding
- Secure and performant

---

## 🎓 For AI Assistants Working on This Project

### Key Concepts to Understand
1. **Supabase backend**: PostgreSQL database with automatic scaling
2. **Iframe security**: Popup isolated from host page
3. **Preloading strategy**: Performance optimization
4. **site_key vs api_key**: Different use cases
5. **Domain validation**: Security at multiple layers

### Common Tasks
- **Add new feature**: Update route and database layer
- **Change popup**: Edit `server/routes/embed-frame.js`
- **Add database field**: Update supabaseDb.js and SQL schema
- **Add new route**: Add to server.js and create route file

### Code Patterns
- **Database queries**: Always use `db.methodName()` from dbConfig
- **API responses**: Consistent `{ error: 'message' }` or `{ data }`
- **Validation**: Use validators from `server/utils/validators.js`
- **Auth**: Use `requireAuth` middleware for protected routes

---

## 📞 Support & Maintenance

### Log Locations
- Server errors: Console output
- Database: Supabase dashboard

### Backup
- Supabase: Automatic backups included

### Monitoring
- Check `/api/health` for server status
- Supabase dashboard for database metrics
- Browser console for client-side errors

---

## ✅ Project Status: Production Ready

**What Works**:
✅ Complete authentication system  
✅ Question management with CRUD  
✅ Exit-intent detection (instant, no delay)  
✅ Secure embed script with site_key  
✅ Domain whitelisting  
✅ Full brand customization  
✅ Logo upload to Supabase Storage  
✅ 1400+ Google Fonts with search  
✅ Custom CSS editor  
✅ Close button with countdown  
✅ Display frequency control  
✅ Feedback collection  
✅ Analytics dashboard  
✅ Billing page structure  
✅ Settings management  
✅ Responsive design  
✅ Vercel deployment ready  

**No Known Issues**: System is stable and ready for production use.

---

**This project is a complete, production-ready micro-SaaS platform for exit-intent feedback collection with enterprise-grade security and full white-label customization.**

