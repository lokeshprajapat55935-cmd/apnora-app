import { Suspense } from "react"
import type { Route } from "next"
import { redirect } from "next/navigation"

import { AuthForm } from "@/features/auth/components/auth-form"
import { AuthFormSkeleton } from "@/features/auth/components/auth-form-skeleton"
import { AuthPageShell } from "@/features/auth/components/auth-page-shell"
import { getServerAuthState } from "@/features/auth/server"
import { normalizeNextPath } from "@/features/auth/utils"
import { routes } from "@/lib/routes"
import { createMetadata } from "@/lib/seo"

export const dynamic = "force-dynamic"

export const metadata = createMetadata({
  title: "Create account",
  description: "Create customer or worker access for the Apnora marketplace.",
  path: routes.signup,
  noIndex: true,
})

type AuthPageProps = {
  searchParams: Promise<{
    next?: string | string[]
  }>
}

function getSingleParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value
}

export default async function SignupPage({ searchParams }: AuthPageProps) {
  const auth = await getServerAuthState()

  if (auth) {
    const params = await searchParams

    redirect(normalizeNextPath(getSingleParam(params.next)) as Route)
  }

  return (
    <AuthPageShell mode="signup">
      <Suspense fallback={<AuthFormSkeleton />}>
        <AuthForm mode="signup" />
      </Suspense>
    </AuthPageShell>
  )
}
