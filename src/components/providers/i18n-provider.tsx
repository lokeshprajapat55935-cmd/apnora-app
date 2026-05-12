"use client"

import * as React from "react"

import "@/lib/i18n"

export function I18nProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
