"use client"

import Link from "next/link"
import { useTranslation } from "react-i18next"

import { Button } from "@/components/ui/button"
import { routes } from "@/lib/routes"

export default function NotFound() {
  const { t } = useTranslation()

  return (
    <main className="container-shell flex min-h-[70svh] items-center py-12">
      <div className="max-w-lg space-y-4">
        <p className="text-sm font-medium text-primary">{t("errors.notFound")}</p>
        <h1 className="text-3xl font-semibold tracking-normal">
          {t("errors.pageOutsideMarket")}
        </h1>
        <p className="text-muted-foreground">
          {t("errors.routePrivate")}
        </p>
        <Button asChild>
          <Link href={routes.home}>{t("errors.backToApnora")}</Link>
        </Button>
      </div>
    </main>
  )
}
