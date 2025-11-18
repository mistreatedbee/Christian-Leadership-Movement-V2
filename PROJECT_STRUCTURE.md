# CLM Platform - Complete Project Structure

## 📁 Directory Tree

```
clm-platform/
│
├── 📄 Configuration Files
│   ├── package.json              # Dependencies & scripts
│   ├── tsconfig.json             # TypeScript config
│   ├── next.config.js            # Next.js config
│   ├── tailwind.config.ts        # Tailwind CSS config
│   ├── postcss.config.js         # PostCSS config
│   ├── .eslintrc.json            # ESLint config
│   ├── .prettierrc               # Prettier config
│   ├── .gitignore                # Git ignore rules
│   ├── .env.example              # Environment variables template
│   ├── vercel.json               # Vercel deployment config
│   └── .nvmrc                    # Node.js version
│
├── 📖 Documentation
│   ├── README.md                 # Main project documentation
│   ├── QUICK_START.md            # Quick start guide
│   ├── DEPLOYMENT.md             # Deployment instructions
│   ├── PROJECT_STRUCTURE.md      # This file
│   └── docs/
│       ├── insforge-models.md           # Database schema
│       ├── PAYMENT_INTEGRATION.md       # Payment setup
│       ├── FEATURES_COMPLETE.md         # Feature list
│       ├── ENHANCEMENTS_COMPLETE.md     # Enhancement details
│       └── IMPLEMENTATION_STATUS.md     # Development status
│
├── 🌐 Public Assets
│   └── public/                   # Static files (images, fonts, etc.)
│
└── 💻 Source Code
    └── src/
        │
        ├── 📱 App Pages (Next.js App Router)
        │   └── app/
        │       ├── layout.tsx                    # Root layout
        │       ├── page.tsx                      # Home page
        │       ├── providers.tsx                 # React Query provider
        │       │
        │       ├── (public)/                     # Public pages
        │       │   ├── layout.tsx               # Public layout
        │       │   ├── about/page.tsx           # About page
        │       │   ├── bible-school/page.tsx    # Bible School page
        │       │   ├── events/page.tsx          # Events page
        │       │   └── donate/page.tsx          # Donate page
        │       │
        │       ├── auth/                         # Authentication
        │       │   ├── login/page.tsx           # Login page
        │       │   ├── register/page.tsx        # Registration
        │       │   └── forgot/page.tsx          # Password reset
        │       │
        │       ├── dashboard/                    # Member Dashboard
        │       │   ├── layout.tsx               # Dashboard layout
        │       │   ├── page.tsx                 # Dashboard home
        │       │   ├── applications/
        │       │   │   ├── page.tsx             # Applications list
        │       │   │   ├── submit/page.tsx      # Submit application
        │       │   │   └── [id]/page.tsx        # Application detail
        │       │   ├── bible-sessions/page.tsx  # Bible sessions
        │       │   ├── events/page.tsx          # Events
        │       │   └── donations/page.tsx       # Donations
        │       │
        │       ├── dashboard/admin/              # Admin Dashboard
        │       │   ├── layout.tsx               # Admin layout
        │       │   ├── page.tsx                 # Admin overview
        │       │   ├── applications/
        │       │   │   ├── page.tsx             # Applications management
        │       │   │   └── [id]/page.tsx        # Application review
        │       │   ├── donations/page.tsx       # Donations management
        │       │   ├── sessions/
        │       │   │   ├── page.tsx             # Sessions list
        │       │   │   └── new/page.tsx         # Create session
        │       │   ├── users/page.tsx           # User management
        │       │   ├── events/page.tsx          # Event management
        │       │   └── partners/page.tsx        # Partner management
        │       │
        │       ├── donate/
        │       │   └── success/page.tsx         # Donation success
        │       │
        │       └── api/                          # API Routes
        │           ├── donations/
        │           │   └── create/route.ts      # Create donation
        │           ├── applications/
        │           │   └── [id]/
        │           │       ├── pdf/route.ts     # Generate PDF
        │           │       └── notify/route.ts  # Send notification
        │           ├── webhooks/
        │           │   ├── stripe/route.ts      # Stripe webhook
        │           │   └── payfast/route.ts     # PayFast IPN
        │           └── receipts/
        │               └── [id]/route.ts        # Receipt PDF
        │
        ├── 🧩 Components
        │   └── components/
        │       ├── ui/                          # UI Components
        │       │   ├── button.tsx               # Button component
        │       │   ├── card.tsx                 # Card component
        │       │   └── input.tsx                # Input component
        │       │
        │       ├── form/                        # Form Components
        │       │   ├── multi-step-form.tsx      # Multi-step form
        │       │   ├── text-input.tsx           # Text input
        │       │   ├── textarea-input.tsx       # Textarea
        │       │   ├── select-input.tsx         # Select dropdown
        │       │   └── file-upload.tsx          # File upload
        │       │
        │       ├── applications/                # Application Forms
        │       │   ├── clm-membership-form.tsx  # CLM form
        │       │   └── bible-school-form.tsx    # Bible School form
        │       │
        │       ├── sessions/                    # Session Components
        │       │   └── calendar-invite-button.tsx # Calendar invite
        │       │
        │       ├── donation/                    # Donation Components
        │       │   └── donation-form.tsx        # Donation form
        │       │
        │       └── layout/                      # Layout Components
        │           ├── navbar.tsx               # Navigation bar
        │           └── footer.tsx               # Footer
        │
        ├── 🔧 Utilities & Libraries
        │   └── lib/
        │       ├── insforge.ts                  # InsForge SDK client
        │       ├── api.ts                       # API client
        │       ├── auth.ts                      # Auth service
        │       ├── pdf-generator.ts             # PDF generation
        │       ├── email-templates.ts           # Email templates
        │       ├── calendar-ics.ts              # Calendar generation
        │       └── payments.ts                  # Payment utilities
        │
        ├── 🪝 Custom Hooks
        │   └── hooks/
        │       ├── useAuth.ts                   # Auth hook
        │       └── useNotifications.ts          # Notifications hook
        │
        ├── 📝 Types
        │   └── types/
        │       └── index.ts                     # TypeScript types
        │
        ├── 🛠️ Utils
        │   └── utils/
        │       ├── helpers.ts                   # Helper functions
        │       └── cn.ts                        # Class name utility
        │
        └── 🎨 Styles
            └── styles/
                └── globals.css                  # Global styles

```

## 📊 File Statistics

### Component Breakdown

- **Pages**: ~25 pages (public, auth, dashboard, admin)
- **Components**: ~20 reusable components
- **API Routes**: ~8 API endpoints
- **Utilities**: ~7 utility libraries
- **Types**: Complete TypeScript definitions

### Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.4
- **State**: TanStack Query (React Query)
- **Forms**: React Hook Form + Zod
- **Payments**: Stripe + PayFast
- **PDF**: jsPDF
- **Backend**: InsForge.dev (BaaS)

## 🚀 Deployment Ready

All files are organized and ready for:
- ✅ Vercel deployment
- ✅ GitHub repository
- ✅ Local development
- ✅ Production builds

## 📦 What's Included

- Complete frontend application
- API routes for server-side logic
- Webhook handlers for payments
- PDF generation utilities
- Email template system
- Calendar integration
- File upload handling
- Complete documentation

## 📖 Next Steps

1. Review project structure
2. Read QUICK_START.md for local setup
3. Read DEPLOYMENT.md for Vercel deployment
4. Configure environment variables
5. Set up InsForge backend
6. Deploy and go live!

---

**Status**: ✅ Complete and production-ready

