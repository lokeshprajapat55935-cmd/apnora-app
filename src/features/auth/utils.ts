import { routes } from "@/lib/routes"

import { isPublicSignupRole, type PublicSignupRole } from "./types"

const reservedNextPrefixes = [routes.authCallback, routes.signOut] as const

export function normalizeNextPath(
  value: string | null | undefined,
  fallback = routes.dashboard
) {
  if (!value) {
    return fallback
  }

  const candidate = value.trim()

  if (!candidate || !candidate.startsWith("/") || candidate.startsWith("//")) {
    return fallback
  }

  try {
    const url = new URL(candidate, "https://apnora.local")

    if (url.origin !== "https://apnora.local") {
      return fallback
    }

    const normalizedPath = `${url.pathname}${url.search}${url.hash}`

    if (
      reservedNextPrefixes.some(
        (prefix) =>
          normalizedPath === prefix || normalizedPath.startsWith(`${prefix}/`)
      )
    ) {
      return fallback
    }

    return normalizedPath
  } catch {
    return fallback
  }
}

export function createAuthCallbackUrl({
  nextPath,
  origin,
  role,
}: {
  nextPath: string
  origin: string
  role?: PublicSignupRole
}) {
  const url = new URL(routes.authCallback, origin)
  url.searchParams.set("next", normalizeNextPath(nextPath))

  if (role) {
    url.searchParams.set("role", role)
  }

  return url.toString()
}

export function createLoginUrl(origin: string, nextPath: string) {
  const url = new URL(routes.login, origin)
  url.searchParams.set("next", normalizeNextPath(nextPath))

  return url
}

export function getRoleFromSearchParam(value: string | null) {
  return isPublicSignupRole(value) ? value : null
}

export function getAuthErrorMessage(code: string | null) {
  switch (code) {
    case "callback":
      return "We could not complete that sign-in. Please request a new code."
    case "config":
      return "Supabase Auth is missing its project URL or publishable key."
    case "otp":
      return "That code was not accepted. Check the email and try again."
    case "role":
      return "Your account does not have access to that workspace."
    default:
      return null
  }
}
