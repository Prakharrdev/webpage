# 🔐 SIGBED ACM - Authentication System

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16.0.1-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-Auth-green?style=for-the-badge&logo=supabase)
![Google OAuth](https://img.shields.io/badge/Google-OAuth_2.0-red?style=for-the-badge&logo=google)

**A modern, secure authentication system with Google OAuth and OTP support**

[Live Demo](https://sigbed-acm-muj.vercel.app) · [Report Bug](https://github.com/Prakharrdev/webpage/issues) · [Request Feature](https://github.com/Prakharrdev/webpage/issues)

</div>

---

## ✨ Features

### 🎯 **Multiple Authentication Methods**

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  🔑 Password Authentication    │  ✅ Traditional login  │
│  📧 Email OTP Verification     │  ✅ Passwordless auth │
│  🌐 Google OAuth 2.0           │  ✅ One-click sign-in │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### 🎨 **Beautiful UI/UX**

- 🌈 **Purple-Pink Gradient Theme** - Eye-catching color scheme
- ✨ **Smooth Animations** - Hover effects, scale transitions, fade-ins
- 📱 **Fully Responsive** - Works on all devices
- 🎭 **GridScan Background** - Dynamic animated grid effect
- 🔔 **Real-time Feedback** - Error messages, success notifications

### 🔒 **Security Features**

- ✅ **Password Validation** - 8-32 chars, uppercase, lowercase, numbers, special chars
- ✅ **Email OTP** - 6-digit codes with 2-minute expiry
- ✅ **Captcha Verification** - Math-based challenge on signup
- ✅ **Session Management** - Secure token-based authentication
- ✅ **OAuth 2.0** - Industry-standard Google authentication

---

## 🚀 Quick Start

### Prerequisites

```bash
Node.js 18+ 
npm or yarn
Supabase account
Google Cloud Console project
```

### Installation

```bash
# Clone the repository
git clone https://github.com/Prakharrdev/webpage.git
cd webpage/webpage

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your credentials

# Run development server
npm run dev
```

Visit **http://localhost:3000** 🎉

---

## 🔧 Configuration

### 📝 Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key

# Google OAuth Configuration
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

### 🗄️ Supabase Setup

1. **Enable Email Provider**
   - Dashboard → Authentication → Providers → Email ✅

2. **Configure Google OAuth**
   - Dashboard → Authentication → Providers → Google
   - Add Client ID and Secret

3. **Set Redirect URLs**
   ```
   http://localhost:3000/auth/callback
   https://your-domain.vercel.app/auth/callback
   ```

4. **Update Email Templates**
   - Dashboard → Authentication → Email Templates
   - Use custom templates from `SUPABASE-EMAIL-TEMPLATE.md`

### 🌐 Google Cloud Console

1. Create OAuth 2.0 Client ID
2. Add authorized redirect URI:
   ```
   https://your-project.supabase.co/auth/v1/callback
   ```

---

## 📂 Project Structure

```
webpage/
├── app/
│   ├── auth/
│   │   ├── callback/
│   │   │   └── route.ts          # OAuth callback handler
│   │   └── debug/
│   │       └── page.tsx           # Debug page for auth testing
│   ├── login/
│   │   └── page.tsx               # Login page (Password/OTP/Google)
│   ├── signup/
│   │   └── page.tsx               # Signup page with validation
│   ├── dashboard/
│   │   └── page.tsx               # Protected dashboard route
│   └── test-otp/
│       └── page.tsx               # OTP testing utility
├── lib/
│   └── supabase/
│       ├── client.ts              # Browser Supabase client
│       ├── server.ts              # Server Supabase client
│       └── middleware.ts          # Session refresh middleware
├── components/
│   ├── GridScan.tsx               # Animated background
│   └── [other components]
└── middleware.ts                  # Next.js middleware
```

---

## 🎨 Color Scheme

```css
/* Primary Colors */
--purple-400: #a78bfa
--purple-500: #8b5cf6
--purple-600: #7c3aed
--pink-400: #f0abfc
--pink-500: #ec4899
--pink-600: #db2777

/* Accents */
--cyan-400: #22d3ee
--emerald-500: #10b981

/* Background */
--black: #000000
--gray-900: #111827
```

---

## 📱 Pages & Routes

| Route | Description | Auth Required |
|-------|-------------|---------------|
| `/` | Landing page with animations | ❌ |
| `/home` | Home page | ❌ |
| `/login` | Login with Password/OTP/Google | ❌ |
| `/signup` | Signup with email verification | ❌ |
| `/dashboard` | Protected user dashboard | ✅ |
| `/auth/callback` | OAuth redirect handler | ❌ |
| `/auth/debug` | Debug auth status & session | ❌ |
| `/test-otp` | OTP testing utility | ❌ |

---

## 🧪 Testing

### Test OTP Functionality

Visit **http://localhost:3000/test-otp**

Features:
- ✅ Send OTP to any email
- ✅ Verify OTP codes
- ✅ Check current session
- ✅ View configuration status

### Debug Authentication

Visit **http://localhost:3000/auth/debug**

Shows:
- 📊 Current session data
- 👤 User information
- 🔗 OAuth parameters
- ⚠️ Troubleshooting tips

### Manual Testing Checklist

- [ ] Password login works
- [ ] OTP email received and verified
- [ ] Google OAuth redirects correctly
- [ ] Session persists after login
- [ ] Protected routes require authentication
- [ ] Logout functionality works
- [ ] Error messages display properly

---

## 🎯 Key Components

### 🔒 Login Page (`/app/login/page.tsx`)

**Features:**
- ✨ Dual-mode authentication (Password/OTP)
- 🌐 Google sign-in button
- ⏱️ OTP expiry timer (120 seconds)
- 🔄 Resend OTP with cooldown (30 seconds)
- 💾 Remember me functionality

**UI Elements:**
```
┌──────────────────────────────┐
│  [Password] [OTP]            │ ← Mode switcher
│                              │
│  Email: ___________________  │
│  Password: ________________  │
│  ☑ Remember me              │
│                              │
│  [   Sign In   ]             │
│                              │
│  ─── or continue with ───    │
│                              │
│  [ 🔵 Sign in with Google ]  │
└──────────────────────────────┘
```

### ✍️ Signup Page (`/app/signup/page.tsx`)

**Features:**
- 📝 Comprehensive form validation
- 🔐 Real-time password strength indicator
- 📱 Mobile number validation (10 digits)
- 🤖 Math captcha verification
- 📧 Email OTP verification after signup
- 🌐 Google sign-up option

**Validation Rules:**
- Name: 1-32 characters
- Email: Valid format
- Mobile: Exactly 10 digits
- Password: 8-32 chars, uppercase, lowercase, number, special char

### 🎨 Design System

**Components:**
- `GridScan` - Animated grid background
- `TextType` - Typing animation effect
- `HeroButton` - Gradient CTA button
- `PixelBlast` - Particle effects
- Custom input styling with purple/pink theme

---

## 🛠️ Tech Stack

### Frontend
- ⚡ **Next.js 16** - React framework with App Router
- 📘 **TypeScript** - Type-safe development
- 🎨 **Tailwind CSS** - Utility-first styling
- 🎭 **Framer Motion** - Smooth animations

### Backend & Auth
- 🔐 **Supabase Auth** - Authentication service
- 🗄️ **PostgreSQL** - Database (via Supabase)
- 🔒 **OAuth 2.0** - Google authentication
- 📧 **SMTP** - Email OTP delivery

### Deployment
- ▲ **Vercel** - Hosting & CI/CD
- 🌐 **Custom Domain** - sigbed-acm-muj.vercel.app

---

## 📚 Documentation

Comprehensive guides available:

- 📖 **[SUPABASE-SETUP.md](./SUPABASE-SETUP.md)** - Complete Supabase setup
- 📧 **[SUPABASE-EMAIL-TEMPLATE.md](./SUPABASE-EMAIL-TEMPLATE.md)** - Custom email templates
- 🔐 **[OTP-CONFIG-STATUS.md](./OTP-CONFIG-STATUS.md)** - OTP configuration status
- 🌐 **[GOOGLE-OAUTH-SETUP.md](./GOOGLE-OAUTH-SETUP.md)** - Google OAuth setup
- 🔄 **[OAUTH-REDIRECT-FIX.md](./OAUTH-REDIRECT-FIX.md)** - Redirect troubleshooting
- 📋 **[GOOGLE-OAUTH-QUICK-REFERENCE.md](./GOOGLE-OAUTH-QUICK-REFERENCE.md)** - Quick reference

---

## 🐛 Troubleshooting

### Common Issues

**❌ OTP Email Not Received**
- Check spam folder
- Verify email provider enabled in Supabase
- Check Supabase logs for delivery errors

**❌ Google OAuth Redirect Error**
- Verify callback URL in Google Console
- Check Supabase redirect URLs configuration
- Ensure Site URL matches your domain

**❌ Session Not Persisting**
- Clear browser cookies
- Check middleware configuration
- Verify Supabase credentials

**❌ Build Errors**
- Run `npm install` to update dependencies
- Check for TypeScript errors
- Verify all environment variables are set

---

## 🚀 Deployment

### Vercel Deployment

1. **Connect GitHub Repository**
   ```bash
   vercel --prod
   ```

2. **Add Environment Variables**
   - Go to Vercel Dashboard → Settings → Environment Variables
   - Add all variables from `.env.local`

3. **Update Supabase Configuration**
   - Set Site URL to production domain
   - Add production callback URL

4. **Deploy!**
   ```bash
   git push origin main
   ```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is part of **SIGBED ACM MUJ** - Manipal University Jaipur

---

## 👥 Team

**SIGBED ACM MUJ**  
Special Interest Group on Embedded Systems  
Manipal University Jaipur

---

## 🎉 Acknowledgments

- Next.js team for the amazing framework
- Supabase for authentication infrastructure
- Google for OAuth 2.0 services
- Vercel for seamless deployment

---

<div align="center">

**Made with 💜 by SIGBED ACM MUJ**

⭐ Star this repo if you find it helpful!

[Website](https://sigbed-acm-muj.vercel.app) · [GitHub](https://github.com/Prakharrdev/webpage)

</div>
