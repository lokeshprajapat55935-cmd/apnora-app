import Link from "next/link"
import { ChevronRight, LogOut, ShieldCheck } from "lucide-react"

import { BrandMark } from "@/components/brand/brand-mark"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { siteConfig } from "@/config/site"
import type { ServerAuthState } from "@/features/auth/server"
import { roleLabels } from "@/features/auth/types"
import { routes } from "@/lib/routes"
import { cn } from "@/lib/utils"

export function AppShell({
  auth,
  children,
}: {
  auth: ServerAuthState
  children: React.ReactNode
}) {
  const platformNav = [
    ...siteConfig.nav.platform,
    ...(auth.role === "admin" ? [{ label: "Admin", href: routes.admin }] : []),
  ]

  return (
    <div className="min-h-svh bg-muted/30">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r bg-sidebar lg:block">
        <div className="flex h-16 items-center border-b px-5">
          <BrandMark />
        </div>
        <div className="border-b p-4">
          <Badge variant="secondary" className="mb-3 gap-1.5">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            {roleLabels[auth.role]}
          </Badge>
          <div className="truncate text-sm font-medium text-sidebar-foreground">
            {auth.email}
          </div>
          <div className="mt-1 text-xs text-sidebar-foreground/60">
            {auth.provider} session
          </div>
        </div>
        <nav aria-label="Platform" className="space-y-1 p-3">
          {platformNav.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground/72 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                index === 0 &&
                  "bg-sidebar-accent text-sidebar-accent-foreground"
              )}
            >
              {item.label}
              {index === 0 ? (
                <ChevronRight className="size-4" aria-hidden="true" />
              ) : null}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <div className="lg:hidden">
                <BrandMark compact />
              </div>
              <div className="hidden min-w-0 items-center gap-2 rounded-lg border bg-background px-3 py-2 text-sm md:flex">
                <ShieldCheck
                  className="size-4 text-primary"
                  aria-hidden="true"
                />
                <span className="truncate text-muted-foreground">
                  Signed in as {auth.email}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" asChild>
                <Link href={routes.home}>Public site</Link>
              </Button>
              <form action={routes.signOut} method="post">
                <Button type="submit" variant="outline">
                  <LogOut className="size-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Sign out</span>
                </Button>
              </form>
            </div>
          </div>
        </header>
        <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  )
}
