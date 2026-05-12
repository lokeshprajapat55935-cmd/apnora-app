/**
 * Apnora Authentication System - Complete Setup & Testing Guide
 *
 * This guide covers:
 * 1. Environment setup
 * 2. Supabase configuration
 * 3. Email OTP configuration
 * 4. Google OAuth configuration
 * 5. Testing procedures
 * 6. Common issues and fixes
 * 7. Production deployment
 */

// ============================================================================
// 1. ENVIRONMENT SETUP
// ============================================================================

// Copy .env.example to .env.local and fill in your values:
// NEXT_PUBLIC_APP_URL="http://localhost:3000"           (dev)
// NEXT_PUBLIC_APP_URL="https://yourdomain.com"          (production)
// NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
// NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="your-anon-key"

// ============================================================================
// 2. SUPABASE PROJECT CREATION
// ============================================================================

// Step 1: Create a new Supabase project
//   - Go to https://app.supabase.com
//   - Click "New Project"
//   - Choose a name, password, region
//   - Wait for provisioning (~2 minutes)

// Step 2: Get your API credentials
//   - Go to Settings → API
//   - Copy "Project URL" (e.g., https://ckpzdlqdpsfqxwbsgojv.supabase.co)
//   - Copy "anon/public" key (the long JWT token)
//   - Note: Do NOT include /rest/v1/ or other path suffixes

// ============================================================================
// 3. EMAIL OTP AUTHENTICATION SETUP
// ============================================================================

// Step 1: Enable Email Auth Provider
//   1. Go to Authentication → Providers
//   2. Click "Email"
//   3. Enable "Email/Password" ✓
//   4. Enable "Email OTP (passwordless)" ✓
//   5. Set "Email redirect URL":
//      - Development: http://localhost:3000/auth/callback
//      - Production: https://yourdomain.com/auth/callback
//      ⚠️ IMPORTANT: URL MUST match exactly (including protocol and port)
//   6. Click "Save"

// Step 2: Configure SMTP (Email Sending)
// Option A: Use Supabase's built-in email service (for testing)
//   - Supabase provides limited free emails (~100/month)
//   - Emails come from Supabase, not your domain
//   - For development/testing only

// Option B: Use custom SMTP (recommended for production)
//   1. Go to Authentication → Email Templates
//   2. Click "SMTP Settings"
//   3. Enter SMTP credentials (from SendGrid, AWS SES, Mailgun, etc.)
//   4. Enter "Sender email" and "Sender name"
//   5. Test the configuration

// Step 3: Email Template (Optional)
//   - Go to Authentication → Email Templates
//   - Click "Confirm signup email" or "Magic Link email"
//   - Edit to customize the email design
//   - The template should include {{ .ConfirmationURL }} or {{ .Token }}

// ============================================================================
// 4. GOOGLE OAUTH SETUP
// ============================================================================

// Step 1: Create Google OAuth 2.0 credentials
//   1. Go to Google Cloud Console (https://console.cloud.google.com)
//   2. Create a new project (or select existing)
//   3. Enable "Google+ API"
//   4. Create OAuth 2.0 consent screen:
//      - User type: External
//      - App name: "Apnora"
//      - User support email: your email
//      - Add scopes: email, profile
//      - Add test users (your email)
//   5. Create OAuth 2.0 credentials:
//      - Application type: "Web application"
//      - Name: "Apnora"
//      - Authorized redirect URIs:
//        * http://localhost:3000/auth/callback (development)
//        * https://yourdomain.com/auth/callback (production)
//      - Copy "Client ID" and "Client Secret"

// Step 2: Configure Supabase Google Provider
//   1. Go to Supabase → Authentication → Providers
//   2. Click "Google"
//   3. Enable "Enable Google provider" ✓
//   4. Paste "Client ID"
//   5. Paste "Client Secret"
//   6. In "Redirect URL (for production)" section, add:
//      - http://localhost:3000/auth/callback (dev)
//      - https://yourdomain.com/auth/callback (prod)
//   7. Click "Save"

// ============================================================================
// 5. AUTHENTICATION FLOW OVERVIEW
// ============================================================================

// Email OTP Flow:
// 1. User enters email and selects role (customer/worker)
// 2. App calls supabase.auth.signInWithOtp({ email, options: { ... } })
// 3. Supabase sends email with verification code
// 4. User enters 6-digit code
// 5. App calls supabase.auth.verifyOtp({ email, token, type: "email" })
// 6. On success, Supabase redirects to /auth/callback
// 7. Callback handler:
//    - Verifies the code
//    - Sets user role from signup selection
//    - Creates session
//    - Redirects to dashboard

// Google OAuth Flow:
// 1. User clicks "Continue with Google"
// 2. App calls supabase.auth.signInWithOAuth({ provider: "google", ... })
// 3. Browser redirects to Google login
// 4. User authenticates with Google
// 5. Google redirects back to /auth/callback with authorization code
// 6. Supabase exchanges code for session
// 7. Callback handler:
//    - Receives authenticated session
//    - Sets user role from signup selection (stored in sessionStorage)
//    - Redirects to dashboard

// ============================================================================
// 6. MIDDLEWARE & SESSION MANAGEMENT
// ============================================================================

// The middleware.ts file is critical:
// - Runs on every request (edge middleware)
// - Refreshes auth session
// - Updates auth cookies
// - Protects routes based on user role
// - Redirects unauthenticated users to login

// Protected routes are defined in src/lib/supabase/proxy.ts:
// const protectedRoutes: ProtectedRoute[] = [
//   { prefix: "/dashboard", roles: ["customer", "worker", "admin"] }
// ]

// Session persistence:
// - Supabase sets auth cookies automatically
// - Cookies contain encrypted JWT token + refresh token
// - Middleware validates cookies on every request
// - Automatic token refresh if expired

// ============================================================================
// 7. TESTING THE AUTHENTICATION SYSTEM
// ============================================================================

// TEST 1: Email OTP - Signup as Customer
// 1. Start dev server: npm run dev
// 2. Go to http://localhost:3000/signup
// 3. Click "Customer" role
// 4. Enter test email: testcustomer@example.com
// 5. Click "Send email code"
// 6. Wait for email in Supabase console or email service
// 7. Copy the 6-digit code from email
// 8. Paste code in verification field
// 9. Should redirect to dashboard with role=customer
// ✓ Success: Can access /dashboard

// TEST 2: Email OTP - Signup as Worker
// 1. Go to http://localhost:3000/signup
// 2. Click "Worker" role
// 3. Enter test email: testworker@example.com
// 4. Verify code (same process)
// 9. Should redirect to dashboard with role=worker
// ✓ Success: Can access /dashboard

// TEST 3: Email OTP - Login
// 1. Go to http://localhost:3000/login
// 2. Enter email: testcustomer@example.com
// 3. Click "Send email code"
// 4. Verify code
// ✓ Success: Logs in with existing account

// TEST 4: Google OAuth - Signup
// 1. Go to http://localhost:3000/signup
// 2. Select "Customer" role
// 3. Click "Continue with Google"
// 4. Sign in with your test Google account
// 5. Authorize Apnora
// ✓ Success: Creates account and redirects to dashboard

// TEST 5: Session Persistence
// 1. Complete login via email OTP or Google
// 2. Refresh page → Should stay logged in
// 3. Close browser and reopen → Session should persist
// 4. Check cookies: Should have sb-* cookies with auth tokens
// ✓ Success: Session persists across page refreshes and browser reopens

// TEST 6: Protected Routes
// 1. Clear browser cookies (DevTools → Application → Cookies)
// 2. Try to access http://localhost:3000/dashboard
// 3. Should redirect to login page
// ✓ Success: Protected routes require authentication

// TEST 7: Logout
// 1. Go to dashboard (logged in)
// 2. Click logout button
// 3. Should redirect to login
// 4. Try to access /dashboard → Redirects to login
// ✓ Success: Logout clears session and cookies

// TEST 8: Role-based Access
// 1. Create two test accounts: one customer, one worker
// 2. Verify each can only access their role's features
// 3. Try to manually access /admin routes
// 4. Should redirect to unauthorized page
// ✓ Success: Role-based access control works

// ============================================================================
// 8. COMMON ISSUES & SOLUTIONS
// ============================================================================

// ISSUE: "Email code not being sent"
// SOLUTION:
//   1. Check SMTP configuration in Supabase → Authentication → Email Templates
//   2. Verify "Email redirect URL" matches your app URL exactly
//   3. Check spam folder for Supabase system emails
//   4. Test with SendGrid or similar service for reliability
//   5. Enable email provider in Supabase console

// ISSUE: "Verification code rejected"
// SOLUTION:
//   1. Verify redirect URL hasn't changed between signup and verification
//   2. Ensure code is entered within 15 minutes (default expiry)
//   3. Don't modify email between signup and verification
//   4. Clear browser cookies and try again

// ISSUE: "Google login redirects to login page"
// SOLUTION:
//   1. Verify Google OAuth credentials are correct in Supabase
//   2. Check redirect URIs in Google Cloud Console match exactly
//   3. Ensure test user is added to OAuth consent screen
//   4. Check browser console for CORS errors
//   5. Verify NEXT_PUBLIC_SUPABASE_URL is correct

// ISSUE: "Session not persisting after login"
// SOLUTION:
//   1. Check middleware.ts exists and is properly configured
//   2. Verify cookies are being set (DevTools → Application → Cookies)
//   3. Check for "SameSite=None" on local development (should be "Lax")
//   4. Clear all sb-* cookies and try login again
//   5. Check console for auth errors

// ISSUE: "Middleware not running / Protected routes not protected"
// SOLUTION:
//   1. Ensure middleware.ts exists in project root (not src/)
//   2. Middleware must export: export async function middleware()
//   3. Must export config with matcher pattern
//   4. Restart dev server after creating middleware.ts
//   5. Check .next folder is deleted and rebuilt

// ISSUE: "Role not being set after signup"
// SOLUTION:
//   1. Verify role is sent correctly in signup flow
//   2. Check /auth/callback receives ?role=customer or ?role=worker
//   3. Verify updateUser is being called with user_type or role field
//   4. Check Supabase user metadata in console
//   5. Verify role resolution logic in src/features/auth/types.ts

// ============================================================================
// 9. DEBUGGING TIPS
// ============================================================================

// Enable logging:
// 1. Add console.log to middleware.ts to see auth state
// 2. Check browser DevTools → Network tab for /auth/callback requests
// 3. Check browser DevTools → Application → Cookies for auth cookies
// 4. Check Supabase dashboard → Logs for auth events
// 5. Check email service (SendGrid/AWS SES) for bounce/delivery issues

// Browser DevTools inspection:
// - Network tab: Check /auth/callback receives code or token_hash
// - Application tab: Check for sb-PROJECT-auth-token and sb-PROJECT-refresh-token
// - Console: Check for Supabase client errors or CORS issues
// - Performance: Check if middleware is adding significant latency

// Supabase dashboard debugging:
// - Authentication → Users: Check user is created with correct metadata
// - Logs: Filter by auth events to see login/signup events
// - Database: Check auth.users table (if you have access)
// - Emails: Check email bounce rates

// ============================================================================
// 10. PRODUCTION DEPLOYMENT
// ============================================================================

// Before deploying to production:

// 1. Update NEXT_PUBLIC_APP_URL
//    Change from: http://localhost:3000
//    To: https://yourdomain.com

// 2. Update Supabase Auth Providers
//    - Email redirect URL: https://yourdomain.com/auth/callback
//    - Google redirect URI: https://yourdomain.com/auth/callback
//    - Update Google Cloud Console redirect URI

// 3. Configure SMTP for email
//    - Use production email service (SendGrid, AWS SES, Mailgun)
//    - Set "From" email to your domain (not Supabase)
//    - Test email sending before going live

// 4. Set environment variables in production
//    - NEXT_PUBLIC_SUPABASE_URL
//    - NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

// 5. Test all auth flows in production
//    - Test email OTP
//    - Test Google OAuth
//    - Test session persistence
//    - Test role-based access

// 6. Monitor in production
//    - Check Supabase logs for auth errors
//    - Monitor email delivery rates
//    - Check for CORS or redirect issues
//    - Monitor user feedback for auth problems

// ============================================================================
// 11. SECURITY BEST PRACTICES
// ============================================================================

// ✓ Use HTTPS in production (enforced by default on modern hosts)
// ✓ Keep Supabase credentials secure (never commit to git)
// ✓ Use environment variables for all secrets
// ✓ Enable RLS (Row Level Security) on database tables
// ✓ Regularly rotate refresh tokens (Supabase does this automatically)
// ✓ Use secure cookies (HttpOnly, Secure, SameSite=Lax)
// ✓ Validate user input before sending to Supabase
// ✓ Never expose service role key to client (only use anon key)
// ✓ Implement rate limiting for auth endpoints
// ✓ Log and monitor auth failures

// ============================================================================
// SUPPORT & RESOURCES
// ============================================================================

// Official Documentation:
// - Supabase Auth: https://supabase.com/docs/guides/auth
// - Supabase Email OTP: https://supabase.com/docs/guides/auth/auth-email-otp
// - Supabase Google OAuth: https://supabase.com/docs/guides/auth/social-login/auth-google
// - Next.js Auth: https://nextjs.org/docs/app/building-your-application/authentication

// If you encounter issues:
// 1. Check Supabase status page: https://status.supabase.com
// 2. Search Supabase Discord: https://discord.supabase.com
// 3. Check GitHub issues: https://github.com/supabase/supabase
// 4. Verify all environment variables are set correctly
// 5. Clear browser cache and cookies
// 6. Restart dev server and clear .next folder

export const authGuideDeploymentComplete = true
