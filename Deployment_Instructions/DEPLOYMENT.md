# Deployment Guide - Vercel

## Quick Deploy to Vercel

The CLM Platform is ready for deployment on Vercel. Follow these steps:

## 1. Prerequisites

- GitHub account (recommended) or GitLab/Bitbucket
- Vercel account (free tier works)
- InsForge account and backend URL
- Stripe account (optional)
- PayFast account (optional, for SA)

## 2. Prepare Your Code

### Option A: Push to GitHub

1. Initialize git repository:
   ```bash
   cd clm-platform
   git init
   git add .
   git commit -m "Initial commit - CLM Platform"
   ```

2. Create a new repository on GitHub

3. Push your code:
   ```bash
   git remote add origin <your-github-repo-url>
   git branch -M main
   git push -u origin main
   ```

### Option B: Direct Upload

1. Zip the `clm-platform` folder
2. Upload to Vercel via their dashboard

## 3. Deploy to Vercel

### Via Vercel Dashboard

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your Git repository (or upload zip)
4. Configure project:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./` (or leave default)
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`

### Via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   cd clm-platform
   vercel
   ```

4. Follow prompts and deploy:
   ```bash
   vercel --prod
   ```

## 4. Configure Environment Variables

In Vercel Dashboard > Your Project > Settings > Environment Variables, add:

### Required Variables

```bash
# InsForge Backend
NEXT_PUBLIC_INSFORGE_BASE_URL=https://your-insforge-url.insforge.app
NEXT_PUBLIC_INSFORGE_ANON_KEY=your-anon-key-here
INSFORGE_API_KEY=your-service-role-key-here

# API Configuration
NEXT_PUBLIC_API_URL=https://your-insforge-url.insforge.app

# App URL (Your Vercel deployment URL)
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```

### Optional - Stripe (for payments)

```bash
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### Optional - PayFast (for SA payments)

```bash
PAYFAST_MERCHANT_ID=your-merchant-id
PAYFAST_MERCHANT_KEY=your-merchant-key
PAYFAST_PASSPHRASE=your-passphrase
PAYFAST_SANDBOX=false
```

### Optional - Email (SendGrid)

```bash
SENDGRID_API_KEY=SG...
SENDGRID_FROM_EMAIL=noreply@clm.org.za
```

### Optional - Storage (if using S3)

```bash
S3_BUCKET_NAME=clm-uploads
S3_ACCESS_KEY=your-access-key
S3_SECRET_KEY=your-secret-key
S3_REGION=af-south-1
```

### Other

```bash
ADMIN_EMAIL=kenstraining04@gmail.com
LOG_LEVEL=info
```

**Important**: Set these for **Production**, **Preview**, and **Development** environments as needed.

## 5. Configure Webhooks

### Stripe Webhook

1. In Stripe Dashboard > Developers > Webhooks
2. Add endpoint: `https://your-app.vercel.app/api/webhooks/stripe`
3. Select events:
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
   - `charge.succeeded`
   - `invoice.payment_succeeded`
   - `invoice.payment_failed`
4. Copy webhook signing secret to `STRIPE_WEBHOOK_SECRET`

### PayFast IPN

1. In PayFast Dashboard > Settings > Integration Settings
2. Set Notify URL: `https://your-app.vercel.app/api/webhooks/payfast`
3. Set Return URL: `https://your-app.vercel.app/donate/success`
4. Set Cancel URL: `https://your-app.vercel.app/donate?canceled=true`

## 6. Post-Deployment Setup

### 1. Create InsForge Database Models

Use the SQL in `docs/insforge-models.md` to create all tables in InsForge dashboard or via API.

### 2. Create Storage Buckets

In InsForge dashboard, create these buckets:
- `applications` - For application attachments
- `sessions` - For Bible School session materials
- `resources` - For downloadable resources
- `receipts` - For donation receipts (optional)

### 3. Test Your Deployment

1. Visit your Vercel URL
2. Test registration/login
3. Submit a test application
4. Test donation flow (if configured)
5. Check admin dashboard

## 7. Custom Domain (Optional)

1. In Vercel Dashboard > Your Project > Settings > Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. Update `NEXT_PUBLIC_APP_URL` environment variable

## 8. Environment-Specific Settings

### Production
- Use production Stripe keys
- Set `PAYFAST_SANDBOX=false`
- Use production InsForge backend
- Enable monitoring

### Preview/Development
- Use test Stripe keys
- Set `PAYFAST_SANDBOX=true`
- Use staging InsForge backend

## 9. Monitoring & Logs

- **Vercel Logs**: Dashboard > Your Project > Logs
- **Function Logs**: Monitor API routes
- **Error Tracking**: Consider adding Sentry
- **Analytics**: Add Vercel Analytics

## 10. Performance Optimization

Vercel automatically handles:
- ✅ Edge Network (CDN)
- ✅ Automatic HTTPS
- ✅ Image Optimization
- ✅ Serverless Functions
- ✅ Automatic Scaling

## Troubleshooting

### Build Fails

1. Check Node.js version (should be 18+)
2. Verify all dependencies in `package.json`
3. Check build logs in Vercel dashboard
4. Ensure TypeScript errors are resolved

### Environment Variables Not Working

1. Verify variables are set for correct environment
2. Check variable names match exactly
3. Redeploy after adding variables
4. Restart deployment if needed

### Webhooks Not Working

1. Verify webhook URLs are publicly accessible
2. Check HTTPS is enabled (required)
3. Verify webhook secrets match
4. Check Vercel function logs

### Database Connection Issues

1. Verify InsForge URL and keys
2. Check network connectivity
3. Verify RLS policies allow connections
4. Check InsForge dashboard for errors

## Support

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **InsForge Docs**: Check InsForge dashboard
- **CLM Support**: kenstraining04@gmail.com

## Next Steps

1. ✅ Deploy to Vercel
2. ✅ Configure environment variables
3. ✅ Set up webhooks
4. ✅ Create database models
5. ✅ Test all features
6. ✅ Set up custom domain (optional)
7. ✅ Configure monitoring
8. ✅ Go live! 🚀

