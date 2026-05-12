import { NextResponse, type NextRequest } from "next/server"

import { routes } from "@/lib/routes"
import { isSupabaseConfigured } from "@/lib/supabase/config"
import { createServerSupabaseClient } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient()
    await supabase.auth.signOut()
  }

  const url = new URL(routes.login, request.url)
  url.searchParams.set("signedOut", "1")

  return NextResponse.redirect(url, {
    status: 303,
  })
}
