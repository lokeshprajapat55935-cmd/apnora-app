# Apnora App

Production-oriented Next.js App Router architecture for a local worker marketplace.

## Stack

- Next.js App Router with TypeScript
- Tailwind CSS v4 and Shadcn UI primitives
- `next-themes` global theme provider
- Radix Toast provider
- Zod-backed environment validation
- SEO defaults, manifest, robots, sitemap, loading states, and error boundaries

## Architecture

```txt
app/                         Route groups, layouts, metadata, loading/error files
  (marketing)/               Public acquisition and marketplace surfaces
  (auth)/                    Login and signup flows
  (platform)/                Authenticated operator/workspace shell
  auth/                      Supabase callback and signout route handlers
  api/health/                Runtime health endpoint
src/
  components/                Shared UI, providers, brand, and layout systems
  config/                    Product and navigation configuration
  features/auth/             Auth context, role helpers, and auth UI
  features/marketplace/      Marketplace domain modules and data
  hooks/                     Reusable client hooks
  lib/                       Shared utilities, routes, SEO, formatting, Supabase clients
```

## Commands

```bash
npm run dev
npm run check
npm run build
```

## Environment

Copy `.env.example` to `.env.local` for local development.

```bash
NEXT_PUBLIC_APP_NAME="Apnora"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="sb_publishable_your_key"
```

## Supabase Auth

- Enable Email and Google providers in Supabase Auth.
- Add `http://localhost:3000/auth/callback` and the production callback URL to Auth redirect URLs.
- For email OTP codes, update the Supabase Magic Link template to include `{{ .Token }}`.
- Public signup can assign `customer` or `worker` in user metadata.
- Assign `admin` from trusted server-side Supabase app metadata, not public signup.
