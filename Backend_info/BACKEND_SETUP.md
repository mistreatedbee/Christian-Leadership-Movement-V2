# Backend Setup Guide - InsForge.dev

## 📋 Overview

The CLM Platform uses **InsForge.dev** as its backend (Backend-as-a-Service). This means:
- ✅ **No separate server deployment needed**
- ✅ **Backend is already hosted by InsForge**
- ✅ **You just need to configure it**
- ✅ **Database, Authentication, Storage all included**

Your InsForge backend URL: `https://tvadjv59.us-east.insforge.app`

## 🔑 Getting Access to InsForge Dashboard

### Step 1: Access InsForge Dashboard

1. Go to [insforge.dev](https://insforge.dev) or your InsForge dashboard URL
2. Sign in with your InsForge account credentials
3. If you don't have an account, create one at the InsForge website

### Step 2: Find Your Backend Details

Once logged in, you should see:
- **Backend URL**: `https://tvadjv59.us-east.insforge.app` (your base URL)
- **API Endpoints**: All accessible via your base URL
- **Dashboard**: Where you manage database, storage, functions

### Step 3: Get Your API Keys

1. Go to **Settings** or **API Keys** section
2. Get your **Anonymous Key** (public key for client-side)
3. Get your **Service Role Key** (admin key for server-side operations)

These keys go in your `.env.local` and Vercel environment variables:
```bash
NEXT_PUBLIC_INSFORGE_ANON_KEY=your-anon-key-here
INSFORGE_API_KEY=your-service-role-key-here
```

## 🗄️ Database Setup (REQUIRED)

### Step 1: Create Database Tables

You have two options:

#### Option A: Via InsForge Dashboard UI
1. Go to **Database** > **Tables** in InsForge dashboard
2. Click "Create Table"
3. Create each table manually using the schema from `docs/insforge-models.md`

#### Option B: Via SQL (Recommended)
1. Go to **Database** > **SQL Editor** in InsForge dashboard
2. Copy all SQL from `docs/insforge-models.md`
3. Execute the SQL statements to create all tables
4. Tables to create:
   - `users`
   - `applications`
   - `bible_school_sessions`
   - `events`
   - `attendance`
   - `partners`
   - `posts`
   - `donations`
   - `notifications`
   - `resources`

### Step 2: Verify Tables Created

1. Go to **Database** > **Tables**
2. Verify all 10 tables are listed:
   - ✅ users
   - ✅ applications
   - ✅ bible_school_sessions
   - ✅ events
   - ✅ attendance
   - ✅ partners
   - ✅ posts
   - ✅ donations
   - ✅ notifications
   - ✅ resources

### Step 3: Set Up Row Level Security (RLS)

The SQL in `docs/insforge-models.md` includes RLS policies. Execute the RLS policy section to enable security.

## 📦 Storage Buckets Setup (REQUIRED)

### Step 1: Create Storage Buckets

1. Go to **Storage** in InsForge dashboard
2. Click "Create Bucket" for each:

#### Required Buckets:

1. **applications** (Public)
   - For: Application attachments (ID copies, certificates)
   - Visibility: Public or Authenticated

2. **sessions** (Public)
   - For: Bible School session materials (PDFs, presentations)
   - Visibility: Public or Authenticated

3. **resources** (Public)
   - For: Downloadable resources for members
   - Visibility: Public or Authenticated

4. **receipts** (Authenticated)
   - For: Donation receipts (PDFs)
   - Visibility: Authenticated (private)

### Step 2: Configure Bucket Policies

For each bucket, set appropriate access policies:
- **Public buckets**: Allow read access to all authenticated users
- **Private buckets**: Allow read access only to file owners

## 🔐 Authentication Setup

InsForge handles authentication automatically:
- ✅ Email/password auth (built-in)
- ✅ OAuth providers (Google, GitHub) - optional
- ✅ Session management (automatic)
- ✅ Password reset (built-in)

### Verify Authentication

1. Go to **Authentication** section in InsForge dashboard
2. Verify email provider is configured
3. Test registration/login flow

## 🌐 API Endpoints

All API endpoints are automatically available at:
```
https://tvadjv59.us-east.insforge.app
```

### Available Endpoints:

- `POST /rest/v1/users` - Create user (via auth)
- `POST /rest/v1/applications` - Create application
- `GET /rest/v1/applications` - List applications
- `POST /rest/v1/donations` - Create donation
- `GET /rest/v1/donations` - List donations
- `POST /auth/v1/signup` - Register
- `POST /auth/v1/token` - Login
- `POST /storage/v1/object/{bucket}/{path}` - Upload file

**Note**: The frontend uses the InsForge SDK which handles these endpoints automatically.

## ⚙️ Environment Variables in InsForge

### Required Variables (Set in InsForge Dashboard)

1. Go to **Settings** > **Environment Variables** in InsForge
2. Add these variables:

```bash
# Email Configuration (for notifications)
SENDGRID_API_KEY=your-sendgrid-key
SENDGRID_FROM_EMAIL=noreply@clm.org.za

# Stripe (for webhooks - if using)
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# PayFast (for webhooks - if using)
PAYFAST_MERCHANT_ID=your-id
PAYFAST_MERCHANT_KEY=your-key
PAYFAST_PASSPHRASE=your-passphrase

# Other
ADMIN_EMAIL=kenstraining04@gmail.com
```

## 🔄 Backend Deployment Status

### ✅ What's Already Done:
- InsForge backend is **already deployed and hosted**
- Your backend URL is active: `https://tvadjv59.us-east.insforge.app`
- No server setup needed
- No database installation needed
- Automatic scaling handled by InsForge

### ⚠️ What You Need to Configure:

1. **Database Tables** (REQUIRED)
   - Create all 10 tables using SQL from `docs/insforge-models.md`
   - Set up indexes and constraints
   - Enable Row Level Security

2. **Storage Buckets** (REQUIRED)
   - Create 4 storage buckets (applications, sessions, resources, receipts)
   - Configure access policies

3. **API Keys** (REQUIRED)
   - Get your Anonymous Key
   - Get your Service Role Key
   - Add to frontend environment variables

4. **Environment Variables** (OPTIONAL)
   - Email service keys (for notifications)
   - Payment provider secrets (for webhooks)

## 🚀 Quick Setup Checklist

### InsForge Backend Setup:

- [ ] Access InsForge dashboard
- [ ] Get Anonymous Key and Service Role Key
- [ ] Create all database tables (see `docs/insforge-models.md`)
- [ ] Create storage buckets (applications, sessions, resources, receipts)
- [ ] Configure bucket access policies
- [ ] Set up Row Level Security policies
- [ ] Add environment variables (if using email/payments)
- [ ] Test database connection from frontend
- [ ] Test file upload to storage buckets

### Frontend Configuration:

- [ ] Add `NEXT_PUBLIC_INSFORGE_BASE_URL` to `.env.local`
- [ ] Add `NEXT_PUBLIC_INSFORGE_ANON_KEY` to `.env.local`
- [ ] Add `INSFORGE_API_KEY` to `.env.local`
- [ ] Test connection: `npm run dev`

## 🔍 Testing Backend Connection

### Test from Frontend:

1. Start dev server: `npm run dev`
2. Go to `http://localhost:3000`
3. Try to register a user
4. Check InsForge dashboard > Database > Tables > users
5. Verify user record was created

### Test Database Queries:

Use InsForge dashboard SQL editor or API:

```bash
# Test query (via dashboard or API)
GET https://tvadjv59.us-east.insforge.app/rest/v1/users?select=*
```

### Test Storage:

1. Upload a file via the application form
2. Check InsForge dashboard > Storage > Buckets > applications
3. Verify file appears in bucket

## 📊 InsForge Dashboard Features

The InsForge dashboard provides:

- **Database Management**
  - View/edit tables
  - Run SQL queries
  - View data
  - Manage indexes

- **Storage Management**
  - View buckets
  - Upload/download files
  - Manage access policies
  - View storage usage

- **Authentication**
  - View users
  - Manage OAuth providers
  - Configure email settings

- **API Documentation**
  - Auto-generated API docs
  - Test endpoints
  - View request/response examples

- **Logs & Monitoring**
  - View API logs
  - Monitor errors
  - Track usage

## 🔗 API Access Methods

### Method 1: InsForge SDK (Recommended - Already in Code)

```typescript
import { insforge } from '@/lib/insforge';

// Use SDK methods (already implemented in src/lib/api.ts)
const { data } = await insforge.database.from('users').select();
```

### Method 2: Direct API Calls

```typescript
// Direct REST API calls
fetch('https://tvadjv59.us-east.insforge.app/rest/v1/users', {
  headers: {
    'apikey': 'your-anon-key',
    'Authorization': 'Bearer your-token'
  }
})
```

### Method 3: PostgREST Client

Since InsForge uses PostgREST, you can use any PostgREST client library.

## 🆘 Troubleshooting

### Can't Access InsForge Dashboard

- Check your InsForge account credentials
- Verify your account is active
- Contact InsForge support if needed

### Database Tables Not Showing

- Verify SQL executed successfully
- Check for SQL syntax errors
- Refresh the dashboard
- Check database logs in InsForge

### API Calls Failing

- Verify API keys are correct
- Check CORS settings in InsForge
- Verify Row Level Security policies
- Check InsForge API logs

### File Uploads Not Working

- Verify storage buckets exist
- Check bucket access policies
- Verify file size limits
- Check storage quota

## 📞 InsForge Support

- **InsForge Documentation**: Check InsForge dashboard docs
- **API Documentation**: Available in InsForge dashboard
- **Support**: Contact InsForge support team

## ✅ Backend Status

**Current Status**: ✅ Backend is **already deployed and hosted** by InsForge

**What You Need to Do**:
1. ✅ Access InsForge dashboard (already have URL)
2. ⚠️ Create database tables (REQUIRED)
3. ⚠️ Create storage buckets (REQUIRED)
4. ⚠️ Get API keys and configure frontend (REQUIRED)
5. ⚠️ Set up environment variables (OPTIONAL)

**No Additional Deployment Needed!** The backend runs on InsForge's infrastructure automatically.

---

## 🎯 Next Steps

1. **Access InsForge Dashboard** → Get your API keys
2. **Create Database Tables** → Use SQL from `docs/insforge-models.md`
3. **Create Storage Buckets** → Set up file storage
4. **Configure Frontend** → Add API keys to environment variables
5. **Test Connection** → Verify everything works
6. **Deploy Frontend** → Deploy to Vercel (see `DEPLOYMENT.md`)

For more details on InsForge setup, check the InsForge dashboard documentation.

