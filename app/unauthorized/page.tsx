"use client"

import Link from "next/link"
import { ShieldAlert } from "lucide-react"
import { useTranslation } from "react-i18next"

import { Button } from "@/components/ui/button"
import { routes } from "@/lib/routes"

export default function UnauthorizedPage() {
  const { t } = useTranslation()

  return (
    <main className="container-shell flex min-h-svh items-center justify-center py-10">
      <section className="w-full max-w-md rounded-lg border bg-card p-6 text-center shadow-sm shadow-foreground/5">
        <div className="mx-auto flex size-12 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
          <ShieldAlert className="size-5" aria-hidden="true" />
        </div>
        <h1 className="mt-5 text-2xl font-semibold tracking-normal">
          {t("errors.unauthorized")}
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          {t("errors.roleNotAllowed")}
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <Button asChild>
            <Link href={routes.dashboard}>{t("errors.goToDashboard")}</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href={routes.home}>{t("errors.publicSite")}</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
