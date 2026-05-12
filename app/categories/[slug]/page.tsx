import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, Star, Clock, BadgeCheck, MapPin } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { routes } from "@/lib/routes"
import { formatCurrency } from "@/lib/format"
import { createMetadata } from "@/lib/seo"
import {
  SERVICE_CATEGORIES,
  getCategoryBySlug,
} from "@/features/services/data/categories"
import { featuredWorkers } from "@/features/marketplace/data/landing"

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return SERVICE_CATEGORIES.map((category) => ({ slug: category.slug }))
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = getCategoryBySlug(slug)

  if (!category) {
    return createMetadata({
      title: "Category not found",
      description: "The requested service category could not be found.",
      path: routes.categoryDetail(slug),
    })
  }

  return createMetadata({
    title: category.title,
    description: category.description,
    path: routes.categoryDetail(slug),
  })
}

export default async function CategoryDetailPage({
  params,
}: CategoryPageProps) {
  const { slug } = await params
  const category = getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const Icon = category.icon
  const categoryWorkers = featuredWorkers.filter((w) => w.categorySlug === slug)

  return (
    <div className="mx-auto w-full max-w-md px-4 py-5 md:max-w-6xl md:py-10">
      {/* Header */}
      <div className="mb-8 grid gap-5 lg:grid-cols-[1fr_420px] lg:items-start">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10">
              <Icon className="size-6 text-primary" aria-hidden="true" />
            </div>
            <span className="text-4xl" aria-hidden="true">
              {category.emoji}
            </span>
          </div>
          <h1 className="mt-4 text-2xl font-semibold tracking-normal md:text-4xl">
            {category.title}
          </h1>
          <p className="mt-2 text-base text-muted-foreground">
            {category.description}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
            <span>
              <span className="text-muted-foreground">Visit charge: </span>
              <span className="font-medium">
                {category.visitCharge > 0
                  ? formatCurrency(category.visitCharge)
                  : "Free"}
              </span>
            </span>
            <span>
              <span className="text-muted-foreground">Price range: </span>
              <span className="font-medium">
                {formatCurrency(category.typicalPriceRange.min)} -{" "}
                {formatCurrency(category.typicalPriceRange.max)}
              </span>
            </span>
          </div>
          <div className="mt-6">
            <Button asChild size="lg" className="min-h-11 w-full md:w-auto">
              <Link href={routes.bookingNew(slug)}>
                Book {category.shortTitle}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="overflow-hidden rounded-lg border bg-card shadow-sm shadow-foreground/5">
          <Image
            src={category.image}
            alt={`${category.title} service category`}
            width={840}
            height={630}
            unoptimized
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </div>

      {/* Sub-services */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold tracking-normal">
          Available services
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Select a specific service to book
        </p>
        <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {category.subServices.map((sub) => (
            <Card key={sub.id} className="transition-all hover:shadow-sm">
              <CardContent className="flex flex-col gap-3 p-5">
                <h3 className="font-medium">{sub.label}</h3>
                {sub.description ? (
                  <p className="text-sm text-muted-foreground">
                    {sub.description}
                  </p>
                ) : null}
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="mt-auto min-h-10 w-full"
                >
                  <Link href={routes.bookingNew(slug, sub.id)}>
                    Book this service
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Workers */}
      <section>
        <h2 className="text-xl font-semibold tracking-normal">
          Verified {category.shortTitle}s
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Top-rated professionals in this category
        </p>

        {categoryWorkers.length > 0 ? (
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {categoryWorkers.map((worker) => (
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
                        starting
                      </div>
                    </div>
                  </div>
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
        ) : (
          <div className="mt-6 rounded-lg border bg-muted/30 p-8 text-center">
            <p className="text-sm text-muted-foreground">
              No verified workers in this category yet.
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Check back soon or browse other categories.
            </p>
          </div>
        )}
      </section>
    </div>
  )
}
