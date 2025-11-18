# Installation Guide

## Prerequisites

Before installing, ensure you have:

- **Node.js 18+** (check with `node --version`)
- **npm** or **yarn** (comes with Node.js)
- **Git** (optional, for version control)

## Step-by-Step Installation

### 1. Navigate to Project Directory

```bash
cd clm-platform
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages from `package.json`.

**Expected time**: 2-5 minutes depending on internet speed.

### 3. Configure Environment Variables

```bash
# Copy the example file
cp .env.example .env.local

# Or on Windows:
copy .env.example .env.local
```

Then edit `.env.local` with your actual values:

```bash
# Required
NEXT_PUBLIC_INSFORGE_BASE_URL=https://your-insforge-url.insforge.app
NEXT_PUBLIC_INSFORGE_ANON_KEY=your-anon-key-here
INSFORGE_API_KEY=your-service-role-key-here
NEXT_PUBLIC_API_URL=https://your-insforge-url.insforge.app
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Optional - Add others as needed
```

### 4. Verify Installation

Check that everything is installed correctly:

```bash
# Check Node version (should be 18+)
node --version

# Check npm version
npm --version

# Verify TypeScript can compile
npm run type-check
```

### 5. Start Development Server

```bash
npm run dev
```

You should see:
```
✓ Ready in X.Xs
○ Local:        http://localhost:3000
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Troubleshooting Installation

### Port Already in Use

If port 3000 is already in use:

```bash
# Option 1: Use different port
npm run dev -- -p 3001

# Option 2: Kill process on port 3000
# On Windows (PowerShell):
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process

# On Mac/Linux:
lsof -ti:3000 | xargs kill
```

### Module Not Found Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json .next
npm install

# Or on Windows:
rmdir /s node_modules
del package-lock.json
rmdir /s .next
npm install
```

### TypeScript Errors

```bash
# Check TypeScript configuration
npm run type-check

# If errors, ensure all dependencies are installed
npm install --save-dev @types/node @types/react @types/react-dom
```

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next

# On Windows:
rmdir /s .next

# Try building again
npm run build
```

## Verify Installation

After installation, verify everything works:

1. **Check dependencies installed:**
   ```bash
   npm list --depth=0
   ```

2. **Run type check:**
   ```bash
   npm run type-check
   ```

3. **Start dev server:**
   ```bash
   npm run dev
   ```

4. **Visit localhost:3000** - Should see home page

## Next Steps

After successful installation:

1. ✅ Configure InsForge backend (see `docs/insforge-models.md`)
2. ✅ Set up environment variables
3. ✅ Test local development
4. ✅ Deploy to Vercel (see `DEPLOYMENT.md`)

## Need Help?

- Check `QUICK_START.md` for quick setup
- Check `DEPLOYMENT.md` for deployment help
- Email: kenstraining04@gmail.com

---

**Installation Status**: Ready to proceed! ✅

