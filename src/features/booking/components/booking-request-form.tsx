"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"
import {
  ArrowRight,
  ArrowLeft,
  Camera,
  MapPin,
  Calendar,
  Clock,
  AlertCircle,
  Loader2,
  CheckCircle2,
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
import { Textarea } from "@/components/ui/textarea"
import { routes } from "@/lib/routes"
import { formatCurrency } from "@/lib/format"
import { getCategoryBySlug } from "@/features/services/data/categories"
import type { ServiceCategorySlug, WorkerProfile } from "@/types"

interface BookingRequestFormProps {
  worker: WorkerProfile
  categorySlug: ServiceCategorySlug
  subServiceId: string
}

type BookingStep = "details" | "confirm"

export function BookingRequestForm({
  worker,
  categorySlug,
  subServiceId,
}: BookingRequestFormProps) {
  const { t } = useTranslation()
  const router = useRouter()
  const [step, setStep] = React.useState<BookingStep>("details")
  const [description, setDescription] = React.useState("")
  const [address, setAddress] = React.useState("")
  const [preferredDate, setPreferredDate] = React.useState("")
  const [preferredTime, setPreferredTime] = React.useState("")
  const [imageFile, setImageFile] = React.useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [submitted, setSubmitted] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  const category = getCategoryBySlug(categorySlug)
  const subService = category?.subServices.find((s) => s.id === subServiceId)

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null
    setImageFile(file)
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    setError(null)

    if (!description.trim() || !address.trim()) {
      setError(t("booking.validation.required"))
      return
    }

    setIsSubmitting(true)

    try {
      const formData = new FormData()
      formData.append("workerId", worker.id)
      formData.append("categorySlug", categorySlug)
      formData.append("subServiceId", subServiceId)
      formData.append("description", description)
      formData.append("address", address)
      
      if (preferredDate) {
        formData.append("preferredDate", preferredDate)
      }
      if (preferredTime) {
        formData.append("preferredTime", preferredTime)
      }
      if (imageFile) {
        formData.append("image", imageFile)
      }

      const response = await fetch("/api/booking-requests", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || t("booking.error.failed"))
      }

      setSubmitted(true)
      setStep("confirm")
    } catch (err) {
      setError(err instanceof Error ? err.message : t("booking.error.failed"))
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted && step === "confirm") {
    return (
      <div className="mx-auto flex min-h-[70svh] w-full max-w-md items-center justify-center px-4 py-6 md:max-w-2xl md:py-12">
        <Card className="mx-auto max-w-lg">
          <CardContent className="space-y-6 p-8 text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mx-auto flex size-16 items-center justify-center rounded-full bg-success/10"
            >
              <CheckCircle2
                className="size-8 text-success"
                aria-hidden="true"
              />
            </motion.div>
            <div>
              <h1 className="text-2xl font-semibold tracking-normal">
                {t("booking.requestSent.title")}
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                {t("booking.requestSent.description", { workerName: worker.name })}
              </p>
            </div>
            <div className="rounded-lg border bg-muted/30 p-4 text-left text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t("booking.worker")}</span>
                <span className="font-medium">{worker.name}</span>
              </div>
              <div className="mt-2 flex justify-between">
                <span className="text-muted-foreground">{t("booking.service")}</span>
                <span className="font-medium">{subService?.label}</span>
              </div>
              <div className="mt-2 flex justify-between">
                <span className="text-muted-foreground">{t("booking.visitCharge")}</span>
                <span className="font-medium">
                  {category?.visitCharge
                    ? formatCurrency(category.visitCharge)
                    : t("booking.free")}
                </span>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Button asChild className="min-h-11">
                <Link href={routes.profileHistory}>{t("booking.viewRequests")}</Link>
              </Button>
              <Button variant="outline" asChild className="min-h-11">
                <Link href={routes.workerDetail(worker.id)}>{t("booking.backToProfile")}</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-md px-4 py-5 md:max-w-2xl md:py-10">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        {/* Header */}
        <div className="mb-6">
          <p className="text-sm font-medium text-primary">
            {t("booking.request.title")}
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-normal md:text-4xl">
            {t("booking.request.heading", { workerName: worker.name })}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {t("booking.request.description")}
          </p>
        </div>

        {/* Service summary */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{category?.title}</Badge>
              <ArrowRight className="size-3 text-muted-foreground" />
              <Badge variant="outline">{subService?.label}</Badge>
            </div>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{t("booking.worker")}</span>
              <span className="font-medium">{worker.name}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{t("booking.visitCharge")}</span>
              <span className="font-medium">
                {category?.visitCharge
                  ? formatCurrency(category.visitCharge)
                  : t("booking.free")}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Request form */}
        <Card>
          <CardHeader>
            <CardTitle>{t("booking.details.title")}</CardTitle>
            <CardDescription>{t("booking.details.description")}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="description" className="text-sm font-medium">
                  {t("booking.details.issue")}
                </label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={t("booking.details.issuePlaceholder")}
                  className="min-h-[100px]"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="address" className="text-sm font-medium">
                  {t("booking.details.address")}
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
                    placeholder={t("booking.details.addressPlaceholder")}
                    className="pl-9"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="date" className="text-sm font-medium">
                    {t("booking.details.preferredDate")}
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
                    {t("booking.details.preferredTime")}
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
                  {t("booking.details.image")}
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
                    {t("booking.details.imageSelected", { fileName: imageFile.name })}
                  </p>
                ) : null}
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive-foreground">
                  <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex items-center gap-2 rounded-lg border border-warning/30 bg-warning/10 p-3 text-sm text-warning-foreground">
                <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                <span>
                  {t("booking.details.pricingNote", {
                    visitCharge: category?.visitCharge
                      ? formatCurrency(category.visitCharge)
                      : t("booking.free"),
                  })}
                </span>
              </div>

              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                ) : null}
                {t("booking.details.submit")}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
