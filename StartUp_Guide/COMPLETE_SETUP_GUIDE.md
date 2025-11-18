# 🚀 Complete Setup Guide - Everything You Need

## ✅ Project Status: READY TO DEPLOY

All code is complete, structured, and ready. Follow this guide step-by-step.

---

## 📋 STEP 1: Verify Project Structure

Your project is located at: **`C:\Users\lenovo\clm-platform`**

**Verify these folders exist:**
```
clm-platform/
├── src/
│   ├── app/           ✅ Next.js pages
│   ├── components/    ✅ React components
│   ├── lib/           ✅ API clients & utilities
│   ├── hooks/         ✅ React hooks
│   ├── types/         ✅ TypeScript types
│   └── utils/         ✅ Helper functions
├── docs/              ✅ Documentation
├── package.json       ✅ Dependencies
├── tsconfig.json      ✅ TypeScript config
├── next.config.js     ✅ Next.js config
├── tailwind.config.ts ✅ Tailwind config
└── .env.example       ✅ Environment template
```

**Status**: ✅ All files present and correct

---

## 📋 STEP 2: Install Dependencies

### 2.1 Open Terminal/PowerShell

```powershell
cd C:\Users\lenovo\clm-platform
```

### 2.2 Install All Packages

```powershell
npm install
```

**Expected time**: 3-5 minutes

**This installs:**
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- All UI components
- Payment libraries (Stripe)
- PDF generation (jsPDF)
- And 40+ other dependencies

**Verify installation:**
```powershell
npm list --depth=0
```
Should show all packages installed.

---

## 📋 STEP 3: Get Your InsForge Backend Credentials

### 3.1 Access InsForge Dashboard

**Your backend is already deployed at:**
```
https://tvadjv59.us-east.insforge.app
```

**To access dashboard:**
1. Go to [insforge.dev](https://insforge.dev) or check your InsForge account email
2. Log in with your InsForge credentials
3. Navigate to your backend dashboard

### 3.2 Get API Keys

Once in InsForge dashboard:

1. **Go to Settings > API Keys** (or similar section)

2. **Copy these keys:**

   **a) Anonymous Key (Public Key)**
   - Already provided: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3OC0xMjM0LTU2NzgtOTBhYi1jZGVmMTIzNDU2NzgiLCJlbWFpbCI6ImFub25AaW5zZm9yZ2UuY29tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0MTMwMjR9.joe_HAEa7WqGL-5smEXWkUJIZU_G0oxWYRgJHQGvE90`
   - OR get your own from dashboard
   
   **b) Service Role Key (Admin Key)**
   - Get this from InsForge dashboard
   - Starts with `eyJ...`
   - Has full admin access - keep it secret!

### 3.3 Backend URL

Your backend base URL:
```
https://tvadjv59.us-east.insforge.app
```

---

## 📋 STEP 4: Create Database Tables (REQUIRED)

### 4.1 Access Database in InsForge

1. In InsForge dashboard, go to **Database** > **SQL Editor**

### 4.2 Create All Tables

1. Open `docs/insforge-models.md` in this project
2. Copy all SQL code from "1. Users Table" through "10. Resources Table"
3. Paste into InsForge SQL Editor
4. Click **Execute** or **Run**

**Tables to create:**
- ✅ users (might already exist)
- ⚠️ applications
- ⚠️ bible_school_sessions
- ⚠️ events
- ⚠️ attendance
- ⚠️ partners
- ⚠️ posts
- ⚠️ donations
- ⚠️ notifications
- ⚠️ resources

### 4.3 Verify Tables Created

1. Go to **Database** > **Tables**
2. Verify all 10 tables are listed
3. If any missing, run SQL again

---

## 📋 STEP 5: Create Storage Buckets (REQUIRED)

### 5.1 Access Storage in InsForge

1. In InsForge dashboard, go to **Storage**

### 5.2 Create Buckets

Create these 4 buckets:

1. **applications**
   - Click "Create Bucket"
   - Name: `applications`
   - Visibility: Public or Authenticated
   - Click Create

2. **sessions**
   - Name: `sessions`
   - Visibility: Public or Authenticated
   - Click Create

3. **resources**
   - Name: `resources`
   - Visibility: Public or Authenticated
   - Click Create

4. **receipts**
   - Name: `receipts`
   - Visibility: Authenticated (private)
   - Click Create

### 5.3 Verify Buckets

Check that all 4 buckets appear in Storage list.

---

## 📋 STEP 6: Configure Environment Variables

### 6.1 Create .env.local File

In `clm-platform` folder:

```powershell
# Copy the example file
Copy-Item .env.example .env.local
```

Or manually create `.env.local` file.

### 6.2 Add REQUIRED Variables

Open `.env.local` and add:

```bash
# ============================================
# REQUIRED - Must Fill These
# ============================================

# InsForge Backend (REQUIRED)
NEXT_PUBLIC_INSFORGE_BASE_URL=https://tvadjv59.us-east.insforge.app
NEXT_PUBLIC_INSFORGE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3OC0xMjM0LTU2NzgtOTBhYi1jZGVmMTIzNDU2NzgiLCJlbWFpbCI6ImFub25AaW5zZm9yZ2UuY29tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0MTMwMjR9.joe_HAEa7WqGL-5smEXWkUJIZU_G0oxWYRgJHQGvE90
INSFORGE_API_KEY=YOUR_SERVICE_ROLE_KEY_HERE

# API Configuration (REQUIRED)
NEXT_PUBLIC_API_URL=https://tvadjv59.us-east.insforge.app

# App Configuration (REQUIRED)
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Admin Email (REQUIRED)
ADMIN_EMAIL=kenstraining04@gmail.com
```

**⚠️ IMPORTANT:**
- Replace `YOUR_SERVICE_ROLE_KEY_HERE` with your actual Service Role Key from InsForge dashboard
- Keep this file secret - never commit to Git

### 6.3 Add OPTIONAL Variables (If Using Features)

```bash
# ============================================
# OPTIONAL - Only if using these features
# ============================================

# Stripe Payments (Optional - only if using Stripe)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# PayFast Payments (Optional - only if using PayFast)
PAYFAST_MERCHANT_ID=your-merchant-id
PAYFAST_MERCHANT_KEY=your-merchant-key
PAYFAST_PASSPHRASE=your-passphrase
PAYFAST_SANDBOX=true

# Email - SendGrid (Optional - only if using emails)
SENDGRID_API_KEY=SG...
SENDGRID_FROM_EMAIL=noreply@clm.org.za

# Storage - S3 (Optional - if using S3 instead of InsForge storage)
S3_BUCKET_NAME=clm-uploads
S3_ACCESS_KEY=
S3_SECRET_KEY=
S3_REGION=af-south-1

# Logging (Optional)
LOG_LEVEL=info
```

---

## 📋 STEP 7: Test Local Development

### 7.1 Start Development Server

```powershell
cd C:\Users\lenovo\clm-platform
npm run dev
```

**Expected output:**
```
✓ Ready in 2.5s
○ Local:        http://localhost:3000
```

### 7.2 Test in Browser

1. Open browser: `http://localhost:3000`
2. Should see CLM home page
3. Try to register: Click "Register" → Fill form → Submit
4. Check InsForge dashboard → Database → users table
5. Verify user was created ✅

### 7.3 Verify Features Work

Test these features:

- [ ] Home page loads
- [ ] Registration works (check InsForge database)
- [ ] Login works
- [ ] Dashboard loads (after login)
- [ ] Application form loads (`/dashboard/applications/submit`)
- [ ] File upload works (test with small file)

### 7.4 Fix Any Issues

If errors occur:
1. Check `.env.local` has correct values
2. Verify database tables exist
3. Check InsForge dashboard for errors
4. Review terminal error messages

---

## 📋 STEP 8: Deploy to Vercel

### 8.1 Push to GitHub (Recommended)

```powershell
cd C:\Users\lenovo\clm-platform

# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - CLM Platform"

# Create repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/clm-platform.git
git branch -M main
git push -u origin main
```

### 8.2 Deploy on Vercel

**Option A: Via Dashboard (Easiest)**

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click **"Add New Project"**
4. Import your GitHub repository (`clm-platform`)
5. Vercel auto-detects Next.js ✅
6. Click **"Deploy"**

**Option B: Via CLI**

```powershell
npm i -g vercel
cd C:\Users\lenovo\clm-platform
vercel
# Follow prompts
vercel --prod  # Deploy to production
```

### 8.3 Add Environment Variables in Vercel

**IMPORTANT**: After deployment, add environment variables:

1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables

2. **Add ALL variables from `.env.local`:**

   **For Production:**
   ```bash
   NEXT_PUBLIC_INSFORGE_BASE_URL=https://tvadjv59.us-east.insforge.app
   NEXT_PUBLIC_INSFORGE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   INFORGE_API_KEY=YOUR_SERVICE_ROLE_KEY
   NEXT_PUBLIC_API_URL=https://tvadjv59.us-east.insforge.app
   NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
   ADMIN_EMAIL=kenstraining04@gmail.com
   ```

   **Plus any optional variables you're using**

3. **Redeploy** after adding variables:
   - Go to Deployments tab
   - Click "Redeploy"

### 8.4 Get Your Vercel URL

After deployment, you'll get a URL like:
```
https://clm-platform.vercel.app
```

**Update `NEXT_PUBLIC_APP_URL`** in Vercel environment variables to this URL.

---

## 📋 STEP 9: Configure Webhooks (If Using Payments)

### 9.1 Stripe Webhook

**Only if using Stripe payments:**

1. Get your Vercel deployment URL: `https://your-app.vercel.app`

2. In Stripe Dashboard:
   - Go to **Developers** > **Webhooks**
   - Click **"Add endpoint"**
   - URL: `https://your-app.vercel.app/api/webhooks/stripe`
   - Select events:
     - `payment_intent.succeeded`
     - `payment_intent.payment_failed`
     - `charge.succeeded`
     - `invoice.payment_succeeded`
   - Copy **Signing secret** (starts with `whsec_`)
   - Add to Vercel as: `STRIPE_WEBHOOK_SECRET`

3. Add to Vercel environment variables:
   ```bash
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```

### 9.2 PayFast IPN

**Only if using PayFast payments:**

1. In PayFast Dashboard:
   - Go to **Settings** > **Integration Settings**
   - Notify URL: `https://your-app.vercel.app/api/webhooks/payfast`
   - Return URL: `https://your-app.vercel.app/donate/success`
   - Cancel URL: `https://your-app.vercel.app/donate?canceled=true`

2. Verify passphrase matches your Vercel environment variable

---

## 📋 STEP 10: Final Verification

### 10.1 Test Production Deployment

After deployment, test:

- [ ] Home page loads
- [ ] Registration works
- [ ] Login works
- [ ] Dashboard accessible
- [ ] Application forms work
- [ ] File uploads work
- [ ] Admin dashboard accessible (if admin user)

### 10.2 Verify Database Connection

1. Register a test user on production
2. Check InsForge dashboard → Database → users
3. Verify record created ✅

### 10.3 Verify Storage Works

1. Upload a file via application form
2. Check InsForge dashboard → Storage → applications bucket
3. Verify file appears ✅

---

## 📊 Complete Checklist

### Before Running Locally:

- [ ] Dependencies installed (`npm install`)
- [ ] `.env.local` created and filled
- [ ] InsForge API keys obtained
- [ ] Database tables created (10 tables)
- [ ] Storage buckets created (4 buckets)
- [ ] All required environment variables set

### Before Deploying:

- [ ] Local development works (`npm run dev`)
- [ ] Code pushed to GitHub (or ready to upload)
- [ ] Vercel account created
- [ ] All environment variables ready to add to Vercel
- [ ] Webhook URLs ready (if using payments)

### After Deployment:

- [ ] Vercel deployment successful
- [ ] Environment variables added to Vercel
- [ ] Vercel deployment URL obtained
- [ ] `NEXT_PUBLIC_APP_URL` updated to Vercel URL
- [ ] Webhooks configured (if using payments)
- [ ] Production site tested
- [ ] Database connection verified
- [ ] File uploads verified

---

## 🔑 All Required Information Summary

### Backend (InsForge) - ALREADY DEPLOYED ✅

**Your Backend URL:**
```
https://tvadjv59.us-east.insforge.app
```

**Anonymous Key (Public):**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3OC0xMjM0LTU2NzgtOTBhYi1jZGVmMTIzNDU2NzgiLCJlbWFpbCI6ImFub25AaW5zZm9yZ2UuY29tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0MTMwMjR9.joe_HAEa7WqGL-5smEXWkUJIZU_G0oxWYRgJHQGvE90
```

**Service Role Key:**
- ⚠️ **You need to get this from InsForge dashboard**
- Go to Settings > API Keys
- Copy Service Role Key
- Add to `.env.local` and Vercel

### Frontend Configuration

**Required Environment Variables:**

```bash
# MUST HAVE:
NEXT_PUBLIC_INSFORGE_BASE_URL=https://tvadjv59.us-east.insforge.app
NEXT_PUBLIC_INSFORGE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3OC0xMjM0LTU2NzgtOTBhYi1jZGVmMTIzNDU2NzgiLCJlbWFpbCI6ImFub25AaW5zZm9yZ2UuY29tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0MTMwMjR9.joe_HAEa7WqGL-5smEXWkUJIZU_G0oxWYRgJHQGvE90
INSFORGE_API_KEY=<GET_FROM_INSFORGE_DASHBOARD>
NEXT_PUBLIC_API_URL=https://tvadjv59.us-east.insforge.app
NEXT_PUBLIC_APP_URL=http://localhost:3000  (or https://your-app.vercel.app for production)
ADMIN_EMAIL=kenstraining04@gmail.com
```

### Database Setup

**Required Tables (Create in InsForge):**
- users (might exist)
- applications
- bible_school_sessions
- events
- attendance
- partners
- posts
- donations
- notifications
- resources

**SQL Location:** `docs/insforge-models.md`

### Storage Setup

**Required Buckets (Create in InsForge):**
- applications
- sessions
- resources
- receipts

---

## ⚡ Quick Start Commands

### Local Development:

```powershell
# 1. Install
cd C:\Users\lenovo\clm-platform
npm install

# 2. Configure
Copy-Item .env.example .env.local
# Edit .env.local with your keys

# 3. Run
npm run dev
```

### Deploy to Vercel:

```powershell
# 1. Push to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main

# 2. Deploy
npm i -g vercel
vercel
vercel --prod
```

---

## 🎯 Order of Operations

### Do These IN ORDER:

1. ✅ **Install dependencies** (`npm install`)
2. ✅ **Get InsForge Service Role Key** (from dashboard)
3. ✅ **Create database tables** (SQL in `docs/insforge-models.md`)
4. ✅ **Create storage buckets** (4 buckets)
5. ✅ **Configure `.env.local`** (add all required variables)
6. ✅ **Test locally** (`npm run dev`)
7. ✅ **Verify everything works** (register, login, forms)
8. ✅ **Push to GitHub** (optional but recommended)
9. ✅ **Deploy to Vercel** (import from GitHub or upload)
10. ✅ **Add environment variables to Vercel** (same as `.env.local`)
11. ✅ **Configure webhooks** (if using payments)
12. ✅ **Test production** (verify everything works)

---

## 🆘 Troubleshooting

### "Cannot connect to backend"
→ Check `NEXT_PUBLIC_INSFORGE_BASE_URL` is correct  
→ Verify API keys are correct  
→ Check InsForge dashboard is accessible

### "Table doesn't exist"
→ Run SQL from `docs/insforge-models.md` again  
→ Verify tables in InsForge dashboard

### "Bucket not found"
→ Create storage buckets in InsForge dashboard  
→ Verify bucket names match exactly

### "Build fails on Vercel"
→ Check environment variables are set  
→ Verify all dependencies in `package.json`  
→ Check build logs in Vercel dashboard

---

## ✅ Verification Checklist

**Everything is ready when:**

- ✅ `npm install` completes without errors
- ✅ `npm run dev` starts successfully
- ✅ Home page loads at `localhost:3000`
- ✅ User registration works
- ✅ User appears in InsForge database
- ✅ Application forms load
- ✅ File uploads work
- ✅ Admin dashboard accessible (if admin user)
- ✅ All database tables exist
- ✅ All storage buckets exist
- ✅ Environment variables configured
- ✅ Production deployment successful

---

## 📞 Support

- **Backend Issues**: Check InsForge dashboard
- **Frontend Issues**: Check terminal/console errors
- **Deployment Issues**: Check Vercel logs
- **Email**: kenstraining04@gmail.com

---

**Status**: ✅ **ALL CODE IS READY - JUST FOLLOW STEPS ABOVE!**

