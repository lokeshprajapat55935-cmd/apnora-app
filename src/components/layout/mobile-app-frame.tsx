"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"

import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav"
import { cn } from "@/lib/utils"

const hiddenNavPrefixes = [
  "/auth",
  "/login",
  "/signup",
  "/unauthorized",
  "/api",
]

function shouldShowMobileNav(pathname: string) {
  return !hiddenNavPrefixes.some((prefix) => pathname.startsWith(prefix))
}

export function MobileAppFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const showMobileNav = shouldShowMobileNav(pathname)

  return (
    <div
      className={cn(
        "min-h-svh overflow-x-clip bg-background",
        showMobileNav &&
          "pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0"
      )}
    >
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.25, ease: [0.34, 1.56, 0.64, 1] }}
      >
        {children}
      </motion.div>
      {showMobileNav ? <MobileBottomNav /> : null}
    </div>
  )
}
