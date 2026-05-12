"use client"

import Link from "next/link"
import type { Route } from "next"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { Home, Search, UserRound, type LucideIcon } from "lucide-react"
import { useTranslation } from "react-i18next"

import { routes } from "@/lib/routes"
import { cn } from "@/lib/utils"

/** ------------------------------------------------------------------
 *  Nav item definition
 *  ------------------------------------------------------------------ */
type MobileNavItem = {
  label: string
  href: Route
  icon: LucideIcon
  match: (pathname: string) => boolean
}

function useNavItems(): MobileNavItem[] {
  const { t } = useTranslation()
  return [
    {
      label: t("nav.home"),
      href: routes.home,
      icon: Home,
      match: (pathname) => pathname === routes.home,
    },
    {
      label: t("nav.search"),
      href: routes.search,
      icon: Search,
      match: (pathname) => pathname.startsWith(routes.search),
    },
    {
      label: t("nav.profile"),
      href: routes.profile,
      icon: UserRound,
      match: (pathname) =>
        pathname.startsWith(routes.profile) ||
        pathname.startsWith(routes.dashboard),
    },
  ]
}

/** ------------------------------------------------------------------
 *  Instagram-style bottom navigation
 *  - Pure black background (#000000)
 *  - White outlined icons
 *  - Active icon glows + scales
 *  - No text labels
 *  - 3 equally-spaced tabs
 *  ------------------------------------------------------------------ */
export function MobileBottomNav() {
  const pathname = usePathname()
  const mobileNavItems = useNavItems()

  return (
    <nav
      aria-label="Mobile navigation"
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 md:hidden",
        "bg-black",
        "border-t border-white/10",
        "shadow-[0_-4px_24px_rgba(0,0,0,0.45)]",
        "px-2 pt-2",
        "pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      )}
    >
      <div className="mx-auto grid max-w-md grid-cols-3 items-center">
        {mobileNavItems.map((item) => {
          const Icon = item.icon
          const isActive = item.match(pathname)

          return (
            <Link
              key={item.label}
              href={item.href}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "group relative flex flex-col items-center justify-center",
                "h-14 rounded-xl",
                "transition-colors duration-200",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
                "active:scale-90"
              )}
            >
              {/* Glow backdrop for active icon */}
              {isActive && (
                <motion.div
                  layoutId="mobile-nav-glow"
                  className="absolute inset-0 rounded-xl bg-white/8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 35,
                  }}
                />
              )}

              {/* Icon with scale + glow animation */}
              <motion.span
                className="relative flex size-7 items-center justify-center"
                animate={{
                  scale: isActive ? 1.12 : 1,
                  y: isActive ? -1 : 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 28,
                }}
              >
                <Icon
                  className={cn(
                    "size-6 transition-all duration-300",
                    isActive
                      ? "text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.65)]"
                      : "text-white/50 group-active:text-white/80"
                  )}
                  aria-hidden="true"
                  strokeWidth={isActive ? 2.5 : 1.8}
                />
              </motion.span>

              {/* Active dot indicator (Instagram-style small dot) */}
              {isActive && (
                <motion.span
                  layoutId="mobile-nav-dot"
                  className="absolute bottom-1.5 h-1 w-1 rounded-full bg-white"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 450,
                    damping: 25,
                  }}
                />
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

