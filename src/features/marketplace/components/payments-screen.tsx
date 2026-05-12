"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowLeft,
  CreditCard,
  Plus,
  Trash2,
  Download,
  Check,
  Lock,
} from "lucide-react"
import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { routes } from "@/lib/routes"
import { cn } from "@/lib/utils"
import { formatCurrency } from "@/lib/format"

type PaymentMethod = {
  id: string
  type: "card" | "upi"
  name: string
  last4: string
  expiry?: string
  isDefault: boolean
}

type Invoice = {
  id: string
  date: string
  amount: number
  status: "paid" | "pending"
  service: string
}

export function PaymentsScreen() {
  const { t } = useTranslation()
  const [paymentMethods, setPaymentMethods] = React.useState<PaymentMethod[]>([
    {
      id: "1",
      type: "card",
      name: "Visa",
      last4: "4242",
      expiry: "12/25",
      isDefault: true,
    },
    {
      id: "2",
      type: "upi",
      name: "Google Pay",
      last4: "lokeshkumar@okhdfcbank",
      isDefault: false,
    },
  ])

  const [invoices, setInvoices] = React.useState<Invoice[]>([
    {
      id: "INV001",
      date: "2026-05-10",
      amount: 450,
      status: "paid",
      service: "AC Repair",
    },
    {
      id: "INV002",
      date: "2026-05-05",
      amount: 299,
      status: "paid",
      service: "Plumbing Repair",
    },
    {
      id: "INV003",
      date: "2026-04-28",
      amount: 350,
      status: "paid",
      service: "Electrical Work",
    },
  ])

  const handleDeletePayment = (id: string) => {
    setPaymentMethods((prev) => prev.filter((pm) => pm.id !== id))
  }

  const handleSetDefault = (id: string) => {
    setPaymentMethods((prev) =>
      prev.map((pm) => ({ ...pm, isDefault: pm.id === id }))
    )
  }

  const totalSpent = invoices.reduce((sum, inv) => sum + inv.amount, 0)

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
              <h1 className="text-xl font-semibold">{t("profile.payments")}</h1>
              <p className="text-sm text-muted-foreground">
                Manage payment methods and history
              </p>
            </div>
          </div>
        </header>

        {/* Total Spent Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="mb-6 bg-gradient-to-br from-primary/10 to-primary/5">
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">Total Spent</p>
              <p className="mt-2 text-3xl font-semibold">
                {formatCurrency(totalSpent)}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                From {invoices.length} completed bookings
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Payment Methods Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
        >
          <div className="mb-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Payment Methods</h2>
              <Button
                size="sm"
                variant="outline"
                className="gap-2"
              >
                <Plus className="size-4" />
                Add
              </Button>
            </div>

            {paymentMethods.length > 0 ? (
              <div className="space-y-3">
                {paymentMethods.map((method, index) => (
                  <motion.div
                    key={method.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                  >
                    <Card
                      className={cn(
                        "transition-all",
                        method.isDefault && "border-primary/30 bg-primary/5"
                      )}
                    >
                      <CardContent className="pt-4">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-4">
                            <div className="flex size-12 items-center justify-center rounded-lg bg-muted">
                              {method.type === "card" ? (
                                <CreditCard className="size-6 text-muted-foreground" />
                              ) : (
                                <Lock className="size-6 text-muted-foreground" />
                              )}
                            </div>
                            <div>
                              <p className="font-medium">{method.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {method.type === "card"
                                  ? `•••• •••• •••• ${method.last4}`
                                  : method.last4}
                              </p>
                              {method.expiry && (
                                <p className="text-xs text-muted-foreground">
                                  Expires {method.expiry}
                                </p>
                              )}
                            </div>
                          </div>
                          {method.isDefault && (
                            <Badge variant="default" className="gap-1">
                              <Check className="size-3" />
                              Default
                            </Badge>
                          )}
                        </div>

                        {!method.isDefault && (
                          <div className="mt-3 flex gap-2 border-t pt-3">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleSetDefault(method.id)}
                              className="text-xs"
                            >
                              Set as default
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDeletePayment(method.id)}
                              className="gap-1 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive"
                            >
                              <Trash2 className="size-3.5" />
                              Remove
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="rounded-lg border-2 border-dashed p-8 text-center">
                <CreditCard className="mx-auto mb-3 size-8 text-muted-foreground" />
                <p className="font-medium">No payment methods</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Add a payment method to continue
                </p>
                <Button size="sm" className="mt-4 gap-2">
                  <Plus className="size-4" />
                  Add Payment Method
                </Button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Invoices Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <div>
            <h2 className="mb-3 text-lg font-semibold">Invoices & History</h2>

            {invoices.length > 0 ? (
              <div className="space-y-3">
                {invoices.map((invoice, index) => (
                  <motion.div
                    key={invoice.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: 0.15 + index * 0.05 }}
                  >
                    <Card>
                      <CardContent className="pt-4">
                        <div className="flex items-center justify-between gap-4">
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <p className="font-medium">{invoice.service}</p>
                              <Badge
                                variant={
                                  invoice.status === "paid"
                                    ? "default"
                                    : "secondary"
                                }
                                className="gap-1"
                              >
                                {invoice.status === "paid" && (
                                  <Check className="size-3" />
                                )}
                                {invoice.status === "paid"
                                  ? "Paid"
                                  : "Pending"}
                              </Badge>
                            </div>
                            <p className="mt-1 text-sm text-muted-foreground">
                              {invoice.date}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">
                              {formatCurrency(invoice.amount)}
                            </p>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="mt-2 gap-2 text-xs"
                            >
                              <Download className="size-3.5" />
                              Invoice
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="rounded-lg border-2 border-dashed p-8 text-center">
                <Download className="mx-auto mb-3 size-8 text-muted-foreground" />
                <p className="font-medium">No invoices</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Your transaction history will appear here
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </main>
  )
}


