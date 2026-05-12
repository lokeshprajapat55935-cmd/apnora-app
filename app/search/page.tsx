"use client"

import * as React from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useTranslation } from "react-i18next"
import {
  ArrowRight,
  Star,
  Clock,
  BadgeCheck,
  MapPin,
  Search,
  Filter,
  SlidersHorizontal,
  X,
  Siren,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { routes } from "@/lib/routes"
import { formatCurrency } from "@/lib/format"
import { featuredWorkers } from "@/features/marketplace/data/landing"
import { SERVICE_CATEGORIES } from "@/features/services/data/categories"
import type { ServiceCategorySlug } from "@/features/services/types"

export default function SearchPage() {
  const urlParams = useSearchParams()
  const initialQ = urlParams.get("q") ?? ""
  const initialCity = urlParams.get("city") ?? ""

  const [query, setQuery] = React.useState(initialQ)
  const [city, setCity] = React.useState(initialCity)
  const [selectedCategory, setSelectedCategory] = React.useState<
    ServiceCategorySlug | "all"
  >("all")
  const [minRating, setMinRating] = React.useState<number | null>(null)
  const [maxPrice, setMaxPrice] = React.useState<number | null>(null)
  const [emergencyOnly, setEmergencyOnly] = React.useState(false)
  const [showFilters, setShowFilters] = React.useState(false)
  const { t } = useTranslation()

  const filteredWorkers = React.useMemo(() => {
    let results = featuredWorkers

    if (selectedCategory !== "all") {
      results = results.filter((w) => w.categorySlug === selectedCategory)
    }

    if (query.trim()) {
      const q = query.toLowerCase()
      results = results.filter(
        (w) =>
          w.name.toLowerCase().includes(q) ||
          w.trade.toLowerCase().includes(q) ||
          w.skills.some((s) => s.toLowerCase().includes(q))
      )
    }

    if (city.trim()) {
      const c = city.toLowerCase()
      results = results.filter((w) => w.city.toLowerCase().includes(c))
    }

    if (minRating) {
      results = results.filter((w) => w.rating >= minRating)
    }

    if (maxPrice) {
      results = results.filter((w) => w.startingPrice <= maxPrice)
    }

    if (emergencyOnly) {
      results = results.filter((w) => w.emergencyAvailable)
    }

    return results
  }, [query, city, selectedCategory, minRating, maxPrice, emergencyOnly])

  function clearFilters() {
    setSelectedCategory("all")
    setMinRating(null)
    setMaxPrice(null)
    setEmergencyOnly(false)
    setQuery("")
    setCity("")
  }

  const hasActiveFilters =
    selectedCategory !== "all" ||
    minRating ||
    maxPrice ||
    emergencyOnly ||
    query ||
    city

  return (
    <div className="mx-auto w-full max-w-md px-4 py-5 md:max-w-6xl md:py-10">
      <div className="mb-8">
        <p className="text-sm font-medium text-primary">{t("search.subtitle")}</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-normal md:text-4xl">
          {t("search.title")}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {t("search.description")}
        </p>
      </div>

      {/* Search bar */}
      <div className="sticky top-0 z-20 -mx-4 mb-6 grid gap-3 border-b bg-background/95 px-4 py-3 backdrop-blur-xl md:static md:mx-0 md:grid-cols-[1fr_1fr_auto_auto] md:border-b-0 md:bg-transparent md:px-0 md:py-0">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("search.searchPlaceholder")}
            className="pl-9"
          />
        </div>
        <div className="relative">
          <MapPin
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder={t("search.cityPlaceholder")}
            className="pl-9"
          />
        </div>
        <Button
          variant="outline"
          className="min-h-11 gap-1"
          onClick={() => setShowFilters((v) => !v)}
        >
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          {t("search.filters")}
        </Button>
        <Button
          variant="outline"
          className="min-h-11"
          onClick={clearFilters}
          disabled={!hasActiveFilters}
        >
          <X className="size-4" aria-hidden="true" />
          {t("search.clear")}
        </Button>
      </div>

      {/* Filters panel */}
      {showFilters ? (
        <>
          <button
            type="button"
            aria-label={t("common.close")}
            className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm md:hidden"
            onClick={() => setShowFilters(false)}
          />
          <div className="fixed inset-x-0 bottom-0 z-50 max-h-[82svh] overflow-y-auto rounded-t-lg border bg-card p-4 shadow-2xl shadow-foreground/20 md:static md:z-auto md:mb-6 md:max-h-none md:rounded-lg md:shadow-none">
            <div className="mb-4 flex items-center justify-between md:hidden">
              <div className="h-1.5 w-10 rounded-full bg-muted-foreground/30" />
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full"
                onClick={() => setShowFilters(false)}
                aria-label={t("common.close")}
              >
                <X className="size-4" aria-hidden="true" />
              </Button>
            </div>
            <div className="grid gap-5 md:grid-cols-4">
              <div>
                <label className="text-sm font-medium">{t("search.category")}</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge
                    variant={selectedCategory === "all" ? "default" : "outline"}
                    className="min-h-8 cursor-pointer px-3"
                    onClick={() => setSelectedCategory("all")}
                  >
                    {t("search.all")}
                  </Badge>
                  {SERVICE_CATEGORIES.map((cat) => (
                    <Badge
                      key={cat.slug}
                      variant={
                        selectedCategory === cat.slug ? "default" : "outline"
                      }
                      className="min-h-8 cursor-pointer gap-1 px-3"
                      onClick={() => setSelectedCategory(cat.slug)}
                    >
                      <cat.icon className="size-3" aria-hidden="true" />
                      {cat.shortTitle}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">{t("search.minRating")}</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[4, 4.5].map((r) => (
                    <Badge
                      key={r}
                      variant={minRating === r ? "default" : "outline"}
                      className="min-h-8 cursor-pointer px-3"
                      onClick={() =>
                        setMinRating((prev) => (prev === r ? null : r))
                      }
                    >
                      <Star
                        className="mr-1 size-3 fill-warning text-warning"
                        aria-hidden="true"
                      />
                      {r}+
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">{t("search.maxPrice")}</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[500, 1000, 2000].map((p) => (
                    <Badge
                      key={p}
                      variant={maxPrice === p ? "default" : "outline"}
                      className="min-h-8 cursor-pointer px-3"
                      onClick={() =>
                        setMaxPrice((prev) => (prev === p ? null : p))
                      }
                    >
                      {t("search.under", { value: formatCurrency(p) })}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">{t("search.availability")}</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge
                    variant={emergencyOnly ? "warning" : "outline"}
                    className="min-h-8 cursor-pointer gap-1 px-3"
                    onClick={() => setEmergencyOnly((value) => !value)}
                  >
                    <Siren className="size-3" aria-hidden="true" />
                    {t("search.emergency")}
                  </Badge>
                  {["Delhi", "Noida", "Gurgaon"].map((area) => (
                    <Badge
                      key={area}
                      variant={city === area ? "default" : "outline"}
                      className="min-h-8 cursor-pointer px-3"
                      onClick={() =>
                        setCity((value) => (value === area ? "" : area))
                      }
                    >
                      {t("search.nearby", { area })}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      ) : null}

      {/* Active filter chips */}
      {hasActiveFilters ? (
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <Filter className="size-4 text-muted-foreground" aria-hidden="true" />
          <span className="text-sm text-muted-foreground">{t("search.active")}</span>
          {selectedCategory !== "all" ? (
            <Badge variant="secondary" className="gap-1">
              {
                SERVICE_CATEGORIES.find((c) => c.slug === selectedCategory)
                  ?.shortTitle
              }
              <button onClick={() => setSelectedCategory("all")}>
                <X className="size-3" aria-hidden="true" />
              </button>
            </Badge>
          ) : null}
          {minRating ? (
            <Badge variant="secondary" className="gap-1">
              {minRating}+ {t("search.rating")}
              <button onClick={() => setMinRating(null)}>
                <X className="size-3" aria-hidden="true" />
              </button>
            </Badge>
          ) : null}
          {maxPrice ? (
            <Badge variant="secondary" className="gap-1">
              {t("search.under", { value: formatCurrency(maxPrice) })}
              <button onClick={() => setMaxPrice(null)}>
                <X className="size-3" aria-hidden="true" />
              </button>
            </Badge>
          ) : null}
          {emergencyOnly ? (
            <Badge variant="secondary" className="gap-1">
              {t("search.emergency")}
              <button onClick={() => setEmergencyOnly(false)}>
                <X className="size-3" aria-hidden="true" />
              </button>
            </Badge>
          ) : null}
          {query ? (
            <Badge variant="secondary" className="gap-1">
              &quot;{query}&quot;
              <button onClick={() => setQuery("")}>
                <X className="size-3" aria-hidden="true" />
              </button>
            </Badge>
          ) : null}
          {city ? (
            <Badge variant="secondary" className="gap-1">
              {city}
              <button onClick={() => setCity("")}>
                <X className="size-3" aria-hidden="true" />
              </button>
            </Badge>
          ) : null}
        </div>
      ) : null}

      {/* Results */}
      <div className="mb-4 text-sm text-muted-foreground">
        {t("search.resultsFound", { count: filteredWorkers.length.toString() })}
      </div>

      {filteredWorkers.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-3">
          {filteredWorkers.map((worker) => (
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
                    {t("search.verified")}
                  </Badge>
                ) : null}
                {worker.emergencyAvailable ? (
                  <Badge
                    variant="warning"
                    className="absolute top-3 right-3 gap-1"
                  >
                    <Siren className="size-3" aria-hidden="true" />
                    {t("search.emergency")}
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
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-primary">
                      {formatCurrency(worker.startingPrice)}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {t("search.startsFrom")}
                    </div>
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
                <Button asChild className="w-full" size="sm">
                  <Link href={routes.workerDetail(worker.id)}>
                    {t("search.viewProfile")}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border bg-muted/30 p-12 text-center">
          <Search
            className="mx-auto size-8 text-muted-foreground/50"
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-medium">{t("search.noWorkers")}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("search.adjustFilters")}
          </p>
          <Button variant="outline" className="mt-4" onClick={clearFilters}>
            {t("search.clearFilters")}
          </Button>
        </div>
      )}
    </div>
  )
}
