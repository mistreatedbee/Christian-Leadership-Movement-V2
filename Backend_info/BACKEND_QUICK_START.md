# Backend Quick Start - 5 Minute Setup

## 🎯 TL;DR

**Your backend is already deployed!** InsForge hosts it for you. You just need to:
1. Create database tables
2. Create storage buckets
3. Get API keys

## Step 1: Access InsForge (2 minutes)

1. Go to your InsForge dashboard (usually at insforge.dev or your provider's URL)
2. Sign in with your credentials
3. Find your backend URL: `https://tvadjv59.us-east.insforge.app`

## Step 2: Get API Keys (1 minute)

1. In InsForge dashboard, go to **Settings** > **API Keys**
2. Copy **Anonymous Key** (public key)
3. Copy **Service Role Key** (admin key)
4. Add to `.env.local`:
   ```bash
   NEXT_PUBLIC_INSFORGE_BASE_URL=https://tvadjv59.us-east.insforge.app
   NEXT_PUBLIC_INSFORGE_ANON_KEY=your-anon-key-here
   INFORGE_API_KEY=your-service-role-key-here
   ```

## Step 3: Create Database Tables (2 minutes)

### Option A: Via SQL Editor (Fastest)

1. In InsForge dashboard, go to **Database** > **SQL Editor**
2. Open `docs/insforge-models.md` in this project
3. Copy the SQL from "1. Users Table" through "10. Resources Table"
4. Paste into SQL Editor
5. Click "Execute"
6. Verify tables created in **Database** > **Tables**

### Option B: Via Dashboard UI

1. Go to **Database** > **Tables** > **Create Table**
2. Create each table manually (see `docs/insforge-models.md` for schema)

## Step 4: Create Storage Buckets (30 seconds each)

1. Go to **Storage** > **Create Bucket**
2. Create these buckets:
   - `applications` (Public or Authenticated)
   - `sessions` (Public or Authenticated)
   - `resources` (Public or Authenticated)
   - `receipts` (Authenticated)

## Step 5: Test Connection

1. Start frontend: `npm run dev`
2. Go to `http://localhost:3000/auth/register`
3. Register a test user
4. Check InsForge dashboard > **Database** > **users** table
5. Verify user was created ✅

## ✅ Done!

Your backend is now configured and ready to use!

## 🔍 Verify Everything Works

- ✅ Database tables created (10 tables)
- ✅ Storage buckets created (4 buckets)
- ✅ API keys configured in frontend
- ✅ User registration works
- ✅ File upload works

## 🚨 Common Issues

### "Table doesn't exist"
→ Run the SQL from `docs/insforge-models.md` again

### "Bucket not found"
→ Create the storage buckets in InsForge dashboard

### "Authentication failed"
→ Check API keys match exactly (no extra spaces)

### "CORS error"
→ Check CORS settings in InsForge dashboard settings

## 📚 Need More Details?

See `BACKEND_SETUP.md` for complete instructions.

---

**Time to complete**: ~5 minutes  
**Difficulty**: Easy  
**Status**: ✅ Backend is already deployed by InsForge - just configure it!

