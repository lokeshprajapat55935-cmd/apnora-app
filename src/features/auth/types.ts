import type { User } from "@supabase/supabase-js"

export const USER_ROLES = ["customer", "worker", "admin"] as const

export type UserRole = (typeof USER_ROLES)[number]
export type PublicSignupRole = Exclude<UserRole, "admin">

export type AuthClaims = {
  app_metadata?: Record<string, unknown>
  email?: string
  role?: string
  sub?: string
  user_metadata?: Record<string, unknown>
  [key: string]: unknown
}

export type RoleSource = "app_metadata" | "default" | "user_metadata"

export type RoleResolution = {
  role: UserRole
  source: RoleSource
}

export const roleLabels: Record<UserRole, string> = {
  admin: "Admin",
  customer: "Customer",
  worker: "Worker",
}

export const roleDescriptions: Record<UserRole, string> = {
  admin: "Can review marketplace operations and manage protected workspaces.",
  customer: "Can book work, manage requests, and view account security.",
  worker: "Can manage availability, job readiness, and account security.",
}

export const roleCapabilities: Record<UserRole, string[]> = {
  admin: [
    "Open admin-only protected routes",
    "Review role-gated operational surfaces",
    "Manage trusted marketplace controls",
  ],
  customer: [
    "Open customer protected routes",
    "Use a verified booking identity",
    "Keep account details current",
  ],
  worker: [
    "Open worker protected routes",
    "Use a verified worker identity",
    "Keep service readiness current",
  ],
}

export function isUserRole(value: unknown): value is UserRole {
  return typeof value === "string" && USER_ROLES.includes(value as UserRole)
}

export function isPublicSignupRole(value: unknown): value is PublicSignupRole {
  return value === "customer" || value === "worker"
}

function readRole(metadata: Record<string, unknown> | null | undefined) {
  const value = metadata?.role ?? metadata?.user_type ?? metadata?.userType

  return isUserRole(value) ? value : null
}

export function getRoleResolutionFromMetadata({
  appMetadata,
  userMetadata,
}: {
  appMetadata: Record<string, unknown> | null | undefined
  userMetadata: Record<string, unknown> | null | undefined
}): RoleResolution {
  const appRole = readRole(appMetadata)

  if (appRole) {
    return {
      role: appRole,
      source: "app_metadata",
    }
  }

  const userRole = readRole(userMetadata)

  if (userRole && userRole !== "admin") {
    return {
      role: userRole,
      source: "user_metadata",
    }
  }

  return {
    role: "customer",
    source: "default",
  }
}

export function getRoleFromMetadata({
  appMetadata,
  userMetadata,
}: {
  appMetadata: Record<string, unknown> | null | undefined
  userMetadata: Record<string, unknown> | null | undefined
}): UserRole {
  return getRoleResolutionFromMetadata({ appMetadata, userMetadata }).role
}

export function getRoleFromUser(user: User): UserRole {
  return getRoleFromMetadata({
    appMetadata: user.app_metadata,
    userMetadata: user.user_metadata,
  })
}

export function getRoleResolutionFromUser(user: User) {
  return getRoleResolutionFromMetadata({
    appMetadata: user.app_metadata,
    userMetadata: user.user_metadata,
  })
}

export function getRoleFromClaims(claims: AuthClaims): UserRole {
  return getRoleFromMetadata({
    appMetadata: claims.app_metadata,
    userMetadata: claims.user_metadata,
  })
}

export function getRoleResolutionFromClaims(claims: AuthClaims) {
  return getRoleResolutionFromMetadata({
    appMetadata: claims.app_metadata,
    userMetadata: claims.user_metadata,
  })
}

export function hasRoleAccess(
  role: UserRole,
  allowedRoles?: readonly UserRole[]
) {
  return !allowedRoles?.length || allowedRoles.includes(role)
}
