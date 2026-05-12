"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Search,
} from "lucide-react"
import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"

import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { routes } from "@/lib/routes"
import { formatCurrency } from "@/lib/format"
import { getCategoryBySlug } from "@/features/services/data/categories"

type HistoryItem = {
  id: string
  date: string
  category: string
  service: string
  location: string
  amount: number
  status: "completed" | "cancelled" | "pending"
  worker: string
}

export function HistoryScreen() {
  const { t } = useTranslation()
  const [searchQuery, setSearchQuery] = React.useState("")

  // Sample history data
  const historyData: HistoryItem[] = [
    {
      id: "1",
      date: "2026-05-10",
      category: "ac-cooler-fan-tv-repair",
      service: "AC Repair",
      location: "Sector 12, Delhi",
      amount: 450,
      status: "completed",
      worker: "Rajesh Kumar",
    },
    {
      id: "2",
      date: "2026-05-05",
      category: "plumber",
      service: "Plumbing Repair",
      location: "Sector 8, Delhi",
      amount: 299,
      status: "completed",
      worker: "Vikram Singh",
    },
    {
      id: "3",
      date: "2026-04-28",
      category: "electrician",
      service: "Electrical Work",
      location: "Sector 15, Delhi",
      amount: 350,
      status: "completed",
      worker: "Amit Patel",
    },
    {
      id: "4",
      date: "2026-04-20",
      category: "plumber",
      service: "Tap Replacement",
      location: "Sector 9, Delhi",
      amount: 150,
      status: "cancelled",
      worker: "Not Assigned",
    },
    {
      id: "5",
      date: "2026-04-15",
      category: "carpenter",
      service: "Furniture Repair",
      location: "Sector 10, Delhi",
      amount: 500,
      status: "completed",
      worker: "Suresh Kumar",
    },
    {
      id: "6",
      date: "2026-04-08",
      category: "ac-cooler-fan-tv-repair",
      service: "Fan Repair",
      location: "Sector 5, Delhi",
      amount: 200,
      status: "completed",
      worker: "Rohit Verma",
    },
  ]

  const filteredHistory = historyData.filter(
    (item) =>
      item.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.worker.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="size-5 text-success" />
      case "cancelled":
        return <XCircle className="size-5 text-destructive" />
      case "pending":
        return <AlertCircle className="size-5 text-warning" />
      default:
        return <Calendar className="size-5 text-muted-foreground" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge variant="success">Completed</Badge>
      case "cancelled":
        return <Badge variant="secondary">Cancelled</Badge>
      case "pending":
        return <Badge variant="warning">Pending</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    const now = new Date()
    const daysAgo = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))

    if (daysAgo === 0) return "Today"
    if (daysAgo === 1) return "Yesterday"
    if (daysAgo < 7) return `${daysAgo} days ago`
    if (daysAgo < 30) return `${Math.floor(daysAgo / 7)} weeks ago`
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <main className="min-h-svh bg-background">
      <div className="mx-auto w-full max-w-md px-4 py-5 md:max-w-3xl md:py-8">
        {/* Header */}
        <header className="mb-6 flex items-center gap-3">
          <Link
            href={routes.profile}
            className="inline-flex items-center justify-center rounded-lg border p-2 transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:outline-none"
          >
            <ArrowLeft className="size-5" aria-hidden="true" />
            <span className="sr-only">Back to profile</span>
          </Link>
          <div>
            <h1 className="text-xl font-semibold">Booking History</h1>
            <p className="text-sm text-muted-foreground">
              Your previous bookings and activities
            </p>
          </div>
        </header>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by service, location, or worker..."
              className="pl-9 min-h-11"
            />
          </div>
        </motion.div>

        {/* History Items */}
        <div className="space-y-3">
          {filteredHistory.length > 0 ? (
            filteredHistory.map((item, index) => {
              const category = getCategoryBySlug(item.category)
              const Icon = category?.icon || Calendar

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="overflow-hidden hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        {/* Icon */}
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          <Icon className="size-6 text-primary" aria-hidden="true" />
                        </div>

                        {/* Content */}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="font-semibold">{item.service}</h3>
                              <p className="mt-0.5 text-xs text-muted-foreground">
                                {item.worker}
                              </p>
                            </div>
                            {getStatusBadge(item.status)}
                          </div>

                          {/* Details */}
                          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="size-3" aria-hidden="true" />
                              {formatDate(item.date)}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="size-3" aria-hidden="true" />
                              {item.location}
                            </span>
                            <span className="font-medium text-foreground">
                              {formatCurrency(item.amount)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-lg border border-dashed bg-card p-8 text-center"
            >
              <Calendar className="mx-auto size-12 text-muted-foreground/50 mb-3" />
              <h3 className="text-sm font-medium">No history found</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {searchQuery ? "Try a different search" : "Your booking history will appear here"}
              </p>
            </motion.div>
          )}
        </div>

        {/* Summary */}
        {filteredHistory.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="mt-8 rounded-lg border bg-card p-5 shadow-sm shadow-foreground/5"
          >
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-semibold text-success">
                  {historyData.filter((h) => h.status === "completed").length}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">Completed</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-semibold text-destructive">
                  {historyData.filter((h) => h.status === "cancelled").length}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">Cancelled</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-semibold">
                  {formatCurrency(
                    historyData
                      .filter((h) => h.status === "completed")
                      .reduce((sum, h) => sum + h.amount, 0)
                  )}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">Total Spent</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </main>
  )
}
