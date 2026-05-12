"use client"

import Link from "next/link"
import { ArrowLeft, Shield } from "lucide-react"
import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"

import { routes } from "@/lib/routes"

export function PrivacyPolicyScreen() {
  const { t } = useTranslation()

  return (
    <main className="min-h-svh bg-background">
      <div className="mx-auto w-full max-w-md px-4 py-5 md:max-w-3xl md:py-8">
        {/* Header */}
        <header className="mb-6 flex items-center gap-3">
          <Link
            href={routes.profileSettings}
            className="inline-flex items-center justify-center rounded-lg border p-2 transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:outline-none"
          >
            <ArrowLeft className="size-5" aria-hidden="true" />
            <span className="sr-only">Back to settings</span>
          </Link>
          <div>
            <h1 className="text-xl font-semibold">Privacy Policy</h1>
            <p className="text-sm text-muted-foreground">
              Last updated: May 12, 2026
            </p>
          </div>
        </header>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-6 pb-8"
        >
          {/* Introduction */}
          <section className="rounded-lg border bg-card p-5 shadow-sm shadow-foreground/5">
            <div className="mb-4 flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Shield className="size-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">Your Privacy Matters</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  At Apnora, we are committed to protecting your personal information and your right to privacy.
                </p>
              </div>
            </div>
          </section>

          {/* What Information We Collect */}
          <section>
            <h2 className="mb-3 text-lg font-semibold">What Information We Collect</h2>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="rounded-lg border bg-card p-4">
                <h3 className="font-medium text-foreground">Account Information</h3>
                <p className="mt-2">Name, email address, phone number, and location data when you create an account.</p>
              </div>
              <div className="rounded-lg border bg-card p-4">
                <h3 className="font-medium text-foreground">Booking Information</h3>
                <p className="mt-2">Details about services you book, locations, and transaction history.</p>
              </div>
              <div className="rounded-lg border bg-card p-4">
                <h3 className="font-medium text-foreground">Usage Information</h3>
                <p className="mt-2">How you interact with our app, features you use, and content you access.</p>
              </div>
              <div className="rounded-lg border bg-card p-4">
                <h3 className="font-medium text-foreground">Device Information</h3>
                <p className="mt-2">Device type, operating system, and unique device identifiers for app functionality.</p>
              </div>
            </div>
          </section>

          {/* How We Use Your Information */}
          <section>
            <h2 className="mb-3 text-lg font-semibold">How We Use Your Information</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <span className="mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">✓</span>
                <span>To provide and maintain our services</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">✓</span>
                <span>To process your bookings and payments</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">✓</span>
                <span>To send notifications and updates about your bookings</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">✓</span>
                <span>To improve our app and user experience</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">✓</span>
                <span>To prevent fraud and maintain security</span>
              </li>
            </ul>
          </section>

          {/* Data Sharing */}
          <section>
            <h2 className="mb-3 text-lg font-semibold">Data Sharing</h2>
            <p className="mb-3 text-sm text-muted-foreground">
              We do not sell your personal information. We may share your information with:
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span className="mt-0.5 inline-block size-1.5 rounded-full bg-primary"></span>
                Service providers who assist us in operating our platform
              </li>
              <li className="flex gap-2">
                <span className="mt-0.5 inline-block size-1.5 rounded-full bg-primary"></span>
                Workers you book, only the information necessary for the service
              </li>
              <li className="flex gap-2">
                <span className="mt-0.5 inline-block size-1.5 rounded-full bg-primary"></span>
                Legal authorities when required by law
              </li>
            </ul>
          </section>

          {/* Data Security */}
          <section>
            <h2 className="mb-3 text-lg font-semibold">Data Security</h2>
            <p className="text-sm text-muted-foreground">
              We implement advanced security measures to protect your personal information, including encryption, secure servers, and regular security audits. However, no method of transmission over the internet is 100% secure.
            </p>
          </section>

          {/* Your Rights */}
          <section>
            <h2 className="mb-3 text-lg font-semibold">Your Privacy Rights</h2>
            <p className="mb-3 text-sm text-muted-foreground">
              You have the right to:
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span className="mt-0.5 inline-block size-1.5 rounded-full bg-primary"></span>
                Access your personal information
              </li>
              <li className="flex gap-2">
                <span className="mt-0.5 inline-block size-1.5 rounded-full bg-primary"></span>
                Request correction of inaccurate data
              </li>
              <li className="flex gap-2">
                <span className="mt-0.5 inline-block size-1.5 rounded-full bg-primary"></span>
                Request deletion of your data
              </li>
              <li className="flex gap-2">
                <span className="mt-0.5 inline-block size-1.5 rounded-full bg-primary"></span>
                Opt-out of marketing communications
              </li>
            </ul>
          </section>

          {/* Contact Us */}
          <section className="rounded-lg border bg-primary/5 p-5">
            <h2 className="mb-3 text-lg font-semibold">Contact Us</h2>
            <p className="text-sm text-muted-foreground">
              If you have any questions about our Privacy Policy or how we handle your information, please contact us at:
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <p><span className="font-medium">Email:</span> privacy@apnora.com</p>
              <p><span className="font-medium">Address:</span> Apnora, Delhi, India</p>
            </div>
          </section>
        </motion.div>
      </div>
    </main>
  )
}
