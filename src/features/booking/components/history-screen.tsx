"use client"

import * as React from "react"
import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  Filter,
  Loader2,
  AlertCircle,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookingRequestCard } from "@/features/booking/components/booking-request-card"
import { useAuthSession } from "@/features/auth/hooks"
import { routes } from "@/lib/routes"
import type { BookingRequest } from "@/types"

type RequestStatus = "all" | "pending" | "accepted" | "completed" | "cancelled" | "rejected"

export function HistoryScreen() {
  const { t } = useTranslation()
  const { user, isAuthenticated } = useAuthSession()
  const [requests, setRequests] = React.useState<BookingRequest[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [statusFilter, setStatusFilter] = React.useState<RequestStatus>("all")

  const userRole = user?.user_metadata?.role || "customer"

  async function fetchRequests() {
    if (!isAuthenticated || !user) return

    setLoading(true)
    setError(null)

    try {
      const params = new URLSearchParams({
        role: userRole,
        ...(statusFilter !== "all" && { status: statusFilter }),
      })

      const response = await fetch(`/api/booking-requests?${params}`)
      
      if (!response.ok) {
        throw new Error("Failed to fetch requests")
      }

      const result = await response.json()
      setRequests(result.data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => {
    fetchRequests()
  }, [isAuthenticated, user, statusFilter])

  function handleRequestUpdate(updatedRequest: BookingRequest) {
    setRequests((prev) =>
      prev.map((req) => (req.id === updatedRequest.id ? updatedRequest : req))
    )
  }

  const statusOptions: { value: RequestStatus; label: string; count: number }[] = [
    { value: "all", label: "All Requests", count: requests.length },
    { value: "pending", label: "Pending", count: requests.filter(r => r.status === "pending").length },
    { value: "accepted", label: "Accepted", count: requests.filter(r => r.status === "accepted").length },
    { value: "completed", label: "Completed", count: requests.filter(r => r.status === "completed").length },
    { value: "cancelled", label: "Cancelled", count: requests.filter(r => r.status === "cancelled").length },
    { value: "rejected", label: "Rejected", count: requests.filter(r => r.status === "rejected").length },
  ]

  if (!isAuthenticated) {
    return (
      <div className="mx-auto flex min-h-[60vh] w-full max-w-md items-center justify-center px-4">
        <div className="text-center">
          <AlertCircle className="mx-auto size-12 text-muted-foreground" />
          <h1 className="mt-4 text-xl font-semibold">Authentication Required</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Please sign in to view your booking history.
          </p>
          <Button asChild className="mt-4">
            <a href={routes.login}>Sign In</a>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-svh bg-background">
      <div className="mx-auto w-full max-w-md px-4 py-5 md:max-w-3xl md:py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild className="min-h-10 gap-1">
              <a href={routes.profile}>
                <ArrowLeft className="size-4" />
                Back
              </a>
            </Button>
            <div>
              <p className="text-sm font-medium text-primary">
                Booking History
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-normal">
                Your Requests
              </h1>
            </div>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Track your booking requests and their status.
          </p>
        </motion.div>

        {/* Status filter */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="flex items-center gap-2 mb-3">
            <Filter className="size-4 text-muted-foreground" />
            <span className="text-sm font-medium">Filter by Status</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {statusOptions.map((option) => (
              <Button
                key={option.value}
                variant={statusFilter === option.value ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter(option.value)}
                className="min-h-8 gap-1"
              >
                {option.label}
                {option.count > 0 && (
                  <Badge variant="secondary" className="h-5 px-1.5 text-xs">
                    {option.count}
                  </Badge>
                )}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Requests list */}
        <div className="space-y-4">
          {loading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-center py-12"
            >
              <Loader2 className="size-8 animate-spin text-muted-foreground" />
            </motion.div>
          ) : error ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-12 text-center"
            >
              <AlertCircle className="size-12 text-destructive" />
              <h3 className="mt-4 text-lg font-medium">Error</h3>
              <p className="mt-2 text-sm text-muted-foreground">{error}</p>
              <Button onClick={fetchRequests} className="mt-4">
                Retry
              </Button>
            </motion.div>
          ) : requests.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-12 text-center"
            >
              <AlertCircle className="size-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-medium">
                {statusFilter === "all" 
                  ? "No booking requests yet" 
                  : `No ${statusFilter} requests`
                }
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {statusFilter === "all" 
                  ? "Your booking requests will appear here once you start booking workers." 
                  : `You don't have any ${statusFilter} requests.`
                }
              </p>
              {statusFilter !== "all" && (
                <Button 
                  variant="outline" 
                  onClick={() => setStatusFilter("all")}
                  className="mt-4"
                >
                  Show All Requests
                </Button>
              )}
            </motion.div>
          ) : (
            <div className="space-y-4">
              {requests.map((request, index) => (
                <motion.div
                  key={request.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                >
                  <BookingRequestCard
                    request={request}
                    userRole={userRole}
                    onUpdate={handleRequestUpdate}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
