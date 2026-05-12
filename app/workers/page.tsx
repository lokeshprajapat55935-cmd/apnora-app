import Link from "next/link"
import {
  ArrowRight,
  Star,
  Clock,
  BadgeCheck,
  MapPin,
  Filter,
  Siren,
  BriefcaseBusiness,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { routes } from "@/lib/routes"
import { formatCurrency } from "@/lib/format"
import { createMetadata } from "@/lib/seo"
import { featuredWorkers } from "@/features/marketplace/data/landing"
import { SERVICE_CATEGORIES } from "@/features/services/data/categories"

export const metadata = createMetadata({
  title: "Workers",
  description:
    "Browse verified local workers across Electrician, Plumber, AC & Appliance Repair, and Labour categories.",
  path: routes.workers,
})

export default function WorkersPage() {
  return (
    <div className="mx-auto w-full max-w-md px-4 py-5 md:max-w-6xl md:py-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-primary">Professionals</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-normal md:text-4xl">
            Verified workers
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Browse and book verified professionals across all service
            categories.
          </p>
        </div>
        <Button variant="outline" asChild className="min-h-11 shrink-0 gap-1">
          <Link href={routes.search}>
            <Filter className="size-4" aria-hidden="true" />
            Filter & search
          </Link>
        </Button>
      </div>

      {/* Category pills */}
      <div className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
        <Badge variant="secondary" className="min-h-8 px-3">
          All
        </Badge>
        {SERVICE_CATEGORIES.map((cat) => {
          const Icon = cat.icon
          return (
            <Link key={cat.slug} href={routes.categoryDetail(cat.slug)}>
              <Badge variant="outline" className="min-h-8 gap-1 px-3">
                <Icon className="size-3" aria-hidden="true" />
                {cat.shortTitle}
              </Badge>
            </Link>
          )
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {featuredWorkers.map((worker) => (
          <Card
            key={worker.id}
            className="overflow-hidden transition-all hover:shadow-md"
          >
            <div className="relative aspect-[4/3] bg-muted">
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-muted to-muted/80">
                <div className="p-4 text-center">
                  <div className="mx-auto mb-2 flex size-16 items-center justify-center rounded-full bg-primary/10 text-xl font-semibold text-primary">
                    {worker.name.charAt(0)}
                  </div>
                  <p className="font-semibold">{worker.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {worker.trade}
                  </p>
                </div>
              </div>
              {worker.verified ? (
                <Badge
                  variant="success"
                  className="absolute top-3 left-3 gap-1"
                >
                  <BadgeCheck className="size-3" aria-hidden="true" />
                  Verified
                </Badge>
              ) : null}
              {worker.emergencyAvailable ? (
                <Badge
                  variant="warning"
                  className="absolute top-3 right-3 gap-1"
                >
                  <Siren className="size-3" aria-hidden="true" />
                  Emergency
                </Badge>
              ) : null}
            </div>
            <CardContent className="space-y-3 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold">{worker.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {worker.city}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <BriefcaseBusiness
                      className="size-3.5"
                      aria-hidden="true"
                    />
                    {worker.experienceYears} years
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-primary">
                    {formatCurrency(worker.startingPrice)}
                  </div>
                  <div className="text-xs text-muted-foreground">starting</div>
                </div>
              </div>
              <p className="line-clamp-2 text-xs text-muted-foreground">
                {worker.pricingNote}
              </p>
              <div className="flex items-center justify-between gap-3 text-sm">
                <div className="flex items-center gap-1">
                  <Star
                    className="size-4 fill-warning text-warning"
                    aria-hidden="true"
                  />
                  <span className="font-medium">{worker.rating}</span>
                  <span className="text-muted-foreground">
                    ({worker.completedJobs} jobs)
                  </span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="size-4" aria-hidden="true" />
                  {worker.responseTime}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {worker.skills.map((skill) => (
                  <Badge key={skill} variant="outline" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
              <Button asChild className="min-h-10 w-full" size="sm">
                <Link href={routes.workerDetail(worker.id)}>
                  View profile
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
