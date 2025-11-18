# Complete Environment Variables Reference

## 🔑 All Variables You Need

### ✅ REQUIRED Variables (Must Have)

Copy these to `.env.local` and Vercel:

```bash
# ============================================
# REQUIRED - Backend Configuration
# ============================================

# Your InsForge Backend URL
NEXT_PUBLIC_INSFORGE_BASE_URL=https://tvadjv59.us-east.insforge.app

# InsForge Anonymous Key (Public Key - Safe for client-side)
NEXT_PUBLIC_INSFORGE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3OC0xMjM0LTU2NzgtOTBhYi1jZGVmMTIzNDU2NzgiLCJlbWFpbCI6ImFub25AaW5zZm9yZ2UuY29tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0MTMwMjR9.joe_HAEa7WqGL-5smEXWkUJIZU_G0oxWYRgJHQGvE90

# InsForge Service Role Key (Admin Key - Get from InsForge dashboard)
# ⚠️ GET THIS FROM INSFORGE DASHBOARD → Settings → API Keys
INSFORGE_API_KEY=YOUR_SERVICE_ROLE_KEY_HERE

# API Base URL (Same as InsForge URL usually)
NEXT_PUBLIC_API_URL=https://tvadjv59.us-east.insforge.app

# App URL (Local for dev, Vercel URL for production)
# For local: http://localhost:3000
# For production: https://your-app.vercel.app
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Admin Email (Used for notifications)
ADMIN_EMAIL=kenstraining04@gmail.com
```

### ⚠️ OPTIONAL Variables (Only if Using Feature)

#### Stripe Payments (Only if using Stripe)

```bash
# Stripe Publishable Key (Public - Safe for client-side)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_51...  # or pk_live_... for production

# Stripe Secret Key (Private - Server-side only)
STRIPE_SECRET_KEY=sk_test_51...  # or sk_live_... for production

# Stripe Webhook Secret (For webhook verification)
STRIPE_WEBHOOK_SECRET=whsec_...
```

**How to get:**
1. Create Stripe account at https://stripe.com
2. Go to Developers > API keys
3. Copy publishable key (starts with `pk_`)
4. Copy secret key (starts with `sk_`)
5. Set up webhook and get webhook secret (starts with `whsec_`)

#### PayFast Payments (Only if using PayFast)

```bash
# PayFast Merchant ID
PAYFAST_MERCHANT_ID=1000xxxx

# PayFast Merchant Key
PAYFAST_MERCHANT_KEY=xxxxxxxxxxxxxxxx

# PayFast Passphrase (For signature verification)
PAYFAST_PASSPHRASE=your-passphrase

# PayFast Sandbox Mode (true for testing, false for production)
PAYFAST_SANDBOX=true
```

**How to get:**
1. Create PayFast account at https://www.payfast.co.za
2. Go to Dashboard > Integration
3. Copy Merchant ID and Merchant Key
4. Set passphrase in settings
5. Use sandbox=true for testing

#### Email Service - SendGrid (Only if sending emails)

```bash
# SendGrid API Key
SENDGRID_API_KEY=SG.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# SendGrid From Email (Must be verified in SendGrid)
SENDGRID_FROM_EMAIL=noreply@clm.org.za
```

**How to get:**
1. Create SendGrid account at https://sendgrid.com
2. Go to Settings > API Keys
3. Create API key with "Full Access" or "Mail Send" permissions
4. Copy API key (starts with `SG.`)
5. Verify sender email in SendGrid

#### Storage - S3 (Only if using AWS S3 instead of InsForge storage)

```bash
# AWS S3 Configuration
S3_BUCKET_NAME=clm-uploads
S3_ACCESS_KEY=AKIA...
S3_SECRET_KEY=xxxxxxxxxxxxx
S3_REGION=af-south-1
```

**Note**: InsForge storage is recommended and already configured. Only use S3 if you need separate storage.

#### Logging (Optional)

```bash
# Log Level (info, debug, warn, error)
LOG_LEVEL=info
```

---

## 📝 Setup Instructions

### Step 1: Create `.env.local` File

In your `clm-platform` folder:

```powershell
# Windows PowerShell
Copy-Item .env.example .env.local

# Or manually create .env.local file
```

### Step 2: Add Required Variables

Open `.env.local` and add all REQUIRED variables above.

**Minimum Required:**
```bash
NEXT_PUBLIC_INSFORGE_BASE_URL=https://tvadjv59.us-east.insforge.app
NEXT_PUBLIC_INSFORGE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3OC0xMjM0LTU2NzgtOTBhYi1jZGVmMTIzNDU2NzgiLCJlbWFpbCI6ImFub25AaW5zZm9yZ2UuY29tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0MTMwMjR9.joe_HAEa7WqGL-5smEXWkUJIZU_G0oxWYRgJHQGvE90
INSFORGE_API_KEY=YOUR_SERVICE_ROLE_KEY_FROM_DASHBOARD
NEXT_PUBLIC_API_URL=https://tvadjv59.us-east.insforge.app
NEXT_PUBLIC_APP_URL=http://localhost:3000
ADMIN_EMAIL=kenstraining04@gmail.com
```

### Step 3: Get Service Role Key

**This is the only key you need to get manually:**

1. Log into InsForge dashboard
2. Go to **Settings** > **API Keys** (or similar)
3. Find **Service Role Key** or **Admin Key**
4. Copy the key (starts with `eyJ...`)
5. Replace `YOUR_SERVICE_ROLE_KEY_FROM_DASHBOARD` in `.env.local`

### Step 4: Add Optional Variables (If Needed)

Only add optional variables if you're using those features:
- Stripe: Only if using Stripe payments
- PayFast: Only if using PayFast payments
- SendGrid: Only if sending emails
- S3: Only if using AWS S3 storage

### Step 5: Add to Vercel (After Deployment)

1. After deploying to Vercel
2. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
3. Add ALL variables from `.env.local`
4. Update `NEXT_PUBLIC_APP_URL` to your Vercel URL:
   ```bash
   NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
   ```
5. Click "Redeploy" after adding variables

---

## 🔒 Security Notes

### Public Variables (Safe to expose)
These start with `NEXT_PUBLIC_` and are bundled in client-side code:
- `NEXT_PUBLIC_INSFORGE_BASE_URL` ✅
- `NEXT_PUBLIC_INSFORGE_ANON_KEY` ✅ (designed for client-side)
- `NEXT_PUBLIC_API_URL` ✅
- `NEXT_PUBLIC_APP_URL` ✅
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` ✅ (safe for client)

### Private Variables (Keep Secret)
These are server-side only and should NEVER be exposed:
- `INSFORGE_API_KEY` ⚠️ **KEEP SECRET**
- `STRIPE_SECRET_KEY` ⚠️ **KEEP SECRET**
- `STRIPE_WEBHOOK_SECRET` ⚠️ **KEEP SECRET**
- `PAYFAST_MERCHANT_KEY` ⚠️ **KEEP SECRET**
- `PAYFAST_PASSPHRASE` ⚠️ **KEEP SECRET**
- `SENDGRID_API_KEY` ⚠️ **KEEP SECRET**
- `S3_SECRET_KEY` ⚠️ **KEEP SECRET**

**Important**: Never commit `.env.local` to Git!

---

## ✅ Verification

After setting up environment variables:

### Test Locally:
```powershell
npm run dev
```
Should start without errors.

### Verify in Browser:
1. Go to `http://localhost:3000`
2. Open browser DevTools (F12) → Console
3. Should NOT see errors about missing environment variables

### Test Connection:
1. Try to register a user
2. Check InsForge dashboard → Database → users
3. Verify user created ✅

---

## 📋 Complete Checklist

### Local Development:
- [ ] `.env.local` file created
- [ ] All REQUIRED variables added
- [ ] `INSFORGE_API_KEY` obtained and added
- [ ] `npm run dev` starts successfully
- [ ] No environment variable errors in console

### Vercel Deployment:
- [ ] All variables added to Vercel
- [ ] `NEXT_PUBLIC_APP_URL` updated to Vercel URL
- [ ] Variables set for Production, Preview, Development
- [ ] Redeployed after adding variables
- [ ] Production site works correctly

---

## 🆘 Troubleshooting

### "Environment variable not defined"
→ Check variable name matches exactly (case-sensitive)  
→ Verify `.env.local` file exists in project root  
→ Restart dev server after adding variables

### "Cannot connect to backend"
→ Verify `NEXT_PUBLIC_INSFORGE_BASE_URL` is correct  
→ Check `NEXT_PUBLIC_INSFORGE_ANON_KEY` is correct  
→ Verify InsForge dashboard is accessible

### "Authentication failed"
→ Verify `INSFORGE_API_KEY` is the Service Role Key  
→ Check for extra spaces or quotes in variable values  
→ Verify key hasn't expired (though they usually don't)

---

**All Required Information**: See this file for complete reference!

