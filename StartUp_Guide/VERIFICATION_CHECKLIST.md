# ✅ Complete Verification Checklist

## 🎯 Pre-Run Verification

### 1. Project Structure ✅

- [ ] `clm-platform/` folder exists at `C:\Users\lenovo\clm-platform`
- [ ] `package.json` exists and has all dependencies
- [ ] `src/` folder with all subfolders exists
- [ ] `docs/` folder with documentation exists
- [ ] Configuration files exist (`.tsconfig.json`, `tailwind.config.ts`, etc.)

### 2. Dependencies ✅

- [ ] Run `npm install` - Should complete without errors
- [ ] All packages install successfully
- [ ] No missing dependency warnings

**Verify with:**
```powershell
cd C:\Users\lenovo\clm-platform
npm install
npm list --depth=0
```

### 3. Environment Variables ✅

- [ ] `.env.local` file exists
- [ ] All REQUIRED variables are filled:
  - [ ] `NEXT_PUBLIC_INSFORGE_BASE_URL`
  - [ ] `NEXT_PUBLIC_INSFORGE_ANON_KEY`
  - [ ] `INSFORGE_API_KEY` (Service Role Key)
  - [ ] `NEXT_PUBLIC_API_URL`
  - [ ] `NEXT_PUBLIC_APP_URL`
  - [ ] `ADMIN_EMAIL`

**Check:**
```powershell
# Verify file exists
Test-Path .env.local  # Should return True

# View variables (don't share output publicly)
Get-Content .env.local
```

### 4. Backend (InsForge) ✅

- [ ] Can access InsForge dashboard
- [ ] Service Role Key obtained
- [ ] Database tables created (10 tables):
  - [ ] users
  - [ ] applications
  - [ ] bible_school_sessions
  - [ ] events
  - [ ] attendance
  - [ ] partners
  - [ ] posts
  - [ ] donations
  - [ ] notifications
  - [ ] resources
- [ ] Storage buckets created (4 buckets):
  - [ ] applications
  - [ ] sessions
  - [ ] resources
  - [ ] receipts

**Verify in InsForge Dashboard:**
- Go to Database → Tables (should see 10 tables)
- Go to Storage → Buckets (should see 4 buckets)

---

## 🚀 Local Development Verification

### 5. Development Server ✅

```powershell
npm run dev
```

**Expected:**
- [ ] Server starts without errors
- [ ] Shows: `✓ Ready in X.Xs`
- [ ] Shows: `○ Local: http://localhost:3000`
- [ ] No TypeScript errors
- [ ] No build errors

### 6. Browser Verification ✅

Open `http://localhost:3000`:

- [ ] Home page loads
- [ ] No console errors (F12 → Console)
- [ ] Navigation works
- [ ] Footer appears
- [ ] Styles load correctly (Tailwind CSS)
- [ ] Images/logo display (if added)

### 7. Authentication Flow ✅

**Test Registration:**
- [ ] Go to `/auth/register`
- [ ] Fill registration form
- [ ] Submit successfully
- [ ] Check InsForge dashboard → users table
- [ ] Verify user record created ✅

**Test Login:**
- [ ] Go to `/auth/login`
- [ ] Enter credentials
- [ ] Login successful
- [ ] Redirected to dashboard ✅

### 8. Dashboard Access ✅

After login:
- [ ] Dashboard loads (`/dashboard`)
- [ ] Navigation menu appears
- [ ] Overview stats display
- [ ] No errors in console

### 9. Application Forms ✅

**CLM Membership Form:**
- [ ] Navigate to `/dashboard/applications/submit?type=CLM_MEMBERSHIP`
- [ ] Form loads with 3 steps
- [ ] Can navigate between steps
- [ ] Form validation works
- [ ] File upload component works

**Bible School Form:**
- [ ] Navigate to `/dashboard/applications/submit?type=BIBLE_SCHOOL`
- [ ] Form loads with 5 steps
- [ ] Bank details display
- [ ] Copy-to-clipboard works
- [ ] Form validation works

### 10. File Upload ✅

- [ ] Can select file in form
- [ ] File preview appears
- [ ] File uploads successfully
- [ ] Check InsForge dashboard → Storage → applications bucket
- [ ] File appears in bucket ✅

### 11. Admin Dashboard ✅

**Requires Admin Role:**
1. In InsForge dashboard, edit users table
2. Set your user's `role` to `ADMIN`

Then test:
- [ ] Can access `/dashboard/admin`
- [ ] Overview page loads
- [ ] Applications management loads
- [ ] Can view applications list
- [ ] Can approve/reject applications

---

## 🌐 Production Deployment Verification

### 12. Vercel Deployment ✅

- [ ] Code pushed to GitHub (or uploaded)
- [ ] Vercel project created
- [ ] Build succeeds on Vercel
- [ ] Deployment completes successfully
- [ ] Live URL accessible (e.g., `https://clm-platform.vercel.app`)

### 13. Environment Variables on Vercel ✅

In Vercel Dashboard → Settings → Environment Variables:

- [ ] All variables from `.env.local` are added
- [ ] `NEXT_PUBLIC_APP_URL` set to Vercel URL
- [ ] Variables set for Production environment
- [ ] No typos in variable names

### 14. Production Site Testing ✅

Visit your Vercel URL:

- [ ] Home page loads
- [ ] No console errors
- [ ] Registration works
- [ ] Login works
- [ ] Dashboard accessible
- [ ] Forms work
- [ ] File uploads work
- [ ] Database connection works (verify user in InsForge)

### 15. Webhooks (If Using Payments) ✅

**Stripe:**
- [ ] Webhook endpoint configured in Stripe
- [ ] URL: `https://your-app.vercel.app/api/webhooks/stripe`
- [ ] Webhook secret added to Vercel
- [ ] Test webhook receives events

**PayFast:**
- [ ] IPN URL configured: `https://your-app.vercel.app/api/webhooks/payfast`
- [ ] Passphrase matches Vercel environment variable
- [ ] Test payment processes correctly

---

## 🎨 UI & Design Verification

### 16. Modern UI ✅

**Colors:**
- [ ] Primary dark blue (#0A1A44) displays correctly
- [ ] Gold accent (#D4A66A) displays correctly
- [ ] Neutral background (#F7F5F0) displays correctly
- [ ] White text on dark backgrounds is readable

**Typography:**
- [ ] Inter font loads (or fallback)
- [ ] Poppins font loads for headings (or fallback)
- [ ] Text is readable
- [ ] Headings styled correctly

**Components:**
- [ ] Buttons have hover effects
- [ ] Cards have shadows
- [ ] Forms are styled correctly
- [ ] Modal/dialog components work
- [ ] Navigation is accessible

**Responsive:**
- [ ] Mobile view works (resize browser)
- [ ] Tablet view works
- [ ] Desktop view works
- [ ] Navigation collapses on mobile

---

## 🗄️ Database Verification

### 17. Database Connection ✅

- [ ] Can read from database (e.g., view users)
- [ ] Can write to database (e.g., create user)
- [ ] Can update records (e.g., update application status)
- [ ] Can delete records (if needed)
- [ ] Relationships work (e.g., user → applications)

**Test:**
1. Register user → Check InsForge dashboard → users table
2. Submit application → Check applications table
3. Update application → Check record updated

### 18. Database Tables ✅

Verify all tables exist in InsForge:

- [ ] users
- [ ] applications
- [ ] bible_school_sessions
- [ ] events
- [ ] attendance
- [ ] partners
- [ ] posts
- [ ] donations
- [ ] notifications
- [ ] resources

**Check:** InsForge Dashboard → Database → Tables

---

## 📦 Storage Verification

### 19. File Storage ✅

- [ ] Can upload file via form
- [ ] File appears in correct bucket
- [ ] Can download file from bucket
- [ ] File URLs are accessible
- [ ] File size limits enforced

**Test:**
1. Upload file via application form
2. Check InsForge dashboard → Storage → applications bucket
3. Verify file appears ✅

---

## 🔌 API Verification

### 20. API Endpoints ✅

**Test these endpoints work:**

- [ ] `POST /auth/register` - Registration
- [ ] `POST /auth/login` - Login
- [ ] `GET /applications` - List applications
- [ ] `POST /applications` - Create application
- [ ] `GET /sessions` - List sessions
- [ ] `POST /donations/create` - Create donation
- [ ] `POST /uploads` - File upload

**Note**: These are handled by InsForge SDK automatically, but verify they work through the UI.

---

## 🎯 Complete Status Check

### Ready for Local Development?
- ✅ All files present
- ✅ Dependencies installed
- ✅ Environment variables configured
- ✅ Backend accessible
- ✅ Database tables created
- ✅ Storage buckets created

### Ready for Production Deployment?
- ✅ Local development works
- ✅ All features tested
- ✅ Code pushed to Git (or ready)
- ✅ Environment variables ready for Vercel
- ✅ Webhooks configured (if using payments)
- ✅ Custom domain ready (optional)

---

## 📊 Final Verification

Run this complete test:

```powershell
# 1. Check dependencies
npm list --depth=0

# 2. Type check
npm run type-check

# 3. Build test
npm run build

# 4. Start server
npm run dev
```

**All should complete without errors.**

---

## ✅ Everything is Ready When:

1. ✅ `npm install` completes successfully
2. ✅ `.env.local` has all required variables
3. ✅ `npm run dev` starts without errors
4. ✅ Home page loads at `localhost:3000`
5. ✅ Registration works
6. ✅ User appears in InsForge database
7. ✅ Application forms work
8. ✅ File uploads work
9. ✅ Admin dashboard accessible
10. ✅ Production deployment successful

---

**Status**: ✅ **VERIFY ALL ABOVE, THEN YOU'RE READY TO DEPLOY!**

