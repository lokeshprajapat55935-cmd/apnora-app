"use client"

import { createBrowserClient } from "@supabase/ssr"
import type { SupabaseClient } from "@supabase/supabase-js"

import { getSupabaseConfig } from "@/lib/supabase/config"

let browserClient: SupabaseClient | null = null

export function createBrowserSupabaseClient() {
  if (browserClient) {
    return browserClient
  }

  const { publishableKey, url } = getSupabaseConfig()

  browserClient = createBrowserClient(url, publishableKey)

  return browserClient
}
