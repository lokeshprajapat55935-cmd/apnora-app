"use client"

import Link from "next/link"
import { ArrowRight, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useAuth } from "@/features/auth/auth-context"
import { routes } from "@/lib/routes"

export function AuthHeaderActions() {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        <span className="hidden sm:inline">Checking session</span>
      </div>
    )
  }

  if (isAuthenticated) {
    return (
      <Button size="sm" asChild>
        <Link href={routes.dashboard}>
          Dashboard
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </Button>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="ghost"
        size="sm"
        className="hidden sm:inline-flex"
        asChild
      >
        <Link href={routes.login}>Sign in</Link>
      </Button>
      <Button size="sm" asChild>
        <Link href={routes.signup}>
          Join Apnora
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </Button>
    </div>
  )
}
