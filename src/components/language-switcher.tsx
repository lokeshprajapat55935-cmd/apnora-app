"use client"

import * as React from "react"
import { useTranslation } from "react-i18next"
import { Globe } from "lucide-react"

import { cn } from "@/lib/utils"

const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi" },
  { code: "hinglish", label: "Hinglish" },
]

export function LanguageSwitcher({ className }: { className?: string }) {
  const { i18n } = useTranslation()
  const currentLang = i18n.language

  const changeLanguage = (code: string) => {
    i18n.changeLanguage(code)
    localStorage.setItem("apnora-lang", code)
  }

  return (
    <div className={cn("relative", className)}>
      <div className="flex items-center gap-1 rounded-lg border bg-card p-1">
        <Globe className="ml-2 size-4 text-muted-foreground" aria-hidden="true" />
        <select
          value={currentLang}
          onChange={(e) => changeLanguage(e.target.value)}
          className="h-9 cursor-pointer appearance-none bg-transparent px-2 pr-6 text-sm font-medium outline-none"
          aria-label="Select language"
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
