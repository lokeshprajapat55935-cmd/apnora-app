"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Bell,
  BookOpen,
  Gift,
  Zap,
  Trash2,
  ToggleRight,
  ToggleLeft,
} from "lucide-react"
import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { routes } from "@/lib/routes"

import { cn } from "@/lib/utils"

type Notification = {
  id: string
  type: "booking" | "offer" | "update"
  title: string
  message: string
  timestamp: string
  read: boolean
  icon: typeof Bell
}

export function NotificationsScreen() {
  const { t } = useTranslation()
  const [notifications, setNotifications] = React.useState<Notification[]>([
    {
      id: "1",
      type: "booking",
      title: "Booking Confirmed",
      message: "Your AC repair booking is confirmed for tomorrow at 10 AM",
      timestamp: "2 hours ago",
      read: false,
      icon: BookOpen,
    },
    {
      id: "2",
      type: "offer",
      title: "Special Offer",
      message: "Get 20% off on your next booking with code SUMMER20",
      timestamp: "1 day ago",
      read: false,
      icon: Gift,
    },
    {
      id: "3",
      type: "update",
      title: "App Update Available",
      message: "New features and improvements are now available",
      timestamp: "3 days ago",
      read: true,
      icon: Zap,
    },
    {
      id: "4",
      type: "booking",
      title: "Work Completed",
      message: "Your electrician has completed the job. Please review",
      timestamp: "1 week ago",
      read: true,
      icon: BookOpen,
    },
  ])

  const [enableNotifications, setEnableNotifications] = React.useState(true)
  const unreadCount = notifications.filter((n) => !n.read).length

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }

  const handleDelete = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const handleClearAll = () => {
    setNotifications([])
  }

  return (
    <main className="min-h-svh bg-background">
      <div className="mx-auto w-full max-w-md px-4 py-5 md:max-w-3xl md:py-8">
        {/* Header */}
        <header className="mb-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href={routes.profile}
              className="inline-flex items-center justify-center rounded-lg border p-2 transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:outline-none"
            >
              <ArrowLeft className="size-5" aria-hidden="true" />
              <span className="sr-only">Back to profile</span>
            </Link>
            <div>
              <h1 className="text-xl font-semibold">
                {t("profile.notifications")}
              </h1>
              {unreadCount > 0 && (
                <p className="text-sm text-muted-foreground">
                  {unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}
                </p>
              )}
            </div>
          </div>
          {notifications.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearAll}
              className="gap-2 text-xs"
            >
              <Trash2 className="size-4" />
              Clear
            </Button>
          )}
        </header>

        {/* Notifications Settings */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                    <Bell className="size-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Push Notifications</p>
                    <p className="text-sm text-muted-foreground">
                      {enableNotifications ? "Enabled" : "Disabled"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setEnableNotifications(!enableNotifications)}
                  className="transition-transform hover:scale-110 active:scale-95"
                >
                  {enableNotifications ? (
                    <ToggleRight className="size-6 text-green-600" />
                  ) : (
                    <ToggleLeft className="size-6 text-muted-foreground" />
                  )}
                </button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Notifications List */}
        {notifications.length > 0 ? (
          <div className="space-y-3">
            {notifications.map((notification, index) => {
              const Icon = notification.icon
              return (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card
                    className={cn(
                      "transition-all",
                      !notification.read && "border-primary/30 bg-primary/5"
                    )}
                  >
                    <CardContent className="pt-4">
                      <div className="flex gap-4">
                        <div className={cn(
                          "mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg",
                          notification.type === "booking"
                            ? "bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300"
                            : notification.type === "offer"
                              ? "bg-amber-100 text-amber-600 dark:bg-amber-900 dark:text-amber-300"
                              : "bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300"
                        )}>
                          <Icon className="size-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="font-medium">
                                {notification.title}
                              </h3>
                              <p className="mt-1 text-sm text-muted-foreground">
                                {notification.message}
                              </p>
                            </div>
                            {!notification.read && (
                              <Badge
                                variant="default"
                                className="mt-0.5 shrink-0"
                              >
                                New
                              </Badge>
                            )}
                          </div>
                          <p className="mt-2 text-xs text-muted-foreground">
                            {notification.timestamp}
                          </p>
                        </div>
                      </div>
                      <div className="mt-3 flex gap-2 border-t pt-3">
                        {!notification.read && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleMarkAsRead(notification.id)}
                            className="text-xs"
                          >
                            Mark as read
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDelete(notification.id)}
                          className="gap-1 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="size-3.5" />
                          Delete
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-16 text-center"
          >
            <div className="mb-3 flex size-16 items-center justify-center rounded-full bg-muted">
              <Bell className="size-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold">No notifications</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              You're all caught up!
            </p>
          </motion.div>
        )}
      </div>
    </main>
  )
}
