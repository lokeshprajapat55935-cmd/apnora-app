"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowLeft,
  HelpCircle,
  ChevronDown,
  Search,
  Zap,
} from "lucide-react"
import { useTranslation } from "react-i18next"
import { motion, AnimatePresence } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { routes } from "@/lib/routes"
import { cn } from "@/lib/utils"

type FAQ = {
  question: string
  answer: string
}

export function HelpScreen() {
  const { t } = useTranslation()
  const [searchQuery, setSearchQuery] = React.useState("")
  const [openFaq, setOpenFaq] = React.useState<number | null>(null)

  const faqs: FAQ[] = [
    {
      question: "How do I book a worker?",
      answer: "Go to the Home or Search screen, select a category and service, describe your issue, and send a booking request. Workers in your area will be notified.",
    },
    {
      question: "How do I pay for services?",
      answer: "Payments can be made via credit/debit cards or UPI. You can manage your payment methods in the Payments section of your profile.",
    },
    {
      question: "What is the visit charge?",
      answer: "Visit charges are transparent and shown upfront. This fee covers the worker's time for arrival and inspection. Final service price is decided after inspection.",
    },
    {
      question: "Are the workers verified?",
      answer: "Yes, all workers on Apnora undergo a background check and skill verification process to ensure your safety and quality of work.",
    },
    {
      question: "Can I cancel a booking?",
      answer: "Yes, you can cancel a booking before the worker starts the job. Cancellations made after arrival may incur a small fee.",
    },
  ]

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  )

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
            <h1 className="text-xl font-semibold">{t("profile.help")}</h1>
            <p className="text-sm text-muted-foreground">
              Support and safety resources
            </p>
          </div>
        </header>

        {/* FAQ Search */}
        <div className="mb-6">
          <h2 className="mb-3 text-lg font-semibold">Frequently Asked Questions</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search help topics..."
              className="pl-9 min-h-11"
            />
          </div>
        </div>

        {/* FAQs */}
        <div className="space-y-3">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => (
              <Card key={index} className="overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="flex w-full items-center justify-between p-4 text-left outline-none transition-colors hover:bg-muted/50"
                >
                  <span className="text-sm font-medium">{faq.question}</span>
                  <ChevronDown
                    className={cn(
                      "size-4 transition-transform duration-200",
                      openFaq === index && "rotate-180"
                    )}
                  />
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="border-t bg-muted/30 p-4 text-sm text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            ))
          ) : (
            <div className="py-8 text-center text-muted-foreground">
              No results found for "{searchQuery}"
            </div>
          )}
        </div>

        {/* Safety Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="mt-8"
        >
          <Card className="border-amber-500/30 bg-amber-500/5">
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/30">
                  <Zap className="size-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-amber-700 dark:text-amber-400">
                    Safety First
                  </h3>
                  <p className="mt-1 text-sm text-amber-600/80 dark:text-amber-400/80 leading-relaxed">
                    Your safety is our priority. Always verify the worker's ID and booking details before starting work.
                  </p>
                  <ul className="mt-3 space-y-1 text-xs text-amber-600/70 dark:text-amber-400/70">
                    <li>• Never pay outside the app</li>
                    <li>• Keep children and pets away during work</li>
                    <li>• Report any suspicious activity immediately</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </main>
  )
}
