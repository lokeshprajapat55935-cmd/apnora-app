import { env } from "@/env"

export const missingSupabaseConfigMessage =
  "Supabase Auth is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to your environment."

export type SupabaseRuntimeConfig = {
  publishableKey: string
  url: string
}

function normalizeSupabaseProjectUrl(value: string) {
  const url = new URL(value)
  const pathname = url.pathname.replace(/\/+$/, "")

  if (/^\/(?:auth|functions|rest|storage)\/v\d+$/i.test(pathname)) {
    url.pathname = ""
  } else {
    url.pathname = pathname
  }

  url.hash = ""
  url.search = ""

  return url.toString().replace(/\/$/, "")
}

export function isSupabaseConfigured() {
  return Boolean(
    env.NEXT_PUBLIC_SUPABASE_URL && env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  )
}

export function getSupabaseConfig(): SupabaseRuntimeConfig {
  if (
    !env.NEXT_PUBLIC_SUPABASE_URL ||
    !env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  ) {
    throw new Error(missingSupabaseConfigMessage)
  }

  return {
    publishableKey: env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    url: normalizeSupabaseProjectUrl(env.NEXT_PUBLIC_SUPABASE_URL),
  }
}
