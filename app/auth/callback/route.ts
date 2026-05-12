import type { EmailOtpType } from "@supabase/supabase-js"
import { NextResponse, type NextRequest } from "next/server"

import { routes } from "@/lib/routes"
import { isSupabaseConfigured } from "@/lib/supabase/config"
import { createServerSupabaseClient } from "@/lib/supabase/server"
import {
  getRoleFromSearchParam,
  normalizeNextPath,
} from "@/features/auth/utils"

/**
 * Redirect to login with error code
 * Error codes: callback, config, otp, role
 */
function redirectWithError(request: NextRequest, error: string) {
  const url = new URL(routes.login, request.url)
  url.searchParams.set("error", error)
  return NextResponse.redirect(url)
}

/**
 * Handle the OAuth and Email OTP callback from Supabase
 * Supports:
 * - Email OTP verification (code parameter)
 * - Email OTP via token_hash (newer pattern)
 * - OAuth callbacks
 * - Role assignment during signup
 */
export async function GET(request: NextRequest) {
  if (!isSupabaseConfigured()) {
    return redirectWithError(request, "config")
  }

  const requestUrl = request.nextUrl
  const code = requestUrl.searchParams.get("code")
  const tokenHash = requestUrl.searchParams.get("token_hash")
  const type = requestUrl.searchParams.get("type") as EmailOtpType | null
  const nextPath = normalizeNextPath(requestUrl.searchParams.get("next"))
  const requestedRole = getRoleFromSearchParam(
    requestUrl.searchParams.get("role")
  )

  // Validate we have either:
  // 1. Authorization code (OAuth flow or password reset)
  // 2. Token hash + type (Email OTP flow)
  if (!code && (!tokenHash || !type)) {
    return redirectWithError(request, "callback")
  }

  try {
    const supabase = await createServerSupabaseClient()

    // Exchange auth code or verify OTP token
    const result = code
      ? await supabase.auth.exchangeCodeForSession(code)
      : await supabase.auth.verifyOtp({
          token_hash: tokenHash ?? "",
          type: type ?? "email",
        })

    // Check if auth exchange/verification failed
    if (result.error) {
      // Log error for debugging (in production, use proper logging)
      console.error("Auth callback error:", {
        code: result.error.code,
        message: result.error.message,
        status: result.error.status,
      })
      return redirectWithError(request, "callback")
    }

    // If user is authenticated and signup requested a specific role, set it
    if (requestedRole) {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (user) {
        // For new signups, set the role the user selected
        const { error: roleError } = await supabase.auth.updateUser({
          data: {
            // Preserve existing metadata
            ...user.user_metadata,
            // Set the user type/role (compatible with multiple naming conventions)
            user_type: requestedRole,
            role: requestedRole,
          },
        })

        if (roleError) {
          console.error("Role assignment error:", {
            code: roleError.code,
            message: roleError.message,
          })
          return redirectWithError(request, "role")
        }
      }
    }

    // Redirect to the originally requested path or dashboard
    return NextResponse.redirect(new URL(nextPath, request.url))
  } catch (error) {
    // Catch unexpected errors during auth callback
    console.error("Unexpected auth callback error:", error)
    return redirectWithError(request, "callback")
  }
}
