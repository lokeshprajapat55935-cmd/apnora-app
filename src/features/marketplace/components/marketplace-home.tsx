"use client"

import Image from "next/image"
import Link from "next/link"
import { useTranslation } from "react-i18next"
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  CalendarCheck2,
  Clock,
  LocateFixed,
  MapPin,
  MessageCircle,
  Navigation,
  Search,
  ShieldCheck,
  Siren,
  Sparkles,
  Star,
  WalletCards,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { routes } from "@/lib/routes"
import { formatCurrency } from "@/lib/format"
import {
  appNotifications,
  bookingRequests,
  featuredWorkers,
  serviceCategories,
  trustMetrics,
} from "@/features/marketplace/data/landing"
import { getCategoryBySlug } from "@/features/services/data/categories"

const categorySkins = [
  "from-cyan-500/18 via-sky-500/10 to-background",
  "from-emerald-500/18 via-teal-500/10 to-background",
  "from-amber-500/22 via-orange-500/10 to-background",
  "from-rose-500/16 via-fuchsia-500/8 to-background",
]

function useNearbyServices() {
  const { t } = useTranslation()
  return [
    {
      label: t("home.emergencyElectrician"),
      detail: t("home.workersNear"),
      icon: Siren,
      href: routes.search,
    },
    {
      label: t("home.acServiceSlots"),
      detail: t("home.fastestEta"),
      icon: Clock,
      href: routes.categoryDetail("ac-cooler-fan-tv-repair"),
    },
    {
      label: t("home.pipeLeakageHelp"),
      detail: t("home.verifiedPlumbers"),
      icon: LocateFixed,
      href: routes.categoryDetail("plumber"),
    },
  ]
}

export function MarketplaceHome() {
  const { t } = useTranslation()
  const recommendedWorkers = featuredWorkers.slice(0, 4)
  const unreadNotifications = appNotifications.filter((item) => !item.read)
  const nearbyServices = useNearbyServices()

  return (
    <main className="min-h-svh bg-background">
      <section className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur-xl md:static md:border-b">
        <div className="mx-auto w-full max-w-md px-4 py-4 md:max-w-6xl md:py-8">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <MapPin className="size-3.5" aria-hidden="true" />
                {t("home.location")}
              </div>
              <h1 className="mt-1 truncate text-2xl font-semibold tracking-normal">
                {t("home.greeting")}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={routes.profileNotifications}
                className="relative inline-flex items-center justify-center rounded-full border p-2 h-10 w-10 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/30"
                aria-label={t("profile.notifications")}
              >
                <Bell className="size-4" aria-hidden="true" />
                {unreadNotifications.length ? (
                  <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-destructive ring-2 ring-background" />
                ) : null}
              </Link>
              <Link
                href={routes.profile}
                className="flex size-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-sm"
                aria-label={t("nav.profile")}
              >
                LK
              </Link>
            </div>
          </div>

          <form
            action={routes.search}
            className="mt-4 grid gap-2 rounded-lg border bg-card p-2 shadow-sm shadow-foreground/5 md:grid-cols-[1fr_0.85fr_auto]"
          >
            <label className="flex min-h-12 items-center gap-3 rounded-md bg-background px-3 text-sm">
              <Search
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <span className="sr-only">{t("home.servicesSubtitle")}</span>
              <input
                name="q"
                className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
                placeholder={t("home.searchPlaceholder")}
              />
            </label>
            <label className="flex min-h-12 items-center gap-3 rounded-md bg-background px-3 text-sm">
              <Navigation
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <span className="sr-only">{t("home.location")}</span>
              <input
                name="city"
                className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
                placeholder={t("home.locationPlaceholder")}
              />
            </label>
            <Button type="submit" className="min-h-12 md:px-5">
              {t("home.searchButton")}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </form>
        </div>
      </section>

      <div className="mx-auto w-full max-w-md space-y-8 px-4 py-5 md:max-w-6xl md:py-10">
        <section className="overflow-hidden rounded-lg border bg-card shadow-sm shadow-foreground/5">
          <div className="grid gap-5 bg-[radial-gradient(circle_at_top_right,color-mix(in_oklab,var(--primary)_24%,transparent),transparent_34%),linear-gradient(135deg,color-mix(in_oklab,var(--card)_88%,var(--primary)),var(--card))] p-5 md:grid-cols-[1fr_0.8fr] md:p-7">
            <div className="min-w-0">
              <Badge variant="secondary" className="gap-1.5">
                <Sparkles className="size-3.5" aria-hidden="true" />
                {t("home.sameDayBookings")}
              </Badge>
              <h2 className="mt-4 max-w-xl text-2xl font-semibold tracking-normal md:text-3xl">
                {t("home.heroTitle")}
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                {t("home.heroDescription")}
              </p>
              <div className="mt-5 flex gap-2">
                <Button asChild className="min-h-11 flex-1 md:flex-none">
                  <Link href={routes.booking}>
                    {t("home.bookNow")}
                    <CalendarCheck2 className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="min-h-11 flex-1 md:flex-none"
                >
                  <Link href={routes.chat}>
                    {t("home.chat")}
                    <MessageCircle className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 md:grid-cols-1">
              {trustMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-lg border bg-background/78 p-3 backdrop-blur"
                >
                  <div className="text-lg font-semibold">{metric.value}</div>
                  <div className="mt-0.5 text-[11px] leading-4 text-muted-foreground md:text-xs">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="mb-3 flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-medium tracking-normal text-primary uppercase">
                {t("home.servicesSubtitle")}
              </p>
              <h2 className="mt-1 text-xl font-semibold tracking-normal">
                {t("home.servicesTitle")}
              </h2>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href={routes.categories}>
                {t("home.viewAll")}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {serviceCategories.map((category, index) => {
              const Icon = category.icon

              return (
                <Link
                  key={category.slug}
                  href={routes.categoryDetail(category.slug)}
                  className={`group min-h-40 overflow-hidden rounded-lg border bg-gradient-to-br ${categorySkins[index]} p-3 shadow-sm shadow-foreground/5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none active:scale-[0.99]`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex size-11 items-center justify-center rounded-lg bg-background/90 shadow-sm">
                      <Icon
                        className="size-5 text-primary"
                        aria-hidden="true"
                      />
                    </div>
                    <ArrowRight
                      className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="relative mt-4 h-14">
                    <Image
                      src={category.image}
                      alt=""
                      fill
                      unoptimized
                      sizes="120px"
                      className="object-contain object-right opacity-80"
                    />
                  </div>
                  <h3 className="mt-3 text-sm leading-5 font-semibold">
                    {category.shortTitle}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">
                    {category.description}
                  </p>
                </Link>
              )
            })}
          </div>
        </section>

        <section>
          <div className="mb-3 flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-medium tracking-normal text-primary uppercase">
                {t("home.nearbySubtitle")}
              </p>
              <h2 className="mt-1 text-xl font-semibold tracking-normal">
                {t("home.nearbyTitle")}
              </h2>
            </div>
            <Badge variant="outline" className="gap-1">
              <LocateFixed className="size-3" aria-hidden="true" />
              {t("home.live")}
            </Badge>
          </div>
          <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
            {nearbyServices.map((service) => {
              const Icon = service.icon

              return (
                <Link
                  key={service.label}
                  href={service.href}
                  className="min-w-[78%] snap-start rounded-lg border bg-card p-4 shadow-sm shadow-foreground/5 transition-all hover:-translate-y-1 hover:shadow-md md:min-w-0"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Icon
                        className="size-5 text-primary"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold">{service.label}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {service.detail}
                      </p>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>

        <section>
          <div>
            <div className="mb-3 flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-medium tracking-normal text-primary uppercase">
                  {t("home.recommendedSubtitle")}
                </p>
                <h2 className="mt-1 text-xl font-semibold tracking-normal">
                  {t("home.recommendedTitle")}
                </h2>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href={routes.workers}>
                  {t("home.viewAll")}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0">
              {recommendedWorkers.map((worker) => (
                <Link
                  key={worker.id}
                  href={routes.workerDetail(worker.id)}
                  className="min-w-[82%] snap-start rounded-lg border bg-card p-4 shadow-sm shadow-foreground/5 transition-all hover:-translate-y-1 hover:shadow-md md:min-w-0"
                >
                  <div className="flex items-start gap-3">
                    <div className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/10 text-lg font-semibold text-primary">
                      {worker.name.charAt(0)}
                      {worker.verified ? (
                        <BadgeCheck
                          className="absolute right-0 bottom-0 size-4 fill-success text-success-foreground"
                          aria-hidden="true"
                        />
                      ) : null}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="truncate font-semibold">
                            {worker.name}
                          </h3>
                          <p className="truncate text-sm text-muted-foreground">
                            {worker.trade}
                          </p>
                        </div>
                        <div className="text-right text-sm font-semibold text-primary">
                          {formatCurrency(worker.startingPrice)}
                        </div>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <Star
                            className="size-3 fill-warning text-warning"
                            aria-hidden="true"
                          />
                          {worker.rating}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="size-3" aria-hidden="true" />
                          {worker.responseTime}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <ShieldCheck className="size-3" aria-hidden="true" />
                          {worker.completedJobs} {t("home.jobs")}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
