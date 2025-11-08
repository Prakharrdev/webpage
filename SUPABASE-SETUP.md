# Supabase Setup Guide

## 🚀 Quick Start

### Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in:
   - **Project Name**: Your project name (e.g., "SIGBED Website")
   - **Database Password**: Choose a strong password
   - **Region**: Choose closest to your users
5. Click "Create new project" (takes ~2 minutes)

### Step 2: Get Your API Credentials

1. Go to **Project Settings** (gear icon in sidebar)
2. Click **API** in the left menu
3. You'll see:
   - **Project URL**: Copy this
   - **Project API keys** → **anon/public**: Copy this key

### Step 3: Configure Environment Variables

1. Open `.env.local` file in your project root
2. Replace the placeholder values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### Step 4: Set Up Authentication

1. In Supabase Dashboard, go to **Authentication** → **Providers**
2. Enable **Email** provider (enabled by default)
3. Configure **Site URL**: `http://localhost:3000` (for development)
4. Add **Redirect URLs**: 
   - `http://localhost:3000/auth/callback`
   - Add your production URL when deployed

### Step 5: Install Dependencies

Run this command in your terminal:

```bash
npm install @supabase/supabase-js @supabase/ssr
```

## 📁 Files Created

The following Supabase integration files have been created:

1. **`/lib/supabase/client.ts`** - Client-side Supabase instance
2. **`/lib/supabase/server.ts`** - Server-side Supabase instance
3. **`/lib/supabase/middleware.ts`** - Session refresh middleware
4. **`/middleware.ts`** - Next.js middleware configuration
5. **`.env.local`** - Environment variables (add to .gitignore!)

## 🔐 Authentication Features Ready

Your login and signup pages will support:

- ✅ Email/Password authentication
- ✅ Session management
- ✅ Protected routes
- ✅ Automatic token refresh

## 🗃️ Database Setup (Optional)

### Create a Users Profile Table

Run this SQL in Supabase SQL Editor:

```sql
-- Create profiles table
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  full_name text,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table profiles enable row level security;

-- Create policies
create policy "Public profiles are viewable by everyone."
  on profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile."
  on profiles for update
  using ( auth.uid() = id );

-- Create a trigger to automatically create profile on signup
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
```

## 📝 Usage Examples

### Client Component (Browser)

```typescript
'use client'
import { createClient } from '@/lib/supabase/client'

export default function MyComponent() {
  const supabase = createClient()
  
  // Sign up
  const signUp = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })
  }
  
  // Sign in
  const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
  }
  
  // Sign out
  const signOut = async () => {
    await supabase.auth.signOut()
  }
}
```

### Server Component

```typescript
import { createClient } from '@/lib/supabase/server'

export default async function ServerComponent() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  return <div>User: {user?.email}</div>
}
```

## 🔄 Next Steps

1. ✅ Install Supabase packages
2. ✅ Set up environment variables
3. ✅ Enable authentication in Supabase Dashboard
4. ⏳ Update login/signup pages to use Supabase
5. ⏳ Test authentication flow
6. ⏳ Deploy to production and update redirect URLs

## 🆘 Troubleshooting

### "Invalid API key" error
- Check that your `.env.local` variables are correct
- Restart your dev server after adding env variables

### Authentication not working
- Verify email provider is enabled in Supabase Dashboard
- Check redirect URLs are configured correctly
- Look at browser console for errors

### Session not persisting
- Make sure middleware.ts is in the root directory
- Check that cookies are not being blocked

## 📚 Resources

- [Supabase Docs](https://supabase.com/docs)
- [Supabase Auth Helpers](https://supabase.com/docs/guides/auth/auth-helpers/nextjs)
- [Next.js App Router Guide](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)

---

Ready to connect! Just add your Supabase credentials to `.env.local` and restart the dev server. 🚀
