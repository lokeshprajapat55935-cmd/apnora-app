import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  Star,
  Clock,
  BadgeCheck,
  MapPin,
  BriefcaseBusiness,
  ShieldCheck,
  Phone,
  GalleryHorizontalEnd,
  Siren,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { routes } from "@/lib/routes"
import { formatCurrency } from "@/lib/format"
import { createMetadata } from "@/lib/seo"
import { featuredWorkers } from "@/features/marketplace/data/landing"
import { getCategoryBySlug } from "@/features/services/data/categories"

interface WorkerPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return featuredWorkers.map((w) => ({ id: w.id }))
}

export async function generateMetadata({ params }: WorkerPageProps) {
  const { id } = await params
  const worker = featuredWorkers.find((w) => w.id === id)

  return createMetadata({
    title: worker ? `${worker.name} - ${worker.trade}` : "Worker not found",
    description: worker
      ? `Book ${worker.name} for ${worker.trade} services in ${worker.city}.`
      : "The requested worker profile could not be found.",
    path: routes.workerDetail(id),
  })
}

export default async function WorkerDetailPage({ params }: WorkerPageProps) {
  const { id } = await params
  const worker = featuredWorkers.find((w) => w.id === id)

  if (!worker) {
    notFound()
  }

  const category = getCategoryBySlug(worker.categorySlug)

  return (
    <div className="mx-auto w-full max-w-md px-4 py-5 md:max-w-6xl md:py-10">
      {/* Back link */}
      <Button variant="ghost" size="sm" asChild className="mb-5 min-h-10 gap-1">
        <Link href={routes.workers}>
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to workers
        </Link>
      </Button>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        {/* Left column */}
        <div className="space-y-6 md:space-y-8">
          {/* Profile header */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <div className="flex size-24 shrink-0 items-center justify-center rounded-full bg-primary/10 text-3xl font-semibold text-primary">
              {worker.name.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-normal md:text-3xl">
                  {worker.name}
                </h1>
                {worker.verified ? (
                  <Badge variant="success" className="gap-1">
                    <BadgeCheck className="size-3" aria-hidden="true" />
                    Verified
                  </Badge>
                ) : null}
              </div>
              <p className="mt-1 text-base text-muted-foreground">
                {worker.trade}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <MapPin
                    className="size-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                  {worker.city}
                </div>
                <div className="flex items-center gap-1">
                  <BriefcaseBusiness
                    className="size-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                  {worker.experienceYears} years experience
                </div>
                <div className="flex items-center gap-1">
                  <Clock
                    className="size-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                  Responds in {worker.responseTime}
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <Star
                  className="size-5 fill-warning text-warning"
                  aria-hidden="true"
                />
                <span className="text-lg font-semibold">{worker.rating}</span>
                <span className="text-sm text-muted-foreground">
                  / 5 rating
                </span>
                <span className="text-sm text-muted-foreground">
                  ({worker.completedJobs} jobs)
                </span>
                {worker.emergencyAvailable ? (
                  <Badge variant="warning" className="gap-1">
                    <Siren className="size-3" aria-hidden="true" />
                    Emergency available
                  </Badge>
                ) : null}
              </div>
            </div>
          </div>

          {/* Skills */}
          <Card>
            <CardHeader>
              <CardTitle>Services offered</CardTitle>
              <CardDescription>
                Category-specific sub-services this worker specializes in
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {worker.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
                {category?.subServices
                  .filter((s) => !worker.skills.includes(s.label))
                  .map((s) => (
                    <Badge key={s.id} variant="outline">
                      {s.label}
                    </Badge>
                  ))}
              </div>
            </CardContent>
          </Card>

          {/* Pricing */}
          <Card>
            <CardHeader>
              <CardTitle>Pricing</CardTitle>
              <CardDescription>
                Flexible pricing based on the job requirements
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between rounded-lg border bg-muted/30 p-4">
                <div>
                  <div className="text-sm text-muted-foreground">
                    Starting price
                  </div>
                  <div className="text-2xl font-semibold text-primary">
                    {formatCurrency(worker.startingPrice)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">
                    Visit charge
                  </div>
                  <div className="text-lg font-medium">
                    {worker.visitCharge
                      ? formatCurrency(worker.visitCharge)
                      : "Free"}
                  </div>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border bg-background p-4">
                  <div className="text-sm text-muted-foreground">
                    Price range
                  </div>
                  <div className="mt-1 font-medium">
                    {formatCurrency(worker.priceRange.min)} -{" "}
                    {formatCurrency(worker.priceRange.max)}
                  </div>
                </div>
                <div className="rounded-lg border bg-background p-4">
                  <div className="text-sm text-muted-foreground">
                    Pricing type
                  </div>
                  <div className="mt-1 font-medium">
                    {worker.pricingType === "inspection"
                      ? "Inspection required"
                      : "Custom pricing"}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-warning/30 bg-warning/10 p-3 text-sm text-warning-foreground">
                <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
                {worker.pricingNote}
              </div>
            </CardContent>
          </Card>

          {/* Work gallery */}
          <Card>
            <CardHeader>
              <CardTitle>Work gallery</CardTitle>
              <CardDescription>
                Recent work samples and category-ready proof
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2">
                {worker.gallery.map((image, index) => (
                  <div
                    key={`${image}-${index}`}
                    className="overflow-hidden rounded-lg border bg-muted"
                  >
                    <Image
                      src={image}
                      alt={`${worker.trade} work sample ${index + 1}`}
                      width={640}
                      height={480}
                      unoptimized
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Reviews */}
          <Card>
            <CardHeader>
              <CardTitle>Reviews</CardTitle>
              <CardDescription>Customer feedback and ratings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {worker.reviews.map((review) => (
                  <div
                    key={review.id}
                    className="rounded-lg border bg-muted/30 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-medium">{review.customerName}</div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          {review.date}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-sm font-medium">
                        <Star
                          className="size-4 fill-warning text-warning"
                          aria-hidden="true"
                        />
                        {review.rating}
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">
                      {review.comment}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column - Sticky CTA */}
        <div className="order-first space-y-4 lg:sticky lg:top-24 lg:order-none lg:self-start">
          <Card>
            <CardContent className="space-y-4 p-5">
              <div className="text-center">
                <div className="text-sm text-muted-foreground">Starts from</div>
                <div className="text-3xl font-semibold text-primary">
                  {formatCurrency(worker.startingPrice)}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {worker.pricingType === "inspection"
                    ? "Inspection required"
                    : "Custom pricing supported"}
                </div>
              </div>
              <Button asChild className="min-h-11 w-full" size="lg">
                <Link href={`/workers/${worker.id}/request?category=${worker.categorySlug}&service=${worker.skills[0]}`}>
                  Send Request
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                variant="outline"
                className="min-h-11 w-full gap-1"
                size="lg"
              >
                <Phone className="size-4" aria-hidden="true" />
                Call worker
              </Button>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="size-3.5" aria-hidden="true" />
                  Verified background check
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="size-3.5" aria-hidden="true" />
                  Usually responds in {worker.responseTime}
                </div>
                <div className="flex items-center gap-1.5">
                  <GalleryHorizontalEnd
                    className="size-3.5"
                    aria-hidden="true"
                  />
                  {worker.gallery.length} gallery samples
                </div>
              </div>
            </CardContent>
          </Card>

          {category ? (
            <Card>
              <CardContent className="p-5">
                <h3 className="text-sm font-medium">Category</h3>
                <div className="mt-2 flex items-center gap-2">
                  <category.icon
                    className="size-4 text-primary"
                    aria-hidden="true"
                  />
                  <span>{category.title}</span>
                </div>
                <div className="mt-3 text-xs text-muted-foreground">
                  {category.subServices.length} services available
                </div>
              </CardContent>
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  )
}
