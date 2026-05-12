import Link from "next/link"
import {
  Activity,
  BadgeCheck,
  BarChart3,
  BellRing,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  Fingerprint,
  KeyRound,
  LockKeyhole,
  MailCheck,
  ShieldCheck,
  Siren,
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
import { requireServerAuth } from "@/features/auth/server"
import {
  roleCapabilities,
  roleDescriptions,
  roleLabels,
} from "@/features/auth/types"
import {
  appNotifications,
  bookingRequests,
  categoryAnalytics,
  featuredWorkers,
} from "@/features/marketplace/data/landing"
import {
  SERVICE_CATEGORIES,
  getCategoryBySlug,
} from "@/features/services/data/categories"
import { formatCurrency } from "@/lib/format"
import { routes } from "@/lib/routes"
import { createMetadata } from "@/lib/seo"

export const dynamic = "force-dynamic"

export const metadata = createMetadata({
  title: "Dashboard",
  description: "Your protected Apnora workspace.",
  path: "/dashboard",
  noIndex: true,
})

function getShortUserId(id: string) {
  return `${id.slice(0, 8)}...${id.slice(-6)}`
}

function getUnixTimestamp(value: unknown) {
  const timestamp =
    typeof value === "number"
      ? value
      : typeof value === "string"
        ? Number(value)
        : Number.NaN

  return Number.isFinite(timestamp) ? timestamp : null
}

function formatUnixTimestamp(value: unknown) {
  const timestamp = getUnixTimestamp(value)

  if (!timestamp) {
    return "Unavailable"
  }

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(timestamp * 1000))
}

function formatDate(value: string | null | undefined) {
  if (!value) {
    return "Unavailable"
  }

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value))
}

const roleSourceLabels = {
  app_metadata: "Trusted app metadata",
  default: "Customer default",
  user_metadata: "Signup metadata",
} as const

export default async function DashboardPage() {
  const auth = await requireServerAuth()
  const emailConfirmed = Boolean(auth.user.email_confirmed_at)
  const authRole = auth.claims.role ?? "authenticated"
  const authMethods = Array.isArray(auth.claims.amr)
    ? auth.claims.amr.map(String).join(", ")
    : "Standard"
  const sessionChecks = [
    {
      label: "Server-side token validation",
      value: "Passed",
    },
    {
      label: "Middleware route protection",
      value: "Active",
    },
    {
      label: "Session persistence",
      value: "Cookie-backed",
    },
  ]
  const dashboardWorker = featuredWorkers[0]

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="secondary" className="mb-3 w-fit gap-1.5">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            Protected workspace
          </Badge>
          <h1 className="text-2xl font-semibold tracking-normal sm:text-3xl">
            Account access
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            Review the identity, role, and session details attached to this
            device.
          </p>
        </div>
        <Badge variant="outline" className="w-fit">
          {roleLabels[auth.role]}
        </Badge>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardDescription>Signed in as</CardDescription>
              <MailCheck className="size-5 text-primary" aria-hidden="true" />
            </div>
            <CardTitle className="truncate text-xl">{auth.email}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Email {emailConfirmed ? "confirmed" : "confirmation pending"}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardDescription>Application role</CardDescription>
              <BadgeCheck className="size-5 text-primary" aria-hidden="true" />
            </div>
            <CardTitle className="text-xl">{roleLabels[auth.role]}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>{roleDescriptions[auth.role]}</p>
            <Badge variant="outline" className="w-fit">
              {roleSourceLabels[auth.roleSource]}
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardDescription>Provider</CardDescription>
              <KeyRound className="size-5 text-primary" aria-hidden="true" />
            </div>
            <CardTitle className="text-xl capitalize">
              {auth.provider}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Auth role: {String(authRole)}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
        <Card>
          <CardHeader>
            <CardTitle>Access checks</CardTitle>
            <CardDescription>
              Signals verified before this workspace rendered.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {sessionChecks.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-2 rounded-lg border bg-background p-3 text-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="flex items-center gap-3">
                  <CheckCircle2
                    className="size-4 text-success"
                    aria-hidden="true"
                  />
                  {item.label}
                </span>
                <Badge variant="success">{item.value}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Account identity</CardTitle>
            <CardDescription>
              Values below come from the verified Supabase user.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex gap-3">
              <Fingerprint className="mt-0.5 size-4 text-primary" />
              <div className="min-w-0">
                <div className="font-medium">User ID</div>
                <div className="truncate text-muted-foreground">
                  {getShortUserId(auth.user.id)}
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock3 className="mt-0.5 size-4 text-primary" />
              <div>
                <div className="font-medium">Last sign-in</div>
                <div className="text-muted-foreground">
                  {formatDate(auth.user.last_sign_in_at)}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardDescription>Issued</CardDescription>
              <Activity className="size-5 text-primary" aria-hidden="true" />
            </div>
            <CardTitle className="text-lg">
              {formatUnixTimestamp(auth.claims.iat)}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Methods: {authMethods}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardDescription>Expires</CardDescription>
              <LockKeyhole className="size-5 text-primary" aria-hidden="true" />
            </div>
            <CardTitle className="text-lg">
              {formatUnixTimestamp(auth.claims.exp)}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Supabase refreshes this through middleware when needed.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardDescription>Role capabilities</CardDescription>
              <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
            </div>
            <CardTitle className="text-lg">
              {roleCapabilities[auth.role].length} active checks
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            {roleCapabilities[auth.role].map((capability) => (
              <div key={capability} className="flex gap-2">
                <CheckCircle2
                  className="mt-0.5 size-3.5 text-success"
                  aria-hidden="true"
                />
                <span>{capability}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardDescription>Service system</CardDescription>
              <BriefcaseBusiness
                className="size-5 text-primary"
                aria-hidden="true"
              />
            </div>
            <CardTitle className="text-lg">
              {SERVICE_CATEGORIES.length} categories live
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {SERVICE_CATEGORIES.map((category) => {
              const Icon = category.icon

              return (
                <Badge key={category.slug} variant="outline" className="gap-1">
                  <Icon className="size-3" aria-hidden="true" />
                  {category.shortTitle}
                </Badge>
              )
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardDescription>Notifications</CardDescription>
              <BellRing className="size-5 text-primary" aria-hidden="true" />
            </div>
            <CardTitle className="text-lg">Category-specific alerts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {appNotifications.slice(0, 3).map((notification) => (
              <div key={notification.id} className="rounded-lg border p-3">
                <div className="font-medium">{notification.title}</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {notification.message}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardDescription>Analytics</CardDescription>
              <BarChart3 className="size-5 text-primary" aria-hidden="true" />
            </div>
            <CardTitle className="text-lg">Category reports</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {categoryAnalytics.map((analytics) => (
              <div
                key={analytics.categorySlug}
                className="flex items-center justify-between gap-3"
              >
                <span className="truncate text-muted-foreground">
                  {analytics.categoryName}
                </span>
                <span className="font-medium">
                  {analytics.bookings} bookings
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      {auth.role === "admin" ? (
        <section className="rounded-lg border bg-card p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <Badge variant="secondary" className="mb-3 gap-1">
                <ShieldCheck className="size-3" aria-hidden="true" />
                Admin controls
              </Badge>
              <h2 className="text-lg font-semibold">
                Manage marketplace categories
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Approve workers, filter bookings by category, and monitor
                category analytics.
              </p>
            </div>
            <Button asChild>
              <Link href={routes.admin}>Open admin dashboard</Link>
            </Button>
          </div>
        </section>
      ) : auth.role === "worker" && dashboardWorker ? (
        <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <CardHeader>
              <CardTitle>Worker profile readiness</CardTitle>
              <CardDescription>
                Category, pricing, services, and emergency signals shown to
                customers.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3 rounded-lg border p-3">
                <span className="text-muted-foreground">
                  {dashboardWorker.trade}
                </span>
                <Badge variant="success">Verified</Badge>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border p-3">
                  <div className="text-muted-foreground">Starts from</div>
                  <div className="mt-1 font-semibold text-primary">
                    {formatCurrency(dashboardWorker.startingPrice)}
                  </div>
                </div>
                <div className="rounded-lg border p-3">
                  <div className="text-muted-foreground">Visit charge</div>
                  <div className="mt-1 font-semibold">
                    {dashboardWorker.visitCharge
                      ? formatCurrency(dashboardWorker.visitCharge)
                      : "Free"}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {dashboardWorker.skills.map((skill) => (
                  <Badge key={skill} variant="outline">
                    {skill}
                  </Badge>
                ))}
                {dashboardWorker.emergencyAvailable ? (
                  <Badge variant="warning" className="gap-1">
                    <Siren className="size-3" aria-hidden="true" />
                    Emergency
                  </Badge>
                ) : null}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Incoming requests</CardTitle>
              <CardDescription>
                Category-specific booking requests sent to workers.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {bookingRequests.slice(0, 3).map((booking) => (
                <div key={booking.id} className="rounded-lg border p-3 text-sm">
                  <div className="font-medium">
                    {getCategoryBySlug(booking.categorySlug)?.title}
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {booking.description}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      ) : (
        <section className="rounded-lg border bg-card p-5">
          <h2 className="text-lg font-semibold">Customer bookings</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Booking requests now carry category, sub-service, issue details,
            optional image, and inspection-led pricing.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button asChild>
              <Link href={routes.booking}>Book a service</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={routes.search}>Find nearby workers</Link>
            </Button>
          </div>
        </section>
      )}
    </div>
  )
}
