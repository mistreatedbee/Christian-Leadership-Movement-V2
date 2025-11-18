# CLM Platform - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies

```bash
cd clm-platform
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Edit `.env.local` and fill in your values:

```bash
# Required - InsForge Backend
NEXT_PUBLIC_INSFORGE_BASE_URL=https://your-insforge-url.insforge.app
NEXT_PUBLIC_INSFORGE_ANON_KEY=your-anon-key-here
INSFORGE_API_KEY=your-service-role-key-here

# Required - App Configuration
NEXT_PUBLIC_API_URL=https://your-insforge-url.insforge.app
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Set Up InsForge Backend

1. Go to InsForge dashboard
2. Create database tables using SQL from `docs/insforge-models.md`
3. Create storage buckets:
   - `applications`
   - `sessions`
   - `resources`
   - `receipts` (optional)

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Test the Application

1. **Register**: Go to `/auth/register` and create an account
2. **Submit Application**: Go to `/dashboard/applications/submit`
3. **Admin Access**: Set your user role to `ADMIN` in InsForge database

## 📦 Project Structure

```
clm-platform/
├── src/
│   ├── app/              # Next.js pages (App Router)
│   ├── components/       # React components
│   ├── lib/              # Utilities & API clients
│   ├── hooks/            # React hooks
│   ├── types/            # TypeScript types
│   └── utils/            # Helper functions
├── docs/                 # Documentation
├── public/               # Static assets
├── .env.example          # Environment variables template
├── package.json          # Dependencies
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run format       # Format code with Prettier
npm run type-check   # Check TypeScript types
```

## 📚 Documentation

- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Complete deployment guide
- **[docs/insforge-models.md](./docs/insforge-models.md)** - Database schema
- **[docs/PAYMENT_INTEGRATION.md](./docs/PAYMENT_INTEGRATION.md)** - Payment setup
- **[docs/FEATURES_COMPLETE.md](./docs/FEATURES_COMPLETE.md)** - Feature list

## 🎯 Key Features

✅ Public marketing site  
✅ Member dashboard  
✅ Admin dashboard  
✅ Application forms (CLM & Bible School)  
✅ Payment integration (Stripe + PayFast)  
✅ PDF generation  
✅ Email notifications  
✅ Calendar integration  
✅ File uploads  

## 🚨 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000
# Or use different port
npm run dev -- -p 3001
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
```

### Environment Variables Not Working
- Ensure `.env.local` exists (not just `.env`)
- Restart dev server after adding variables
- Check variable names match exactly

## 📞 Support

- Email: kenstraining04@gmail.com
- Check documentation in `/docs` folder
- Review error logs in terminal

## 🎉 Next Steps

1. ✅ Complete Quick Start
2. ✅ Configure payment providers (optional)
3. ✅ Set up email service (optional)
4. ✅ Deploy to Vercel (see DEPLOYMENT.md)
5. ✅ Go live!

