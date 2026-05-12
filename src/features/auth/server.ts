import "server-only"

import { cache } from "react"
import type { User } from "@supabase/supabase-js"
import { redirect } from "next/navigation"
import type { Route } from "next"

import { isSupabaseConfigured } from "@/lib/supabase/config"
import { createServerSupabaseClient } from "@/lib/supabase/server"
import { routes } from "@/lib/routes"

import {
  getRoleResolutionFromClaims,
  hasRoleAccess,
  type AuthClaims,
  type RoleSource,
  type UserRole,
} from "./types"

export type ServerAuthState = {
  claims: AuthClaims
  email: string
  provider: string
  role: UserRole
  roleSource: RoleSource
  user: User
}

function getPrimaryProvider(user: User) {
  const provider = user.app_metadata.provider

  if (typeof provider === "string") {
    return provider
  }

  return user.identities?.[0]?.provider ?? "email"
}

export const getServerAuthState = cache(async () => {
  if (!isSupabaseConfigured()) {
    return null
  }

  try {
    const supabase = await createServerSupabaseClient()
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser()

    if (error || !user) {
      return null
    }

    const claims = user as unknown as AuthClaims
    const roleResolution = getRoleResolutionFromClaims(claims)

    return {
      claims,
      email: user.email ?? "No email on file",
      provider: getPrimaryProvider(user),
      role: roleResolution.role,
      roleSource: roleResolution.source,
      user,
    } satisfies ServerAuthState
  } catch {
    return null
  }
})

export async function requireServerAuth(allowedRoles?: UserRole[]) {
  const auth = await getServerAuthState()

  if (!auth) {
    redirect(`${routes.login}?next=${routes.dashboard}` as Route)
  }

  if (!hasRoleAccess(auth.role, allowedRoles)) {
    redirect(routes.unauthorized as Route)
  }

  return auth
}
