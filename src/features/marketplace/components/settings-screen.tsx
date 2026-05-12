"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  Moon,
  Globe,
  Lock,
  Smartphone,
  Trash2,
  ToggleRight,
  ToggleLeft,
} from "lucide-react"
import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useAuthSession } from "@/hooks/use-auth"
import { routes } from "@/lib/routes"
import { cn } from "@/lib/utils"

export function SettingsScreen() {
  const { t, i18n } = useTranslation()
  const router = useRouter()
  const auth = useAuthSession()
  const { theme, setTheme } = useTheme()
  
  const [settings, setSettings] = React.useState({
    darkMode: theme === "dark",
    emailNotifications: true,
    locationServices: true,
    language: i18n.language || "en",
  })

  const handleToggle = (key: keyof typeof settings) => {
    const newValue = !settings[key]
    setSettings((prev) => ({ ...prev, [key]: newValue }))

    if (key === "darkMode") {
      setTheme(newValue ? "dark" : "light")
    }
  }

  const handleLanguageChange = (lang: string) => {
    setSettings((prev) => ({ ...prev, language: lang }))
    i18n.changeLanguage(lang)
  }

  return (
    <main className="min-h-svh bg-background">
      <div className="mx-auto w-full max-w-md px-4 py-5 md:max-w-3xl md:py-8">
        {/* Header */}
        <header className="mb-6 flex items-center gap-3">
          <Link
            href={routes.profile}
            className="inline-flex items-center justify-center rounded-lg border p-2 transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:outline-none"
          >
            <ArrowLeft className="size-5" aria-hidden="true" />
            <span className="sr-only">Back to profile</span>
          </Link>
          <div>
            <h1 className="text-xl font-semibold">{t("profile.settings")}</h1>
            <p className="text-sm text-muted-foreground">
              Privacy and app controls
            </p>
          </div>
        </header>

        {/* Settings Groups */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          {/* Appearance */}
          <section>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground px-1">
              Appearance
            </h2>
            <Card>
              <CardContent className="p-0">
                <div className="divide-y">
                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
                        <Moon className="size-5 text-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">Dark Mode</p>
                        <p className="text-xs text-muted-foreground">
                          Adjust app theme
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleToggle("darkMode")}
                      className="transition-transform hover:scale-110 active:scale-95"
                    >
                      {settings.darkMode ? (
                        <ToggleRight className="size-6 text-primary" />
                      ) : (
                        <ToggleLeft className="size-6 text-muted-foreground" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
                        <Globe className="size-5 text-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">App Language</p>
                        <p className="text-xs text-muted-foreground">
                          {settings.language === "en" ? "English" : "Hindi"}
                        </p>
                      </div>
                    </div>
                    <select
                      value={settings.language}
                      onChange={(e) => handleLanguageChange(e.target.value)}
                      className="rounded-md border bg-background px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-primary/30"
                    >
                      <option value="en">English</option>
                      <option value="hi">Hindi</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Privacy & Security */}
          <section>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground px-1">
              Privacy & Security
            </h2>
            <Card>
              <CardContent className="p-0">
                <div className="divide-y">
                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
                        <Smartphone className="size-5 text-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">Location Services</p>
                        <p className="text-xs text-muted-foreground">
                          For finding nearby workers
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleToggle("locationServices")}
                      className="transition-transform hover:scale-110 active:scale-95"
                    >
                      {settings.locationServices ? (
                        <ToggleRight className="size-6 text-primary" />
                      ) : (
                        <ToggleLeft className="size-6 text-muted-foreground" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
                        <Lock className="size-5 text-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">Privacy Policy</p>
                      </div>
                    </div>
                    <Link
                      href={routes.profilePrivacyPolicy}
                      className="text-primary hover:underline text-sm"
                    >
                      View
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Account Actions */}
          <section className="pt-4">
            <Button
              variant="outline"
              className="w-full justify-start gap-3 border-destructive/30 text-destructive hover:bg-destructive/5 hover:text-destructive"
              onClick={() => {
                if (confirm("Are you sure you want to delete your account? This action is permanent.")) {
                  // Handle delete
                }
              }}
            >
              <Trash2 className="size-4" />
              Delete Account
            </Button>
            
            <p className="mt-4 text-center text-xs text-muted-foreground">
              App Version 1.0.0 • Last updated May 12, 2026
            </p>
          </section>
        </motion.div>
      </div>
    </main>
  )
}
