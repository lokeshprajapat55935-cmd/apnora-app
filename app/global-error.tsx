"use client"

import "./globals.css"

import * as React from "react"
import { useTranslation } from "react-i18next"

import { Button } from "@/components/ui/button"

export default function GlobalError({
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
    <html lang="en">
      <body className="min-h-svh bg-background text-foreground">
        <main className="container-shell flex min-h-svh items-center py-12">
          <div className="max-w-lg space-y-4">
            <p className="text-sm font-medium text-destructive">
              {t("errors.globalError")}
            </p>
            <h1 className="text-3xl font-semibold tracking-normal">
              {t("errors.unrecoverable")}
            </h1>
            <p className="text-muted-foreground">
              {t("errors.refreshShell")}
            </p>
            <Button onClick={reset}>{t("errors.reloadApp")}</Button>
          </div>
        </main>
      </body>
    </html>
  )
}
