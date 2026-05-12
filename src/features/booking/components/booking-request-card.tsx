"use client"

import * as React from "react"
import Link from "next/link"
import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Phone,
  MapPin,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Loader2,
  Eye,
  EyeOff,
  Copy,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { routes } from "@/lib/routes"
import { formatCurrency } from "@/lib/format"
import type { BookingRequest } from "@/types"

interface BookingRequestCardProps {
  request: BookingRequest
  userRole: "client" | "worker"
  onUpdate?: (updatedRequest: BookingRequest) => void
}

export function BookingRequestCard({
  request,
  userRole,
  onUpdate,
}: BookingRequestCardProps) {
  const { t } = useTranslation()
  const [isUpdating, setIsUpdating] = React.useState(false)
  const [copiedNumber, setCopiedNumber] = React.useState<string | null>(null)

  const isClient = userRole === "client"
  const isWorker = userRole === "worker"
  const canAcceptReject = isWorker && request.status === "pending"
  const canComplete = isWorker && request.status === "accepted"
  const canCancel = isClient && request.status === "pending"
  const contactUnlocked = request.contactUnlocked

  const statusConfig = {
    pending: {
      color: "warning" as const,
      icon: AlertCircle,
      label: t("booking.status.pending"),
    },
    accepted: {
      color: "success" as const,
      icon: CheckCircle2,
      label: t("booking.status.accepted"),
    },
    rejected: {
      color: "destructive" as const,
      icon: XCircle,
      label: t("booking.status.rejected"),
    },
    completed: {
      color: "success" as const,
      icon: CheckCircle2,
      label: t("booking.status.completed"),
    },
    cancelled: {
      color: "secondary" as const,
      icon: XCircle,
      label: t("booking.status.cancelled"),
    },
  }

  const currentStatus = statusConfig[request.status]
  const StatusIcon = currentStatus.icon

  async function handleAction(action: string) {
    setIsUpdating(true)

    try {
      const response = await fetch(`/api/booking-requests/${request.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ action }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Action failed")
      }

      const result = await response.json()
      if (result.data && onUpdate) {
        onUpdate(result.data)
      }
    } catch (error) {
      console.error("Action failed:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  async function handleUnlockContact() {
    setIsUpdating(true)

    try {
      const response = await fetch(`/api/booking-requests/${request.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ action: "unlock_contact" }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to unlock contact")
      }

      const result = await response.json()
      if (result.success && onUpdate) {
        // Refetch the request to get updated contact info
        const detailResponse = await fetch(`/api/booking-requests/${request.id}`)
        if (detailResponse.ok) {
          const detailResult = await detailResponse.json()
          onUpdate(detailResult.data)
        }
      }
    } catch (error) {
      console.error("Unlock contact failed:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  async function copyToClipboard(text: string, type: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedNumber(type)
      setTimeout(() => setCopiedNumber(null), 2000)
    } catch (error) {
      console.error("Failed to copy:", error)
    }
  }

  const phoneNumber = isClient ? request.workerPhone : request.clientPhone
  const otherPerson = isClient ? request.worker : request.client

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="gap-1">
                  <StatusIcon className="size-3" />
                  {currentStatus.label}
                </Badge>
                <Badge variant="outline">
                  {request.category?.shortTitle}
                </Badge>
              </div>
              <CardTitle className="text-lg">
                {request.subService?.label}
              </CardTitle>
            </div>
            <div className="text-right text-sm text-muted-foreground">
              {new Date(request.createdAt).toLocaleDateString()}
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Service details */}
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{t("booking.issue")}</p>
            <p className="text-sm">{request.description}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="size-4 text-muted-foreground" />
              <span className="truncate">{request.address}</span>
            </div>
            {request.preferredDate && (
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="size-4 text-muted-foreground" />
                <span>{new Date(request.preferredDate).toLocaleDateString()}</span>
              </div>
            )}
            {request.preferredTime && (
              <div className="flex items-center gap-2 text-sm">
                <Clock className="size-4 text-muted-foreground" />
                <span>{request.preferredTime}</span>
              </div>
            )}
            {request.category?.visitCharge && (
              <div className="text-sm">
                {t("booking.visitCharge")}:{" "}
                <span className="font-medium">
                  {formatCurrency(request.category.visitCharge)}
                </span>
              </div>
            )}
          </div>

          {/* Contact information section */}
          {(contactUnlocked || request.status === "accepted") && (
            <div className="rounded-lg border bg-muted/30 p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-sm">
                  {t("booking.contact.title")}
                </h4>
                <div className="flex items-center gap-1 text-xs text-success-foreground">
                  <Eye className="size-3" />
                  {t("booking.contact.unlocked")}
                </div>
              </div>
              
              {phoneNumber ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Phone className="size-4 text-muted-foreground" />
                      <span className="font-mono text-sm">{phoneNumber}</span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(phoneNumber, "phone")}
                      className="min-h-8 gap-1"
                    >
                      {copiedNumber === "phone" ? (
                        <CheckCircle2 className="size-3" />
                      ) : (
                        <Copy className="size-3" />
                      )}
                      {copiedNumber === "phone" ? t("common.copied") : t("common.copy")}
                    </Button>
                  </div>
                  <Button
                    asChild
                    className="w-full min-h-9 gap-1"
                    size="sm"
                  >
                    <a href={`tel:${phoneNumber}`}>
                      <Phone className="size-4" />
                      {t("booking.contact.callNow")}
                    </a>
                  </Button>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <EyeOff className="size-3" />
                    {t("booking.contact.hidden")}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleUnlockContact}
                    disabled={isUpdating}
                    className="min-h-8"
                  >
                    {isUpdating ? (
                      <Loader2 className="size-3 animate-spin" />
                    ) : (
                      t("booking.contact.unlock")
                    )}
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-wrap gap-2">
            {canAcceptReject && (
              <>
                <Button
                  onClick={() => handleAction("accept")}
                  disabled={isUpdating}
                  className="min-h-9 gap-1"
                  size="sm"
                >
                  {isUpdating ? (
                    <Loader2 className="size-3 animate-spin" />
                  ) : (
                    <CheckCircle2 className="size-3" />
                  )}
                  {t("booking.actions.accept")}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleAction("reject")}
                  disabled={isUpdating}
                  className="min-h-9 gap-1"
                  size="sm"
                >
                  {isUpdating ? (
                    <Loader2 className="size-3 animate-spin" />
                  ) : (
                    <XCircle className="size-3" />
                  )}
                  {t("booking.actions.reject")}
                </Button>
              </>
            )}

            {canComplete && (
              <Button
                onClick={() => handleAction("complete")}
                disabled={isUpdating}
                className="min-h-9 gap-1"
                size="sm"
              >
                {isUpdating ? (
                  <Loader2 className="size-3 animate-spin" />
                ) : (
                  <CheckCircle2 className="size-3" />
                )}
                {t("booking.actions.complete")}
              </Button>
            )}

            {canCancel && (
              <Button
                variant="outline"
                onClick={() => handleAction("cancel")}
                disabled={isUpdating}
                className="min-h-9 gap-1"
                size="sm"
              >
                {isUpdating ? (
                  <Loader2 className="size-3 animate-spin" />
                ) : (
                  <XCircle className="size-3" />
                )}
                {t("booking.actions.cancel")}
              </Button>
            )}

            <Button
              variant="ghost"
              asChild
              className="min-h-9 gap-1"
              size="sm"
            >
              <Link href={`${routes.workerDetail(request.workerId)}?request=${request.id}`}>
                <Eye className="size-3" />
                {t("booking.actions.viewDetails")}
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
