import Link from "next/link"

import { BrandMark } from "@/components/brand/brand-mark"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"
import { AuthHeaderActions } from "@/features/auth/components/auth-header-actions"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 hidden border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/72 md:block">
      <div className="container-shell flex h-16 items-center justify-between gap-4">
        <BrandMark />
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {siteConfig.nav.primary.map((item) => (
            <Button key={item.label} variant="ghost" size="sm" asChild>
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </nav>
        <AuthHeaderActions />
      </div>
    </header>
  )
}
