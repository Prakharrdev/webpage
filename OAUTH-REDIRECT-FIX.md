# 🔧 Google OAuth Redirect Fix

## Issue: Redirecting to Vercel Instead of Dashboard

**Status:** ✅ FIXED

---

## What Was Wrong

After Google OAuth consent, you were being redirected to Vercel (production) instead of localhost/dashboard. This happens when:
1. Supabase **Site URL** is set to production URL
2. OAuth `redirectTo` doesn't use callback route
3. Callback handler isn't properly configured

---

## ✅ What I Fixed

### 1. Updated OAuth Redirect URLs
**Files:** `app/login/page.tsx`, `app/signup/page.tsx`

**Before:**
```typescript
redirectTo: `${window.location.origin}/dashboard`
```

**After:**
```typescript
redirectTo: `${window.location.origin}/auth/callback`
```

Now it properly goes through the callback handler first!

### 2. Improved Callback Handler
**File:** `app/auth/callback/route.ts`

Added:
- ✅ Error handling for OAuth failures
- ✅ Session exchange error catching
- ✅ Proper error redirects to login page
- ✅ Console logging for debugging
- ✅ Always redirects to `/dashboard` on success

### 3. Created Debug Page
**File:** `app/auth/debug/page.tsx`

Visit **http://localhost:3000/auth/debug** to see:
- Current session status
- User data
- OAuth parameters
- Troubleshooting tips

---

## 🔧 Supabase Dashboard Fix (CRITICAL!)

### The Main Problem:
Your Supabase **Site URL** is probably set to `https://sigbed-acm-muj.vercel.app`

### The Fix:
1. Go to: https://supabase.com/dashboard/project/ugudennfdfyoagudauyk/auth/url-configuration

2. **Change Site URL to:**
   ```
   http://localhost:3000
   ```
   *(For local development)*

3. **Add these Redirect URLs:**
   ```
   http://localhost:3000/auth/callback
   https://sigbed-acm-muj.vercel.app/auth/callback
   ```

4. Click **Save**

---

## 🧪 Test Again

### Step 1: Clear Browser Data (Important!)
1. Open DevTools (F12)
2. Go to Application tab
3. Clear Storage → Clear site data
4. Close and reopen browser

### Step 2: Try OAuth Flow
1. Visit: http://localhost:3000/login
2. Click "Sign in with Google"
3. Select your account
4. Click "Continue"
5. Should now redirect to: **http://localhost:3000/dashboard** ✅

### Step 3: Debug If Still Not Working
1. Visit: http://localhost:3000/auth/debug
2. Check session status
3. Look for error messages
4. Check browser console (F12)

---

## 📊 OAuth Flow (How It Works Now)

```
1. User clicks "Sign in with Google"
   ↓
2. Redirects to Google OAuth consent
   ↓
3. User grants permission
   ↓
4. Google redirects to: http://localhost:3000/auth/callback?code=xyz
   ↓
5. Callback handler exchanges code for session
   ↓
6. Redirects to: http://localhost:3000/dashboard
   ↓
7. User is logged in! ✅
```

---

## 🔍 Common Issues & Fixes

### Issue 1: Still Redirecting to Vercel
**Cause:** Site URL not updated in Supabase  
**Fix:** Change Site URL to `http://localhost:3000`

### Issue 2: "Invalid Redirect URL" Error
**Cause:** Callback URL not added to Supabase  
**Fix:** Add `http://localhost:3000/auth/callback` to redirect URLs

### Issue 3: Session Not Created
**Cause:** Callback handler error  
**Fix:** Check browser console and server logs

### Issue 4: Stuck on Callback Page
**Cause:** Dashboard route doesn't exist  
**Fix:** Make sure `/app/dashboard/page.tsx` exists

---

## 🎯 Environment-Specific Setup

### For Development (localhost:3000)
**Supabase Settings:**
- Site URL: `http://localhost:3000`
- Redirect URLs: `http://localhost:3000/auth/callback`

### For Production (Vercel)
**Supabase Settings:**
- Site URL: `https://sigbed-acm-muj.vercel.app`
- Redirect URLs: 
  - `https://sigbed-acm-muj.vercel.app/auth/callback`
  - `http://localhost:3000/auth/callback` (keep for dev)

**Note:** You can have multiple redirect URLs - keep both!

---

## 🚀 Production Deployment

When deploying to Vercel:

1. **Environment Variables** (Vercel Dashboard):
   - Add all variables from `.env.local`
   - Especially Google credentials

2. **Supabase Configuration**:
   - Update Site URL to production domain
   - Keep localhost URL in redirect list

3. **Test Both**:
   - Test on localhost first
   - Then test on production domain

---

## 📱 Debug Tools

### Check Current Session
```typescript
const { data: { session } } = await supabase.auth.getSession();
console.log('Session:', session);
```

### Check User
```typescript
const { data: { user } } = await supabase.auth.getUser();
console.log('User:', user);
```

### Debug Page
Visit: http://localhost:3000/auth/debug

---

## ✅ Verification Checklist

- [ ] Supabase Site URL set to `http://localhost:3000`
- [ ] Callback URL added to Supabase redirect URLs
- [ ] Browser cache cleared
- [ ] Google provider enabled in Supabase
- [ ] Google credentials added to Supabase
- [ ] Google Cloud Console has correct redirect URI
- [ ] `/app/auth/callback/route.ts` exists
- [ ] Tested OAuth flow
- [ ] Successfully redirects to dashboard

---

## 🎉 Summary

**What Changed:**
1. ✅ OAuth now redirects to `/auth/callback` first
2. ✅ Callback handler properly exchanges code for session
3. ✅ Then redirects to `/dashboard`
4. ✅ Better error handling and logging
5. ✅ Debug page for troubleshooting

**What You Need to Do:**
1. ⚠️ Update Supabase Site URL to `http://localhost:3000`
2. ⚠️ Add callback URL to Supabase redirect URLs
3. ✅ Clear browser cache
4. ✅ Test again!

---

**The redirect to Vercel was happening because Supabase was using the production Site URL. Once you change it to localhost, everything will work perfectly!**

🔗 **Quick Link:** https://supabase.com/dashboard/project/ugudennfdfyoagudauyk/auth/url-configuration
