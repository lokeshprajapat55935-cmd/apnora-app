"use client"

import * as React from "react"
import { useTranslation } from "react-i18next"

import { Button } from "@/components/ui/button"

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const { t } = useTranslation()

  React.useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="container-shell flex min-h-[70svh] items-center py-12">
      <div className="max-w-lg space-y-4">
        <p className="text-sm font-medium text-destructive">{t("errors.routeError")}</p>
        <h1 className="text-3xl font-semibold tracking-normal">
          {t("errors.somethingBroke")}
        </h1>
        <p className="text-muted-foreground">
          {t("errors.tryAgain")}
        </p>
        <Button onClick={reset}>{t("errors.tryAgainButton")}</Button>
      </div>
    </main>
  )
}
