"use client"

import Link from "next/link"
import {
  BadgeCheck,
  Bell,
  ChevronRight,
  Clock,
  HelpCircle,
  LogIn,
  LogOut,
  MapPin,
  Pencil,
  Settings,
  ShieldCheck,
  Star,
  UserRound,
} from "lucide-react"
import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"

import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeToggle } from "@/components/theme/theme-toggle"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useAuthSession } from "@/features/auth/hooks"
import { bookingRequests } from "@/features/marketplace/data/landing"
import { routes } from "@/lib/routes"

function useProfileStats() {
  const { t } = useTranslation()
  return [
    { key: "rating", label: t("profile.rating"), value: "4.8", icon: Star },
    { key: "jobs", label: t("profile.jobs"), value: "18", icon: BadgeCheck },
    { key: "saved", label: t("profile.saved"), value: "6", icon: ShieldCheck },
  ]
}

function useProfileActions() {
  const { t } = useTranslation()
  return [
    {
      label: t("profile.editProfile"),
      detail: t("profile.editProfileDetail"),
      icon: Pencil,
      href: routes.profileEdit,
    },
    {
      label: t("profile.notifications"),
      detail: t("profile.notificationsDetail"),
      icon: Bell,
      href: routes.profileNotifications,
    },
    {
      label: "History",
      detail: "View your booking history",
      icon: Clock,
      href: routes.profileHistory,
    },
    {
      label: t("profile.settings"),
      detail: t("profile.settingsDetail"),
      icon: Settings,
      href: routes.profileSettings,
    },
    {
      label: t("profile.help"),
      detail: t("profile.helpDetail"),
      icon: HelpCircle,
      href: routes.profileHelp,
    },
  ]
}

export function ProfileScreen() {
  const { t } = useTranslation()
  const auth = useAuthSession()
  const fullName = auth.user?.user_metadata?.full_name ?? "Lokesh Kumar"
  const displayEmail = auth.user?.email ?? "guest@apnora.app"
  const initials = fullName
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "LK"
  
  const completedJobs =
    bookingRequests.filter((booking) => booking.status === "completed").length +
    17
  const profileStats = useProfileStats()
  const profileActions = useProfileActions()

  return (
    <main className="min-h-svh bg-background">
      <div className="mx-auto w-full max-w-md px-4 py-5 md:max-w-3xl md:py-8">
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-between gap-3"
        >
          <div>
            <p className="text-xs font-medium tracking-normal text-primary uppercase">
              {t("profile.subtitle")}
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-normal">
              {t("profile.title")}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </motion.header>

        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-5 overflow-hidden rounded-lg border bg-card shadow-sm shadow-foreground/5"
        >
          <div className="bg-[radial-gradient(circle_at_top_right,color-mix(in_oklab,var(--primary)_24%,transparent),transparent_35%)] p-5">
            <div className="flex items-start gap-4">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="flex size-20 shrink-0 items-center justify-center rounded-full bg-primary text-xl font-semibold text-primary-foreground shadow-sm"
              >
                {initials}
              </motion.div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="truncate text-xl font-semibold">
                    {fullName}
                  </h2>
                  <Badge variant="success" className="gap-1">
                    <BadgeCheck className="size-3" aria-hidden="true" />
                    {t("profile.verified")}
                  </Badge>
                </div>
                <p className="mt-1 truncate text-sm text-muted-foreground">
                  {displayEmail}
                </p>
                <div className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="size-4" aria-hidden="true" />
                  {t("profile.location")}
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2">
              {profileStats.map((stat, index) => {
                const Icon = stat.icon
                const value = stat.key === "jobs" ? completedJobs : stat.value

                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
                    className="rounded-lg border bg-background/78 p-3 text-center backdrop-blur"
                  >
                    <Icon
                      className="mx-auto mb-1 size-4 text-primary"
                      aria-hidden="true"
                    />
                    <div className="text-lg font-semibold">{value}</div>
                    <div className="text-[11px] text-muted-foreground">
                      {stat.label}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.35 }}
          className="mt-6"
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold tracking-normal">
              {t("profile.quickActions")}
            </h2>
            <Badge variant="outline">
              {auth.role ? auth.role : "customer"}
            </Badge>
          </div>
          <div className="space-y-3">
            {profileActions.map((action, index) => {
              const Icon = action.icon

              return (
                <motion.div
                  key={action.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
                >
                  <Link
                    href={action.href}
                    className="flex min-h-16 items-center gap-3 rounded-lg border bg-card p-4 shadow-sm shadow-foreground/5 transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none active:scale-[0.99]"
                  >
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-transform group-hover:scale-110">
                      <Icon className="size-5 text-primary" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-medium">{action.label}</div>
                      <div className="truncate text-sm text-muted-foreground">
                        {action.detail}
                      </div>
                    </div>
                    <ChevronRight
                      className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="mt-6 rounded-lg border bg-card p-4 shadow-sm shadow-foreground/5"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-secondary">
              <UserRound
                className="size-5 text-secondary-foreground"
                aria-hidden="true"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-medium">
                {auth.isAuthenticated ? t("profile.signedIn") : t("profile.guestMode")}
              </div>
              <p className="truncate text-sm text-muted-foreground">
                {auth.isAuthenticated
                  ? t("profile.synced")
                  : t("profile.signInPrompt")}
              </p>
            </div>
          </div>
          <div className="mt-4">
            {auth.isAuthenticated ? (
              <form action={routes.signOut} method="post">
                <Button
                  type="submit"
                  variant="outline"
                  className="min-h-11 w-full"
                >
                  <LogOut className="size-4" aria-hidden="true" />
                  {t("profile.logout")}
                </Button>
              </form>
            ) : (
              <Button asChild className="min-h-11 w-full">
                <Link href={routes.login}>
                  <LogIn className="size-4" aria-hidden="true" />
                  {t("profile.login")}
                </Link>
              </Button>
            )}
          </div>
        </motion.section>
      </div>
    </main>
  )
}
