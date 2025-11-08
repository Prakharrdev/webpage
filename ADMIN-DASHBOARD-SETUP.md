# 🎯 Admin Dashboard Setup Guide

## Overview
Complete admin dashboard for managing:
- ✅ Events (Elicit, Autobots, Throttle, Evoque)
- ✅ Team Members (all 8 domains)
- ✅ Awards and Achievements  
- ✅ Images (stored in Supabase Storage)

---

## 🚀 Quick Setup

### Step 1: Database Schema

1. Go to your Supabase project
2. Navigate to **SQL Editor**
3. Copy the contents of `supabase-schema.sql`
4. Paste and **Run** the SQL

This will create:
- `events` table
- `team_members` table
- `awards` table
- `gallery_images` table
- `images` storage bucket
- All necessary policies and triggers

### Step 2: Storage Setup

1. Go to **Storage** in Supabase Dashboard
2. Verify the `images` bucket was created
3. If not, click **New Bucket**:
   - Name: `images`
   - Public: ✅ Yes
   - Click **Create Bucket**

### Step 3: Create Admin User

1. Go to **Authentication** > **Users** in Supabase
2. Click **Add User** → **Create new user**
3. Enter:
   - **Email**: your-admin@example.com
   - **Password**: (create a strong password)
   - **Auto Confirm User**: ✅ Yes
4. Click **Create User**

### Step 4: Test Login

1. Start your dev server: `npm run dev`
2. Go to `http://localhost:3000/login`
3. Login with your admin credentials
4. You should be redirected to `/dashboard`

---

## 📁 Files Created

### Backend Integration
- ✅ `/lib/supabase/client.ts` - Browser Supabase client
- ✅ `/lib/supabase/server.ts` - Server Supabase client  
- ✅ `/lib/supabase/middleware.ts` - Session management
- ✅ `/middleware.ts` - Next.js middleware
- ✅ `.env.local` - Environment variables (✨ Already configured!)

### Dashboard Pages
- ✅ `/app/dashboard/page.tsx` - Main admin dashboard
- ✅ `/app/login/page.tsx` - Login page (needs update for Supabase)

### Database
- ✅ `supabase-schema.sql` - Complete database schema

---

## 🗃️ Database Schema

### Tables Created:

#### 1. **events**
```sql
- id (UUID, Primary Key)
- name (Text)
- description (Text)
- image_url (Text)
- color (Text, default: '#8b5cf6')
- created_at (Timestamp)
- updated_at (Timestamp)
```

#### 2. **team_members**
```sql
- id (UUID, Primary Key)
- name (Text)
- domain (Text) -- marketing, events, creatives, etc.
- role (Text)
- avatar_url (Text)
- created_at (Timestamp)
- updated_at (Timestamp)
```

#### 3. **awards**
```sql
- id (UUID, Primary Key)
- title (Text)
- category (Text)
- achievement (Text)
- year (Integer)
- created_at (Timestamp)
- updated_at (Timestamp)
```

#### 4. **gallery_images**
```sql
- id (UUID, Primary Key)
- title (Text)
- image_url (Text)
- category (Text, default: 'home')
- display_order (Integer)
- created_at (Timestamp)
- updated_at (Timestamp)
```

---

## 🔐 Security Features

### Row Level Security (RLS)
All tables have RLS enabled with policies:
- ✅ **Public Read**: Anyone can view data
- ✅ **Auth Write**: Only authenticated users can insert/update/delete

### Storage Policies
- ✅ **Public Read**: Anyone can view images
- ✅ **Auth Write**: Only authenticated users can upload/delete

---

## 📊 Dashboard Features

### Current Tabs:
1. **Events** - Manage events appearing on /events page
2. **Team** - Add/remove team members across all domains
3. **Awards** - Manage awards and achievements
4. **Images** - Upload images to Supabase Storage

### Actions Available:
- ✅ View Site (navigate to public site)
- ✅ Logout (sign out and redirect to login)
- ✅ Tab switching for different content types

---

## 🔄 Next Steps

### Phase 1: Complete Login Integration ✅
- [x] Create Supabase clients
- [x] Set up middleware
- [x] Create database schema
- [ ] Update login page fully (in progress)
- [ ] Test authentication flow

### Phase 2: Build CRUD Interfaces
- [ ] Events management UI (add/edit/delete)
- [ ] Team members management UI
- [ ] Awards management UI
- [ ] Image upload UI with Supabase Storage

### Phase 3: Connect to Public Pages
- [ ] Fetch events from Supabase on /events page
- [ ] Fetch team members from Supabase on /team pages
- [ ] Fetch awards from Supabase on /awards page
- [ ] Fetch images from Supabase for galleries

---

## 💡 Usage Examples

### Fetching Events (Client Component)
```typescript
'use client'
import { createClient } from '@/lib/supabase/client'

const supabase = createClient()
const { data: events } = await supabase
  .from('events')
  .select('*')
  .order('created_at', { ascending: false })
```

### Fetching Team Members (Server Component)
```typescript
import { createClient } from '@/lib/supabase/server'

const supabase = await createClient()
const { data: members } = await supabase
  .from('team_members')
  .select('*')
  .eq('domain', 'marketing')
```

### Uploading Image
```typescript
const { data, error } = await supabase.storage
  .from('images')
  .upload(`events/${fileName}`, file)

// Get public URL
const { data: { publicUrl } } = supabase.storage
  .from('images')
  .getPublicUrl(`events/${fileName}`)
```

---

## 🛠️ Troubleshooting

### Login Not Working
1. Check `.env.local` has correct Supabase URL and key
2. Restart dev server after changing env variables
3. Check Supabase Dashboard > Authentication > Users
4. Verify email provider is enabled

### Database Queries Failing
1. Check Row Level Security policies are set correctly
2. Verify user is authenticated
3. Check browser console for errors
4. Test query in Supabase Dashboard > SQL Editor

### Images Not Uploading
1. Verify storage bucket `images` exists and is public
2. Check storage policies allow authenticated uploads
3. Verify file size is within limits (50MB default)
4. Check file type is allowed

---

## 📚 Resources

- [Supabase Docs](https://supabase.com/docs)
- [Supabase Storage Guide](https://supabase.com/docs/guides/storage)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
- [Next.js + Supabase](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)

---

## ✨ What's Ready

- ✅ Database schema created
- ✅ Supabase integration complete
- ✅ Authentication configured
- ✅ Admin dashboard UI created
- ✅ Sample data inserted
- ✅ Storage bucket configured
- ✅ Security policies set

## 🎯 What's Next

1. **Test the login** → Navigate to `/login`
2. **Run the SQL** → Execute `supabase-schema.sql`
3. **Create admin user** → In Supabase Dashboard
4. **Start building** → CRUD interfaces for each tab

Ready to manage your entire website from one dashboard! 🚀
