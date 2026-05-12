"use client"

import * as React from "react"
import type { Route } from "next"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

import { useAuth } from "@/features/auth/auth-context"
import { hasRoleAccess, type UserRole } from "@/features/auth/types"
import { normalizeNextPath } from "@/features/auth/utils"
import { routes } from "@/lib/routes"

type RequireAuthOptions = {
  roles?: readonly UserRole[]
}

export function useAuthSession() {
  return useAuth()
}

export function useAuthRole() {
  return useAuth().role
}

export function useRequireAuth(options: RequireAuthOptions = {}) {
  const auth = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const search = searchParams.toString()
  const isAuthorized =
    auth.isAuthenticated &&
    auth.role !== null &&
    hasRoleAccess(auth.role, options.roles)

  React.useEffect(() => {
    if (auth.isLoading) {
      return
    }

    if (!auth.isAuthenticated) {
      const nextPath = normalizeNextPath(
        `${pathname}${search ? `?${search}` : ""}`
      )
      router.replace(
        `${routes.login}?next=${encodeURIComponent(nextPath)}` as Route
      )
      return
    }

    if (!isAuthorized) {
      router.replace(routes.unauthorized)
    }
  }, [
    auth.isAuthenticated,
    auth.isLoading,
    isAuthorized,
    pathname,
    router,
    search,
  ])

  return {
    ...auth,
    isAuthorized,
  }
}
