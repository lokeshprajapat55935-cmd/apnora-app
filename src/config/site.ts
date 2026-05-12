import { routes } from "@/lib/routes"

export const siteConfig = {
  name: "Apnora",
  title: "Apnora - Local workers, reliably booked",
  description:
    "A local worker marketplace for booking verified nearby professionals with transparent pricing, fast matching, and dependable operations.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  keywords: [
    "local worker marketplace",
    "home services",
    "local professionals",
    "verified workers",
    "same day help",
    "field services",
  ],
  social: {
    twitter: "@apnora",
  },
  nav: {
    primary: [
      { label: "Categories", href: routes.categories },
      { label: "Workers", href: routes.workers },
      { label: "Operators", href: routes.dashboard },
    ],
    platform: [{ label: "Overview", href: routes.dashboard }],
  },
} as const
