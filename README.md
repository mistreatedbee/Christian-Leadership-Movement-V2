# Christian Leadership Movement (CLM) Platform

A full production-ready web platform for the Christian Leadership Movement featuring public marketing site, member dashboard, admin dashboard, application management, Bible School sessions, donations, and more.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env.local
# Edit .env.local with your InsForge credentials
```

### 3. Set Up Backend (InsForge)
See **[BACKEND_QUICK_START.md](./BACKEND_QUICK_START.md)** for 5-minute setup.

### 4. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Deploy to Vercel
See **[DEPLOYMENT.md](./DEPLOYMENT.md)** for deployment instructions.

## 📋 Documentation

- **[QUICK_START.md](./QUICK_START.md)** - Quick start guide
- **[BACKEND_QUICK_START.md](./BACKEND_QUICK_START.md)** - Backend setup (5 minutes)
- **[BACKEND_SETUP.md](./BACKEND_SETUP.md)** - Complete backend guide
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Vercel deployment guide
- **[DEPLOYMENT_VERCEL.md](./DEPLOYMENT_VERCEL.md)** - Step-by-step Vercel deployment
- **[INSTALL.md](./INSTALL.md)** - Installation instructions
- **[PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)** - Project structure
- **[DOWNLOAD_INSTRUCTIONS.md](./DOWNLOAD_INSTRUCTIONS.md)** - Download & setup

## 🔧 Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript
- **Backend**: InsForge.dev (BaaS) - **Already deployed!**
- **Styling**: Tailwind CSS 3.4
- **State**: TanStack Query (React Query)
- **Forms**: React Hook Form + Zod
- **Payments**: Stripe + PayFast
- **PDF**: jsPDF
- **Deployment**: Vercel (optimized)

## ✅ Features

### Public Site
- Home page with hero section
- About page
- Bible School information
- Events listing
- Donation page

### Member Dashboard
- Application management (CLM & Bible School)
- Bible School session registration
- Event registration
- Donation history with receipts
- Calendar integration

### Admin Dashboard
- User management
- Application review & approval
- PDF export for applications
- Session management
- Donation tracking
- Partner management

### Application Forms
- **CLM Membership Application** (3-step form)
- **Bible School Application** (5-step form with payment)
- Auto-save drafts
- File uploads
- Complete validation

### Payments
- Stripe integration (global)
- PayFast integration (South Africa)
- Webhook handlers
- Receipt generation

### Additional Features
- PDF generation (applications & receipts)
- Email notifications (SendGrid ready)
- Calendar invites (ICS)
- File upload management
- Notification system

## 🔑 Backend: InsForge.dev

**Important**: The backend is **already deployed** by InsForge. You just need to configure it.

### Your Backend URL
```
https://tvadjv59.us-east.insforge.app
```

### What You Need to Do:
1. **Access InsForge Dashboard** → Get API keys
2. **Create Database Tables** → Use SQL from `docs/insforge-models.md`
3. **Create Storage Buckets** → Set up file storage
4. **Configure Frontend** → Add API keys to `.env.local`

**See [BACKEND_QUICK_START.md](./BACKEND_QUICK_START.md) for 5-minute setup!**

## 🗂️ Project Structure

```
clm-platform/
├── src/
│   ├── app/              # Next.js pages (App Router)
│   │   ├── (public)/    # Public pages
│   │   ├── auth/        # Authentication
│   │   ├── dashboard/   # Member dashboard
│   │   │   └── admin/   # Admin dashboard
│   │   └── api/         # API routes
│   ├── components/      # React components
│   ├── lib/             # Utilities & API clients
│   ├── hooks/           # React hooks
│   ├── types/           # TypeScript types
│   └── utils/           # Helper functions
├── docs/                # Documentation
├── public/              # Static assets
└── Configuration files
```

## ⚙️ Environment Variables

Required variables (see `.env.example`):

```bash
# InsForge Backend (REQUIRED)
NEXT_PUBLIC_INSFORGE_BASE_URL=https://tvadjv59.us-east.insforge.app
NEXT_PUBLIC_INSFORGE_ANON_KEY=your-anon-key
INSFORGE_API_KEY=your-service-role-key

# App Configuration
NEXT_PUBLIC_API_URL=https://tvadjv59.us-east.insforge.app
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Payments (Optional)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_...
STRIPE_SECRET_KEY=sk_...
STRIPE_WEBHOOK_SECRET=whsec_...
PAYFAST_MERCHANT_ID=...
PAYFAST_MERCHANT_KEY=...
PAYFAST_PASSPHRASE=...

# Email (Optional)
SENDGRID_API_KEY=SG...
SENDGRID_FROM_EMAIL=noreply@clm.org.za

# Other
ADMIN_EMAIL=kenstraining04@gmail.com
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

The platform is optimized for Vercel deployment:

1. **Push to GitHub** (or upload directly)
2. **Import in Vercel** dashboard
3. **Add environment variables**
4. **Deploy!**

See **[DEPLOYMENT_VERCEL.md](./DEPLOYMENT_VERCEL.md)** for step-by-step instructions.

### Deployment Checklist

- [ ] Backend configured (InsForge)
- [ ] Database tables created
- [ ] Storage buckets created
- [ ] Environment variables set
- [ ] Webhooks configured (if using payments)
- [ ] Test deployment
- [ ] Custom domain (optional)

## 📚 Additional Documentation

- **[docs/insforge-models.md](./docs/insforge-models.md)** - Database schema
- **[docs/PAYMENT_INTEGRATION.md](./docs/PAYMENT_INTEGRATION.md)** - Payment setup
- **[docs/FEATURES_COMPLETE.md](./docs/FEATURES_COMPLETE.md)** - Feature list
- **[docs/ENHANCEMENTS_COMPLETE.md](./docs/ENHANCEMENTS_COMPLETE.md)** - Enhancements

## 🛠️ Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run format       # Format code with Prettier
npm run type-check   # Check TypeScript types
```

### Tech Stack Details

- **Next.js 14**: App Router, Server Components, API Routes
- **TypeScript**: Full type safety
- **Tailwind CSS 3.4**: Utility-first styling
- **TanStack Query**: Data fetching & caching
- **React Hook Form + Zod**: Form validation
- **InsForge SDK**: Backend integration

## 🔒 Security

- Row Level Security (RLS) on database tables
- Environment variables for secrets
- Secure webhook validation (Stripe/PayFast)
- HTTPS required for production
- CORS configured properly

## ✅ Status

**Project Status**: ✅ **Complete and Production-Ready**

- ✅ All features implemented
- ✅ Backend integrated (InsForge)
- ✅ Payment systems ready
- ✅ PDF generation working
- ✅ Email system ready
- ✅ Calendar integration complete
- ✅ Ready for Vercel deployment

## 📞 Support

- **Email**: kenstraining04@gmail.com
- **Documentation**: Check `/docs` folder
- **Backend Issues**: Check InsForge dashboard

## 📄 License

Copyright © 2025 Christian Leadership Movement

---

## 🎯 Getting Started

**New to the project?** Start here:

1. Read **[QUICK_START.md](./QUICK_START.md)**
2. Set up backend: **[BACKEND_QUICK_START.md](./BACKEND_QUICK_START.md)**
3. Install dependencies: `npm install`
4. Configure environment: Copy `.env.example` to `.env.local`
5. Run dev server: `npm run dev`
6. Deploy: **[DEPLOYMENT_VERCEL.md](./DEPLOYMENT_VERCEL.md)**

**Ready to deploy?** See **[DEPLOYMENT_VERCEL.md](./DEPLOYMENT_VERCEL.md)**
