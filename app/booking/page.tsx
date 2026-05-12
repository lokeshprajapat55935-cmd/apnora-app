"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Camera,
  MapPin,
  Calendar,
  Clock,
  AlertCircle,
  Loader2,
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
import { Input } from "@/components/ui/input"
import { routes } from "@/lib/routes"
import { formatCurrency } from "@/lib/format"
import { SERVICE_CATEGORIES } from "@/features/services/data/categories"
import {
  getCategoryBySlug,
  getSubServiceById,
  isServiceCategorySlug,
} from "@/features/services/data/categories"
import { getBookingNotificationTitle } from "@/features/marketplace/data/landing"
import type { ServiceCategorySlug } from "@/features/services/types"

type BookingStep = "category" | "service" | "details" | "confirm"

export default function BookingPage() {
  const searchParams = useSearchParams()
  const preselectedCategoryParam = searchParams.get("category")
  const preselectedServiceParam = searchParams.get("service")
  const preselectedCategory = isServiceCategorySlug(preselectedCategoryParam)
    ? preselectedCategoryParam
    : null
  const preselectedSubService =
    preselectedCategory &&
    preselectedServiceParam &&
    getSubServiceById(preselectedCategory, preselectedServiceParam)
      ? preselectedServiceParam
      : null

  const [step, setStep] = React.useState<BookingStep>(
    preselectedSubService
      ? "details"
      : preselectedCategory
        ? "service"
        : "category"
  )
  const [selectedCategory, setSelectedCategory] =
    React.useState<ServiceCategorySlug | null>(preselectedCategory)
  const [selectedSubService, setSelectedSubService] = React.useState<
    string | null
  >(preselectedSubService)
  const [description, setDescription] = React.useState("")
  const [address, setAddress] = React.useState("")
  const [preferredDate, setPreferredDate] = React.useState("")
  const [preferredTime, setPreferredTime] = React.useState("")
  const [imageFile, setImageFile] = React.useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [submitted, setSubmitted] = React.useState(false)

  const category = selectedCategory ? getCategoryBySlug(selectedCategory) : null
  const subService =
    category && selectedSubService
      ? category.subServices.find((s) => s.id === selectedSubService)
      : null
  const notificationTitle =
    category && getBookingNotificationTitle("booking_received", category.slug)

  const steps: { key: BookingStep; label: string }[] = [
    { key: "category", label: "Category" },
    { key: "service", label: "Service" },
    { key: "details", label: "Details" },
    { key: "confirm", label: "Confirm" },
  ]

  function handleCategorySelect(slug: ServiceCategorySlug) {
    setSelectedCategory(slug)
    setSelectedSubService(null)
    setStep("service")
  }

  function handleSubServiceSelect(id: string) {
    setSelectedSubService(id)
    setStep("details")
  }

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null
    setImageFile(file)
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setSubmitted(true)
    setStep("confirm")
  }

  if (submitted && step === "confirm") {
    return (
      <div className="mx-auto flex min-h-[70svh] w-full max-w-md items-center justify-center px-4 py-6 md:max-w-2xl md:py-12">
        <Card className="mx-auto max-w-lg">
          <CardContent className="space-y-6 p-8 text-center">
            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-success/10">
              <CheckCircle2
                className="size-8 text-success"
                aria-hidden="true"
              />
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-normal">
                Booking request sent!
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Your {category?.shortTitle} request for{" "}
                <strong>{subService?.label}</strong> has been sent to verified
                workers. You will be notified when a worker accepts.
              </p>
              {notificationTitle ? (
                <p className="mt-2 text-xs text-muted-foreground">
                  Worker notification: &quot;{notificationTitle}&quot;
                </p>
              ) : null}
            </div>
            <div className="rounded-lg border bg-muted/30 p-4 text-left text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Category</span>
                <span className="font-medium">{category?.title}</span>
              </div>
              <div className="mt-2 flex justify-between">
                <span className="text-muted-foreground">Service</span>
                <span className="font-medium">{subService?.label}</span>
              </div>
              <div className="mt-2 flex justify-between">
                <span className="text-muted-foreground">Visit charge</span>
                <span className="font-medium">
                  {category?.visitCharge
                    ? formatCurrency(category.visitCharge)
                    : "Free"}
                </span>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Button asChild className="min-h-11">
                <Link href={routes.dashboard}>Go to dashboard</Link>
              </Button>
              <Button variant="outline" asChild className="min-h-11">
                <Link href={routes.home}>Back to home</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-md px-4 py-5 md:max-w-2xl md:py-10">
      <div className="mx-auto">
        <div className="mb-6">
          <p className="text-sm font-medium text-primary">Book a service</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-normal md:text-4xl">
            Tell us what you need
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Select a category, choose a service, and describe your issue.
          </p>
        </div>

        {/* Step indicator */}
        <div className="sticky top-0 z-20 -mx-4 mb-6 flex items-center justify-between border-b bg-background/95 px-4 py-3 backdrop-blur-xl md:static md:mx-0 md:border-b-0 md:bg-transparent md:px-0 md:py-0">
          {steps.map((s, i) => {
            const isActive = s.key === step
            const isPast = steps.findIndex((x) => x.key === step) > i
            return (
              <div key={s.key} className="flex flex-1 items-center">
                <div className="flex flex-col items-center gap-1">
                  <div
                    className={`flex size-9 items-center justify-center rounded-full text-xs font-medium ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : isPast
                          ? "bg-success text-success-foreground"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {isPast ? (
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                    ) : (
                      i + 1
                    )}
                  </div>
                  <span
                    className={`text-xs ${
                      isActive
                        ? "font-medium text-foreground"
                        : "text-muted-foreground"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {i < steps.length - 1 ? (
                  <div
                    className={`mx-2 h-px flex-1 ${
                      isPast ? "bg-success" : "bg-border"
                    }`}
                  />
                ) : null}
              </div>
            )
          })}
        </div>

        {/* Step content */}
        {step === "category" && (
          <Card>
            <CardHeader>
              <CardTitle>Select a category</CardTitle>
              <CardDescription>
                Choose the type of professional you need
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              {SERVICE_CATEGORIES.map((cat) => {
                const Icon = cat.icon
                const isSelected = selectedCategory === cat.slug
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => handleCategorySelect(cat.slug)}
                    className={`overflow-hidden rounded-lg border text-left transition-all hover:-translate-y-0.5 hover:border-primary/50 focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none active:translate-y-0 ${
                      isSelected
                        ? "border-primary bg-primary/5"
                        : "bg-background"
                    }`}
                  >
                    <div className="relative aspect-[16/10] bg-muted">
                      <Image
                        src={cat.image}
                        alt={`${cat.title} category`}
                        fill
                        unoptimized
                        sizes="(min-width: 768px) 320px, 100vw"
                        className="object-cover"
                      />
                      <div className="absolute top-3 left-3 flex size-9 items-center justify-center rounded-md border bg-background/90 shadow-sm backdrop-blur">
                        <Icon
                          className="size-4 text-primary"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="font-medium">{cat.title}</div>
                      <div className="mt-0.5 text-xs text-muted-foreground">
                        {cat.subServices.length} services
                      </div>
                    </div>
                  </button>
                )
              })}
            </CardContent>
          </Card>
        )}

        {step === "service" && category && (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="min-h-10 gap-1"
                  onClick={() => setStep("category")}
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Back
                </Button>
              </div>
              <CardTitle>Choose a service</CardTitle>
              <CardDescription>
                Select the specific service under {category.title}
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              {category.subServices.map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => handleSubServiceSelect(sub.id)}
                  className="flex min-h-24 flex-col items-start gap-1 rounded-lg border p-4 text-left transition-all hover:border-primary/50 focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none"
                >
                  <div className="font-medium">{sub.label}</div>
                  {sub.description ? (
                    <div className="text-xs text-muted-foreground">
                      {sub.description}
                    </div>
                  ) : null}
                </button>
              ))}
            </CardContent>
          </Card>
        )}

        {step === "details" && category && subService && (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="min-h-10 gap-1"
                  onClick={() => setStep("service")}
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Back
                </Button>
              </div>
              <CardTitle>Job details</CardTitle>
              <CardDescription>
                Describe your issue and provide your address
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="rounded-lg border bg-muted/30 p-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{category.title}</Badge>
                    <ArrowRight
                      className="size-3 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Badge variant="outline">{subService.label}</Badge>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="description" className="text-sm font-medium">
                    Describe the issue
                  </label>
                  <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="What's the problem? e.g., AC not cooling, pipe leaking under sink..."
                    className="flex min-h-[100px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="address" className="text-sm font-medium">
                    Address
                  </label>
                  <div className="relative">
                    <MapPin
                      className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      id="address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Enter your full address"
                      className="pl-9"
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="date" className="text-sm font-medium">
                      Preferred date
                    </label>
                    <div className="relative">
                      <Calendar
                        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <Input
                        id="date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="pl-9"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="time" className="text-sm font-medium">
                      Preferred time
                    </label>
                    <div className="relative">
                      <Clock
                        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <Input
                        id="time"
                        type="time"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="pl-9"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="image" className="text-sm font-medium">
                    Upload image (optional)
                  </label>
                  <div className="relative">
                    <Camera
                      className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      id="image"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="pl-9 file:mr-2 file:ml-2 file:rounded file:border-0 file:bg-primary file:px-2 file:py-1 file:text-xs file:text-primary-foreground"
                    />
                  </div>
                  {imageFile ? (
                    <p className="text-xs text-muted-foreground">
                      Selected: {imageFile.name}
                    </p>
                  ) : null}
                </div>

                <div className="flex items-center gap-2 rounded-lg border border-warning/30 bg-warning/10 p-3 text-sm text-warning-foreground">
                  <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                  <span>
                    Visit charge:{" "}
                    <strong>
                      {category.visitCharge
                        ? formatCurrency(category.visitCharge)
                        : "Free"}
                    </strong>
                    . Final price after inspection.
                  </span>
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <Loader2
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                  ) : null}
                  Send booking request
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
