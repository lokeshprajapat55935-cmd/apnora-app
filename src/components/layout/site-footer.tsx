import Link from "next/link"

import { BrandMark } from "@/components/brand/brand-mark"
import { siteConfig } from "@/config/site"
import { routes } from "@/lib/routes"

export function SiteFooter() {
  return (
    <footer className="hidden border-t bg-card/50 md:block">
      <div className="container-shell grid gap-8 py-8 sm:grid-cols-[1fr_auto] sm:items-center">
        <div className="space-y-3">
          <BrandMark />
          <p className="max-w-xl text-sm text-muted-foreground">
            Verified local workers, transparent rates, and operational tooling
            for teams that need the work to actually happen.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-3 text-sm">
          {siteConfig.nav.primary.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={routes.dashboard}
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Dashboard
          </Link>
        </nav>
      </div>
    </footer>
  )
}
