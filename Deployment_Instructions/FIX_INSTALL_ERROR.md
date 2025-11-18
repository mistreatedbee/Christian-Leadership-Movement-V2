# 🔧 Fix for npm install Error

## Problem
```
npm error 404 Not Found - GET https://registry.npmjs.org/@radix-ui%2freact-calendar - Not found
```

## Cause
The package `@radix-ui/react-calendar` doesn't exist. It might have been:
- Added by mistake
- Referenced in an old package-lock.json
- Required by a dependency that no longer exists

## Solution

### Option 1: Clean Install (Recommended)

1. **Delete package-lock.json and node_modules:**
   ```powershell
   cd C:\clm-platform
   Remove-Item package-lock.json -Force -ErrorAction SilentlyContinue
   Remove-Item node_modules -Recurse -Force -ErrorAction SilentlyContinue
   ```

2. **Install fresh:**
   ```powershell
   npm install
   ```

### Option 2: If you need calendar functionality

If you need a calendar/date picker, I've added `react-day-picker` which works well with Radix UI. The package.json has been updated.

### Option 3: Manual fix

If the error persists, check if there's a package-lock.json with the bad reference:
```powershell
Get-Content package-lock.json | Select-String "react-calendar"
```

---

## Updated Package.json

I've updated the package.json to:
- ✅ Remove any reference to `@radix-ui/react-calendar` (it doesn't exist)
- ✅ Add `react-day-picker` if calendar functionality is needed
- ✅ Keep all other Radix UI packages

---

## After Fix

Run:
```powershell
npm install
```

Should install successfully now! ✅

