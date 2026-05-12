import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

import {
  getRoleFromClaims,
  hasRoleAccess,
  type AuthClaims,
  type UserRole,
} from "@/features/auth/types"
import { createLoginUrl, normalizeNextPath } from "@/features/auth/utils"
import { routes } from "@/lib/routes"
import { getSupabaseConfig, isSupabaseConfigured } from "@/lib/supabase/config"

type ProtectedRoute = {
  prefix: string
  roles: UserRole[]
}

const protectedRoutes: ProtectedRoute[] = [
  {
    prefix: routes.dashboard,
    roles: ["customer", "worker", "admin"],
  },
]

function getProtectedRoute(pathname: string) {
  return protectedRoutes.find(
    (route) =>
      pathname === route.prefix || pathname.startsWith(`${route.prefix}/`)
  )
}

function redirectToLogin(request: NextRequest) {
  const nextPath = `${request.nextUrl.pathname}${request.nextUrl.search}`

  return NextResponse.redirect(
    createLoginUrl(request.nextUrl.origin, normalizeNextPath(nextPath))
  )
}

function redirectToUnauthorized(request: NextRequest) {
  return NextResponse.redirect(new URL(routes.unauthorized, request.url))
}

function redirectAuthenticatedUser(request: NextRequest) {
  const nextPath = normalizeNextPath(request.nextUrl.searchParams.get("next"))

  return NextResponse.redirect(new URL(nextPath, request.url))
}

function applyAuthResponseCookies(
  targetResponse: NextResponse,
  authResponse: NextResponse
) {
  authResponse.cookies.getAll().forEach((cookie) => {
    targetResponse.cookies.set(cookie)
  })

  authResponse.headers.forEach((value, key) => {
    const normalizedKey = key.toLowerCase()

    if (
      normalizedKey !== "set-cookie" &&
      normalizedKey !== "x-middleware-next"
    ) {
      targetResponse.headers.set(key, value)
    }
  })

  return targetResponse
}

export async function updateAuthSession(request: NextRequest) {
  let response = NextResponse.next({
    request,
  })

  const pathname = request.nextUrl.pathname
  const protectedRoute = getProtectedRoute(pathname)
  const isAuthPage = pathname === routes.login || pathname === routes.signup

  if (!isSupabaseConfigured()) {
    if (protectedRoute) {
      return redirectToLogin(request)
    }

    return response
  }

  const { publishableKey, url } = getSupabaseConfig()
  const supabase = createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value)
        })

        response = NextResponse.next({
          request,
        })

        // Set all auth cookies in the response with proper security options
        cookiesToSet.forEach(({ name, options, value }) => {
          response.cookies.set(name, value, {
            ...options,
            // Ensure SameSite is set for CSRF protection
            sameSite: options.sameSite ?? "lax",
            // Ensure secure flag is set in production
            secure: options.secure ?? !pathname.includes("localhost"),
            httpOnly: options.httpOnly ?? true,
          })
        })

        Object.entries(headers).forEach(([key, value]) => {
          response.headers.set(key, value)
        })
      },
    },
  })

  // Refresh auth session and get current user
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  const claims = (error ? null : user) as AuthClaims | null

  // Redirect unauthenticated users away from protected routes
  if (!claims && protectedRoute) {
    return applyAuthResponseCookies(redirectToLogin(request), response)
  }

  // Redirect authenticated users away from auth pages
  if (claims && isAuthPage) {
    return applyAuthResponseCookies(
      redirectAuthenticatedUser(request),
      response
    )
  }

  // Validate role access for protected routes
  if (claims && protectedRoute) {
    const role = getRoleFromClaims(claims)

    if (!hasRoleAccess(role, protectedRoute.roles)) {
      return applyAuthResponseCookies(redirectToUnauthorized(request), response)
    }
  }

  return response
}
