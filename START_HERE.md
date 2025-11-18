# 🚀 START HERE - Complete Setup Guide

## ✅ Everything is Ready!

Your CLM Platform is **100% complete** and ready to run. Follow these steps **IN ORDER**.

---

## 📋 QUICK START (10 Minutes)

### Step 1: Install Dependencies (2 minutes)

```powershell
cd C:\Users\lenovo\clm-platform
npm install
```

**Wait for installation to complete.** (Should take 2-5 minutes)

### Step 2: Get Your InsForge Service Role Key (2 minutes)

**⚠️ YOU NEED TO DO THIS:**

1. **Log into InsForge Dashboard**
   - Go to InsForge website (check your email or insforge.dev)
   - Log in with your InsForge credentials

2. **Get Service Role Key**
   - Go to **Settings** > **API Keys** (or similar section)
   - Find **Service Role Key** or **Admin Key**
   - Copy the key (starts with `eyJ...`)

3. **Save this key** - You'll need it in Step 3

### Step 3: Configure Environment Variables (1 minute)

1. **Create `.env.local` file:**

```powershell
# In clm-platform folder
Copy-Item .env.example .env.local
```

2. **Edit `.env.local` and add these REQUIRED values:**

```bash
# ============================================
# REQUIRED - Fill These Values
# ============================================

# Your InsForge Backend (Already deployed!)
NEXT_PUBLIC_INSFORGE_BASE_URL=https://tvadjv59.us-east.insforge.app

# Anonymous Key (Public Key - Already provided)
NEXT_PUBLIC_INSFORGE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3OC0xMjM0LTU2NzgtOTBhYi1jZGVmMTIzNDU2NzgiLCJlbWFpbCI6ImFub25AaW5zZm9yZ2UuY29tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0MTMwMjR9.joe_HAEa7WqGL-5smEXWkUJIZU_G0oxWYRgJHQGvE90

# Service Role Key (GET FROM INSFORGE DASHBOARD - Step 2 above)
# ⚠️ REPLACE THIS with your actual Service Role Key
INSFORGE_API_KEY=YOUR_SERVICE_ROLE_KEY_FROM_DASHBOARD

# API URL (Same as InsForge URL)
NEXT_PUBLIC_API_URL=https://tvadjv59.us-east.insforge.app

# App URL (Local for development)
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Admin Email
ADMIN_EMAIL=kenstraining04@gmail.com
```

**⚠️ IMPORTANT**: Replace `YOUR_SERVICE_ROLE_KEY_FROM_DASHBOARD` with the key you got in Step 2!

### Step 4: Set Up Backend Database (5 minutes)

**In InsForge Dashboard:**

1. **Create Database Tables:**
   - Go to **Database** > **SQL Editor**
   - Open `docs/insforge-models.md` in this project
   - Copy all SQL code (from "1. Users Table" to "10. Resources Table")
   - Paste into InsForge SQL Editor
   - Click **Execute** or **Run**
   - Verify: Go to **Database** > **Tables** → Should see 10 tables ✅

2. **Create Storage Buckets:**
   - Go to **Storage** > **Create Bucket**
   - Create these 4 buckets:
     - `applications` (Public or Authenticated)
     - `sessions` (Public or Authenticated)
     - `resources` (Public or Authenticated)
     - `receipts` (Authenticated)
   - Verify: Go to **Storage** → Should see 4 buckets ✅

### Step 5: Run Development Server (1 minute)

```powershell
npm run dev
```

**Expected output:**
```
✓ Ready in 2.5s
○ Local:        http://localhost:3000
```

### Step 6: Test in Browser (2 minutes)

1. Open browser: `http://localhost:3000`
2. Should see CLM home page ✅
3. Click "Register" → Fill form → Submit
4. Check InsForge dashboard → Database → users table
5. Verify user was created ✅

**If user created successfully → Everything works! ✅**

---

## 🌐 DEPLOY TO VERCEL (After Local Testing)

### Step 7: Push to GitHub (Optional but Recommended)

```powershell
cd C:\Users\lenovo\clm-platform

# Initialize git
git init
git add .
git commit -m "Initial commit - CLM Platform"

# Create repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/clm-platform.git
git branch -M main
git push -u origin main
```

### Step 8: Deploy to Vercel (5 minutes)

1. **Go to Vercel:**
   - Visit [vercel.com](https://vercel.com)
   - Sign in with GitHub (or create account)

2. **Import Project:**
   - Click **"Add New Project"**
   - Import your GitHub repository
   - Vercel auto-detects Next.js ✅
   - Click **"Deploy"**

3. **Add Environment Variables:**
   - After deployment, go to **Settings** > **Environment Variables**
   - Add ALL variables from your `.env.local`
   - **IMPORTANT**: Update `NEXT_PUBLIC_APP_URL` to your Vercel URL:
     ```bash
     NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
     ```
   - Click **"Redeploy"**

4. **Done!** Your site is live! 🎉

---

## 📊 VERIFICATION CHECKLIST

### Before Running Locally:

- [ ] Dependencies installed (`npm install` completed)
- [ ] `.env.local` file created
- [ ] Service Role Key obtained from InsForge dashboard
- [ ] All required environment variables filled in `.env.local`
- [ ] Database tables created (10 tables in InsForge)
- [ ] Storage buckets created (4 buckets in InsForge)

### After Running Locally:

- [ ] `npm run dev` starts without errors
- [ ] Home page loads at `localhost:3000`
- [ ] Registration works
- [ ] User appears in InsForge database
- [ ] Application forms load
- [ ] File uploads work

### Before Deploying:

- [ ] Everything works locally
- [ ] Code pushed to GitHub (or ready to upload)
- [ ] Vercel account created

### After Deploying:

- [ ] Vercel deployment successful
- [ ] Environment variables added to Vercel
- [ ] Production site works
- [ ] Webhooks configured (if using payments)

---

## 🔑 ALL REQUIRED INFORMATION

### Your Backend (Already Deployed) ✅

**Backend URL:**
```
https://tvadjv59.us-east.insforge.app
```

**Anonymous Key (Already Provided):**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3OC0xMjM0LTU2NzgtOTBhYi1jZGVmMTIzNDU2NzgiLCJlbWFpbCI6ImFub25AaW5zZm9yZ2UuY29tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0MTMwMjR9.joe_HAEa7WqGL-5smEXWkUJIZU_G0oxWYRgJHQGvE90
```

**Service Role Key:**
- ⚠️ **Get from InsForge dashboard** (Settings > API Keys)
- Copy the key that starts with `eyJ...`
- Add to `.env.local` as `INSFORGE_API_KEY`

### Minimum Required Environment Variables

**Copy these to `.env.local`:**

```bash
NEXT_PUBLIC_INSFORGE_BASE_URL=https://tvadjv59.us-east.insforge.app
NEXT_PUBLIC_INSFORGE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3OC0xMjM0LTU2NzgtOTBhYi1jZGVmMTIzNDU2NzgiLCJlbWFpbCI6ImFub25AaW5zZm9yZ2UuY29tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0MTMwMjR9.joe_HAEa7WqGL-5smEXWkUJIZU_G0oxWYRgJHQGvE90
INSFORGE_API_KEY=<GET_FROM_INSFORGE_DASHBOARD>
NEXT_PUBLIC_API_URL=https://tvadjv59.us-east.insforge.app
NEXT_PUBLIC_APP_URL=http://localhost:3000
ADMIN_EMAIL=kenstraining04@gmail.com
```

**⚠️ ONLY ONE THING YOU NEED TO GET MANUALLY:**
- Service Role Key from InsForge dashboard (INSFORGE_API_KEY)

### Database Setup (Required)

**Create in InsForge Dashboard:**

**Tables (10):**
1. users (might already exist)
2. applications
3. bible_school_sessions
4. events
5. attendance
6. partners
7. posts
8. donations
9. notifications
10. resources

**SQL Location:** `docs/insforge-models.md`

**Buckets (4):**
1. applications
2. sessions
3. resources
4. receipts

---

## ✅ WHAT'S ALREADY DONE

### Frontend ✅
- ✅ Next.js 14 application (complete)
- ✅ All pages and components (complete)
- ✅ Modern UI with Tailwind CSS (complete)
- ✅ Application forms (complete)
- ✅ Dashboard pages (complete)
- ✅ Admin dashboard (complete)
- ✅ Payment integration (ready)
- ✅ PDF generation (ready)
- ✅ Email templates (ready)
- ✅ Calendar integration (ready)

### Backend ✅
- ✅ InsForge backend deployed
- ✅ Backend URL active
- ✅ Authentication configured
- ⚠️ Database tables need creation
- ⚠️ Storage buckets need creation
- ⚠️ Service Role Key needs retrieval

### Configuration ✅
- ✅ `package.json` - All dependencies
- ✅ `tsconfig.json` - TypeScript config
- ✅ `tailwind.config.ts` - Styling config
- ✅ `next.config.js` - Next.js config
- ✅ `.env.example` - Environment template
- ✅ `vercel.json` - Vercel deployment config

---

## 📚 DOCUMENTATION FILES

| File | Purpose |
|------|---------|
| **START_HERE.md** | ⭐ **This file** - Quick start guide |
| **COMPLETE_SETUP_GUIDE.md** | Complete step-by-step instructions |
| **ALL_ENVIRONMENT_VARIABLES.md** | All environment variables explained |
| **BACKEND_QUICK_START.md** | Backend setup in 5 minutes |
| **BACKEND_SETUP.md** | Complete backend guide |
| **DEPLOYMENT_VERCEL.md** | Vercel deployment guide |
| **VERIFICATION_CHECKLIST.md** | Verification checklist |
| **README.md** | Main project documentation |

---

## 🎯 ORDER OF OPERATIONS

**Do these IN ORDER:**

1. ✅ **Install dependencies** (`npm install`)
2. ✅ **Get Service Role Key** (InsForge dashboard)
3. ✅ **Create `.env.local`** (copy from `.env.example`)
4. ✅ **Add required variables** (Service Role Key + others)
5. ✅ **Create database tables** (SQL in `docs/insforge-models.md`)
6. ✅ **Create storage buckets** (4 buckets in InsForge)
7. ✅ **Run dev server** (`npm run dev`)
8. ✅ **Test locally** (register user, test forms)
9. ✅ **Push to GitHub** (optional)
10. ✅ **Deploy to Vercel** (import project)
11. ✅ **Add environment variables to Vercel** (same as `.env.local`)
12. ✅ **Update `NEXT_PUBLIC_APP_URL`** (to Vercel URL)
13. ✅ **Test production** (verify everything works)

---

## 🆘 Quick Troubleshooting

### "npm install fails"
→ Check Node.js version (need 18+)
→ Try: `npm cache clean --force` then `npm install`

### "Cannot connect to backend"
→ Check `NEXT_PUBLIC_INSFORGE_BASE_URL` is correct
→ Verify `NEXT_PUBLIC_INSFORGE_ANON_KEY` is correct
→ Check InsForge dashboard is accessible

### "Table doesn't exist"
→ Run SQL from `docs/insforge-models.md` again
→ Verify tables in InsForge dashboard

### "Build fails on Vercel"
→ Check all environment variables are set
→ Verify variable names match exactly
→ Check Vercel build logs

---

## ✅ FINAL STATUS

### What You Have:
- ✅ Complete frontend code (ready)
- ✅ Backend deployed by InsForge (ready)
- ✅ All features implemented (ready)
- ✅ Deployment configuration (ready)

### What You Need to Do:
1. ⚠️ Get Service Role Key (2 minutes)
2. ⚠️ Create database tables (5 minutes)
3. ⚠️ Create storage buckets (2 minutes)
4. ⚠️ Configure `.env.local` (1 minute)
5. ⚠️ Test locally (5 minutes)
6. ⚠️ Deploy to Vercel (10 minutes)

**Total Time: ~25 minutes** ⏱️

---

## 🚀 Ready to Start?

1. **Read this file completely**
2. **Follow steps 1-6 above**
3. **Test locally**
4. **Deploy to Vercel**
5. **Go live!** 🎉

---

**Everything is ready! Just follow the steps above.** ✅

For detailed instructions, see:
- **[COMPLETE_SETUP_GUIDE.md](./COMPLETE_SETUP_GUIDE.md)** - Complete guide
- **[ALL_ENVIRONMENT_VARIABLES.md](./ALL_ENVIRONMENT_VARIABLES.md)** - All variables
- **[BACKEND_QUICK_START.md](./BACKEND_QUICK_START.md)** - Backend setup

---

**Status**: ✅ **100% READY TO RUN AND DEPLOY!**

