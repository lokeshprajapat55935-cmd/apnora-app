import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { routes } from "@/lib/routes"
import { formatCurrency } from "@/lib/format"
import { createMetadata } from "@/lib/seo"
import { SERVICE_CATEGORIES } from "@/features/services/data/categories"

export const metadata = createMetadata({
  title: "Service Categories",
  description:
    "Browse all service categories: Electrician, Plumber, AC & Appliance Repair, and Labour. Book verified professionals.",
  path: routes.categories,
})

export default function CategoriesPage() {
  return (
    <div className="mx-auto w-full max-w-md px-4 py-5 md:max-w-6xl md:py-10">
      <div className="mb-8 max-w-2xl">
        <p className="text-sm font-medium text-primary">All services</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-normal md:text-4xl">
          Service categories
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Choose from our 4 verified professional categories and book the right
          expert for your needs.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {SERVICE_CATEGORIES.map((category) => {
          const Icon = category.icon
          return (
            <Link
              key={category.slug}
              href={routes.categoryDetail(category.slug)}
              className="group overflow-hidden rounded-lg border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none active:translate-y-0"
            >
              <div className="relative aspect-[16/9] bg-muted">
                <Image
                  src={category.image}
                  alt={`${category.title} category`}
                  fill
                  unoptimized
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3 md:p-4">
                  <div className="flex size-11 items-center justify-center rounded-lg border bg-background/90 shadow-sm backdrop-blur md:size-12">
                    <Icon className="size-6 text-primary" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border bg-background/90 px-3 py-1 text-sm font-medium shadow-sm backdrop-blur">
                    {category.subServices.length} services
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
                <div>
                  <h2 className="text-lg font-semibold">{category.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {category.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.subServices.map((sub) => (
                    <Badge key={sub.id} variant="outline">
                      {sub.label}
                    </Badge>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between border-t pt-4">
                  <div className="text-sm">
                    <span className="text-muted-foreground">Starts from </span>
                    <span className="font-medium">
                      {formatCurrency(category.typicalPriceRange.min)}
                    </span>
                  </div>
                  <Button size="sm" className="min-h-10 gap-1">
                    Book now
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
