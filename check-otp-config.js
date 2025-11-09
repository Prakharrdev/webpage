#!/usr/bin/env node

/**
 * OTP Configuration Checker
 * Verifies that Supabase OTP authentication is properly configured
 */

const https = require('https');

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ugudennfdfyoagudauyk.supabase.co';
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log('🔍 Checking OTP Configuration...\n');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

// Check 1: Environment Variables
console.log('📋 1. Environment Variables');
if (!SUPABASE_URL) {
  console.log('   ❌ NEXT_PUBLIC_SUPABASE_URL is not set');
} else {
  console.log('   ✅ NEXT_PUBLIC_SUPABASE_URL:', SUPABASE_URL);
}

if (!SUPABASE_ANON_KEY) {
  console.log('   ❌ NEXT_PUBLIC_SUPABASE_ANON_KEY is not set');
} else {
  console.log('   ✅ NEXT_PUBLIC_SUPABASE_ANON_KEY: ' + SUPABASE_ANON_KEY.substring(0, 20) + '...');
}
console.log('');

// Check 2: File Structure
console.log('📁 2. Required Files');
const fs = require('fs');
const path = require('path');

const requiredFiles = [
  'lib/supabase/client.ts',
  'lib/supabase/server.ts',
  'lib/supabase/middleware.ts',
  'middleware.ts',
  '.env.local',
  'app/login/page.tsx',
  'app/signup/page.tsx',
];

requiredFiles.forEach(file => {
  const exists = fs.existsSync(path.join(process.cwd(), file));
  console.log(`   ${exists ? '✅' : '❌'} ${file}`);
});
console.log('');

// Check 3: OTP Implementation in Login Page
console.log('🔐 3. OTP Implementation');
const loginPage = fs.readFileSync(path.join(process.cwd(), 'app/login/page.tsx'), 'utf8');
const signupPage = fs.readFileSync(path.join(process.cwd(), 'app/signup/page.tsx'), 'utf8');

const checks = [
  { name: 'signInWithOtp in login', code: loginPage.includes('signInWithOtp'), page: 'login' },
  { name: 'verifyOtp in login', code: loginPage.includes('verifyOtp'), page: 'login' },
  { name: 'OTP resend logic in login', code: loginPage.includes('handleResendOtp'), page: 'login' },
  { name: 'OTP timer in login', code: loginPage.includes('otpExpiryTime'), page: 'login' },
  { name: 'signInWithOtp in signup', code: signupPage.includes('signInWithOtp'), page: 'signup' },
  { name: 'verifyOtp in signup', code: signupPage.includes('verifyOtp'), page: 'signup' },
  { name: 'OTP states in signup', code: signupPage.includes('otpSent'), page: 'signup' },
];

checks.forEach(check => {
  console.log(`   ${check.code ? '✅' : '❌'} ${check.name}`);
});
console.log('');

// Check 4: Package Dependencies
console.log('📦 4. Package Dependencies');
const packageJson = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'package.json'), 'utf8'));
const deps = { ...packageJson.dependencies, ...packageJson.devDependencies };

const requiredPackages = [
  '@supabase/supabase-js',
  '@supabase/ssr',
];

requiredPackages.forEach(pkg => {
  const installed = deps[pkg];
  console.log(`   ${installed ? '✅' : '❌'} ${pkg}${installed ? ` (${installed})` : ''}`);
});
console.log('');

// Check 5: Supabase Health Check
console.log('🌐 5. Supabase Connection');
if (SUPABASE_URL && SUPABASE_ANON_KEY) {
  const url = new URL('/auth/v1/health', SUPABASE_URL);
  
  https.get(url.toString(), (res) => {
    if (res.statusCode === 200) {
      console.log('   ✅ Supabase is reachable');
    } else {
      console.log(`   ⚠️  Supabase responded with status: ${res.statusCode}`);
    }
    printSummary();
  }).on('error', (err) => {
    console.log('   ❌ Cannot reach Supabase:', err.message);
    printSummary();
  });
} else {
  console.log('   ⚠️  Skipping connection check (missing credentials)');
  printSummary();
}

function printSummary() {
  console.log('');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  console.log('📝 Summary & Next Steps:\n');
  console.log('1. ✅ Ensure all environment variables are set');
  console.log('2. ✅ Verify Supabase dashboard settings:');
  console.log('   • Authentication > Providers > Email (enabled)');
  console.log('   • Authentication > Email Templates > Magic Link');
  console.log('   • Authentication > Settings > OTP expiry (3600s)');
  console.log('3. ✅ Test OTP flow:');
  console.log('   • Visit http://localhost:3000/login');
  console.log('   • Switch to "OTP" tab');
  console.log('   • Enter your email and send OTP');
  console.log('   • Check your email for the code');
  console.log('   • Enter the 6-digit code to verify');
  console.log('');
  console.log('📚 Documentation:');
  console.log('   • SUPABASE-SETUP.md');
  console.log('   • SUPABASE-EMAIL-TEMPLATE.md');
  console.log('   • UI-IMPROVEMENTS.md');
  console.log('');
  console.log('🔗 Supabase Dashboard:');
  console.log('   https://supabase.com/dashboard/project/ugudennfdfyoagudauyk');
  console.log('');
}
