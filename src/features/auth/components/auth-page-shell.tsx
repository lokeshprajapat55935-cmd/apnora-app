"use client"

import * as React from "react"
import { useTranslation } from "react-i18next"
import { BadgeCheck, LockKeyhole, MailCheck, ShieldCheck } from "lucide-react"

import { BrandMark } from "@/components/brand/brand-mark"
import { Badge } from "@/components/ui/badge"

type AuthPageShellProps = {
  children: React.ReactNode
  mode: "login" | "signup"
}

function usePageCopy(mode: "login" | "signup") {
  const { t } = useTranslation()
  return {
    login: {
      eyebrow: t("auth.login.eyebrow"),
      title: t("auth.login.heading"),
      description: t("auth.login.description"),
    },
    signup: {
      eyebrow: t("auth.login.newAccount"),
      title: t("auth.login.createAccount"),
      description: t("auth.login.setRole"),
    },
  }[mode]
}

function useTrustItems() {
  const { t } = useTranslation()
  return [
    {
      icon: MailCheck,
      label: t("auth.login.trustEmailOtp"),
    },
    {
      icon: BadgeCheck,
      label: t("auth.login.trustGoogle"),
    },
    {
      icon: LockKeyhole,
      label: t("auth.login.trustRoleGates"),
    },
  ]
}

export function AuthPageShell({ children, mode }: AuthPageShellProps) {
  const copy = usePageCopy(mode)
  const trustItems = useTrustItems()
  const { t } = useTranslation()

  return (
    <main className="surface-grid min-h-svh">
      <div className="container-shell grid min-h-svh gap-8 py-6 lg:grid-cols-[0.9fr_1fr] lg:items-center lg:py-10">
        <section className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-lg border bg-background/80 p-5 shadow-sm shadow-foreground/5 backdrop-blur sm:p-6 lg:min-h-[640px]">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--primary),var(--accent),var(--chart-2))]"
          />
          <div className="flex items-center justify-between gap-4">
            <BrandMark />
            <Badge variant="secondary" className="gap-1.5">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              {t("auth.login.secureAuth")}
            </Badge>
          </div>

          <div className="max-w-xl py-10">
            <p className="text-sm font-medium text-primary">{copy.eyebrow}</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-normal text-balance sm:text-5xl">
              {copy.title}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground">
              {copy.description}
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-3">
            {trustItems.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.label}
                  className="flex items-center gap-2 rounded-md border bg-card/70 px-3 py-2"
                >
                  <Icon className="size-4 text-primary" aria-hidden="true" />
                  <div className="text-sm font-medium">{item.label}</div>
                </div>
              )
            })}
          </div>
        </section>

        <section className="mx-auto w-full max-w-md">{children}</section>
      </div>
    </main>
  )
}
