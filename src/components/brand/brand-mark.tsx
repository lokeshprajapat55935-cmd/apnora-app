import Link from "next/link"
import { BadgeCheck } from "lucide-react"

import { siteConfig } from "@/config/site"
import { routes } from "@/lib/routes"
import { cn } from "@/lib/utils"

type BrandMarkProps = {
  className?: string
  compact?: boolean
}

export function BrandMark({ className, compact = false }: BrandMarkProps) {
  return (
    <Link
      href={routes.home}
      className={cn(
        "inline-flex items-center gap-2 font-semibold tracking-normal",
        className
      )}
      aria-label={`${siteConfig.name} home`}
    >
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <BadgeCheck className="size-4" aria-hidden="true" />
      </span>
      {compact ? null : <span>{siteConfig.name}</span>}
    </Link>
  )
}
