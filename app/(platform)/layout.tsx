import { AppShell } from "@/components/layout/app-shell"
import { getServerAuthState } from "@/features/auth/server"
import { routes } from "@/lib/routes"
import { redirect } from "next/navigation"
import type { Route } from "next"

export const dynamic = "force-dynamic"

export default async function PlatformLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const auth = await getServerAuthState()

  if (!auth) {
    redirect(`${routes.login}?next=${routes.dashboard}` as Route)
  }

  return <AppShell auth={auth}>{children}</AppShell>
}
