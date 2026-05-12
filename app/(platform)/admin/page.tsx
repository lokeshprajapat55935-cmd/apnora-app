import Link from "next/link"
import type { Route } from "next"
import {
  BadgeCheck,
  BarChart3,
  ClipboardCheck,
  Filter,
  ShieldCheck,
  Siren,
  UsersRound,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  bookingRequests,
  categoryAnalytics,
  featuredWorkers,
  workerApprovalQueue,
} from "@/features/marketplace/data/landing"
import { requireServerAuth } from "@/features/auth/server"
import {
  SERVICE_CATEGORIES,
  getCategoryBySlug,
  getSubServiceById,
  isServiceCategorySlug,
} from "@/features/services/data/categories"
import type { ServiceCategorySlug } from "@/features/services/types"
import { formatCurrency } from "@/lib/format"
import { routes } from "@/lib/routes"
import { createMetadata } from "@/lib/seo"

export const dynamic = "force-dynamic"

export const metadata = createMetadata({
  title: "Admin Dashboard",
  description: "Manage Apnora categories, workers, bookings, and analytics.",
  path: routes.admin,
  noIndex: true,
})

type AdminPageProps = {
  searchParams: Promise<{ category?: string }>
}

function getAdminCategoryHref(category?: ServiceCategorySlug) {
  if (!category) {
    return routes.admin
  }

  return `${routes.admin}?category=${category}` as Route
}

function getStatusVariant(status: string) {
  if (status === "completed") {
    return "success" as const
  }

  if (status === "pending") {
    return "warning" as const
  }

  if (status === "cancelled") {
    return "destructive" as const
  }

  return "secondary" as const
}

export default async function AdminPage({ searchParams }: AdminPageProps) {
  await requireServerAuth(["admin"])

  const params = await searchParams
  const selectedCategory = isServiceCategorySlug(params.category)
    ? params.category
    : null
  const filteredBookings = selectedCategory
    ? bookingRequests.filter(
        (booking) => booking.categorySlug === selectedCategory
      )
    : bookingRequests
  const pendingWorkers = workerApprovalQueue.length
  const openBookings = bookingRequests.filter(
    (booking) => booking.status !== "completed"
  ).length
  const emergencyWorkers = featuredWorkers.filter(
    (worker) => worker.emergencyAvailable
  ).length

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="secondary" className="mb-3 gap-1.5">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            Admin dashboard
          </Badge>
          <h1 className="text-2xl font-semibold tracking-normal sm:text-3xl">
            Category operations
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            Manage the four live service categories, worker approvals,
            category-based bookings, reports, and analytics.
          </p>
        </div>
      </div>

      <section className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader>
            <CardDescription>Live categories</CardDescription>
            <CardTitle className="text-2xl">
              {SERVICE_CATEGORIES.length}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Electrician, Plumber, Repair, Labour
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Worker approvals</CardDescription>
            <CardTitle className="text-2xl">{pendingWorkers}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Pending category verification
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Open bookings</CardDescription>
            <CardTitle className="text-2xl">{openBookings}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Filtered by category and status
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Emergency workers</CardDescription>
            <CardTitle className="text-2xl">{emergencyWorkers}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Available for urgent jobs
          </CardContent>
        </Card>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold tracking-normal">
              Manage categories
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              These are the only active service categories in the system.
            </p>
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-4">
          {SERVICE_CATEGORIES.map((category) => {
            const Icon = category.icon

            return (
              <Card key={category.slug} className="overflow-hidden">
                <div className="relative aspect-[4/3] bg-muted">
                  <img
                    src={category.image}
                    alt={`${category.title} category`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute top-3 left-3 flex size-10 items-center justify-center rounded-md border bg-background/90 shadow-sm backdrop-blur">
                    <Icon className="size-5 text-primary" aria-hidden="true" />
                  </div>
                </div>
                <CardContent className="space-y-3 p-4">
                  <div>
                    <h3 className="font-semibold">{category.title}</h3>
                    <p className="text-xs text-muted-foreground">
                      {category.subServices.length} sub-services
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {category.subServices.slice(0, 3).map((subService) => (
                      <Badge
                        key={subService.id}
                        variant="outline"
                        className="text-xs"
                      >
                        {subService.label}
                      </Badge>
                    ))}
                  </div>
                  <div className="border-t pt-3 text-xs text-muted-foreground">
                    Visit charge:{" "}
                    <span className="font-medium text-foreground">
                      {category.visitCharge
                        ? formatCurrency(category.visitCharge)
                        : "Free"}
                    </span>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UsersRound className="size-5 text-primary" aria-hidden="true" />
              Worker approvals
            </CardTitle>
            <CardDescription>
              Review category, sub-service, pricing, and emergency readiness.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {workerApprovalQueue.map((worker) => {
              const category = getCategoryBySlug(worker.categorySlug)

              return (
                <div key={worker.id} className="rounded-lg border p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-medium">{worker.name}</div>
                      <div className="mt-1 text-sm text-muted-foreground">
                        {category?.title} - {worker.experienceYears} years
                      </div>
                    </div>
                    <Badge variant="warning">{worker.status}</Badge>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {worker.subServices.map((subService) => (
                      <Badge key={subService} variant="outline">
                        {subService}
                      </Badge>
                    ))}
                    {worker.emergencyAvailable ? (
                      <Badge variant="warning" className="gap-1">
                        <Siren className="size-3" aria-hidden="true" />
                        Emergency
                      </Badge>
                    ) : null}
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3 text-sm">
                    <span className="text-muted-foreground">
                      Starts from {formatCurrency(worker.startingPrice)}
                    </span>
                    <Button size="sm" variant="outline">
                      Approve worker
                      <BadgeCheck className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="size-5 text-primary" aria-hidden="true" />
              Bookings by category
            </CardTitle>
            <CardDescription>
              Category-specific booking requests and inspection-led pricing.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Button
                asChild
                size="sm"
                variant={selectedCategory ? "outline" : "default"}
              >
                <Link href={getAdminCategoryHref()}>All</Link>
              </Button>
              {SERVICE_CATEGORIES.map((category) => (
                <Button
                  key={category.slug}
                  asChild
                  size="sm"
                  variant={
                    selectedCategory === category.slug ? "default" : "outline"
                  }
                >
                  <Link href={getAdminCategoryHref(category.slug)}>
                    {category.shortTitle}
                  </Link>
                </Button>
              ))}
            </div>

            <div className="space-y-3">
              {filteredBookings.map((booking) => {
                const category = getCategoryBySlug(booking.categorySlug)
                const subService = getSubServiceById(
                  booking.categorySlug,
                  booking.subServiceId
                )

                return (
                  <div key={booking.id} className="rounded-lg border p-4">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="font-medium">{category?.title}</div>
                        <div className="text-sm text-muted-foreground">
                          {subService?.label} - {booking.address}
                        </div>
                      </div>
                      <Badge variant={getStatusVariant(booking.status)}>
                        {booking.status.replace("_", " ")}
                      </Badge>
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">
                      {booking.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
                      <span>Request #{booking.id}</span>
                      <span>
                        Quote:{" "}
                        {booking.priceQuoted
                          ? formatCurrency(booking.priceQuoted)
                          : "Inspection required"}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <div className="mb-4">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-normal">
            <BarChart3 className="size-5 text-primary" aria-hidden="true" />
            Category analytics
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Monitor demand, fulfillment, emergency coverage, and reports by
            category.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-4">
          {categoryAnalytics.map((analytics) => (
            <Card key={analytics.categorySlug}>
              <CardHeader>
                <CardDescription>{analytics.categoryName}</CardDescription>
                <CardTitle className="text-2xl">{analytics.bookings}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Active workers</span>
                  <span className="font-medium">{analytics.activeWorkers}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Pending</span>
                  <span className="font-medium">
                    {analytics.pendingBookings}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Emergency</span>
                  <span className="font-medium">
                    {analytics.emergencyWorkers}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Revenue</span>
                  <span className="font-medium">
                    {formatCurrency(analytics.revenue)}
                  </span>
                </div>
                <div className="rounded-md bg-muted px-3 py-2 text-xs text-muted-foreground">
                  {analytics.conversionRate}% report health
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="rounded-lg border bg-card p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <ClipboardCheck
                className="size-5 text-primary"
                aria-hidden="true"
              />
              Reports
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Category reports are tied to worker approvals, bookings,
              notifications, and pricing outcomes.
            </p>
          </div>
          <Button variant="outline">Export category report</Button>
        </div>
      </section>
    </div>
  )
}
