import { Zap, Droplets, Wind, HardHat } from "lucide-react"

import type { ServiceCategory } from "@/features/services/types"

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: "electrician",
    title: "Electrician",
    shortTitle: "Electrician",
    description:
      "Expert electrical services for your home and office. From wiring to inverter work, get safe and reliable solutions.",
    icon: Zap,
    emoji: "⚡",
    image: "/images/categories/electrician.svg",
    typicalPriceRange: { min: 149, max: 2500 },
    visitCharge: 149,
    subServices: [
      {
        id: "fan-repair",
        label: "Fan repair",
        description: "Ceiling, exhaust, and table fan repairs",
      },
      {
        id: "switch-fitting",
        label: "Switch fitting",
        description: "New switches, boards, and socket installation",
      },
      {
        id: "wiring",
        label: "Wiring",
        description: "Complete house wiring, rewiring, and circuit work",
      },
      {
        id: "inverter-work",
        label: "Inverter work",
        description:
          "Inverter installation, battery replacement, and UPS setup",
      },
      {
        id: "light-installation",
        label: "Light installation",
        description: "LED, tube light, decorative light fitting",
      },
    ],
  },
  {
    slug: "plumber",
    title: "Plumber",
    shortTitle: "Plumber",
    description:
      "Professional plumbing services for leaks, fittings, and drainage. Fast response and quality workmanship.",
    icon: Droplets,
    emoji: "🚿",
    image: "/images/categories/plumber.svg",
    typicalPriceRange: { min: 149, max: 3000 },
    visitCharge: 149,
    subServices: [
      {
        id: "pipe-leakage",
        label: "Pipe leakage",
        description: "Leak detection and pipe repair or replacement",
      },
      {
        id: "tap-repair",
        label: "Tap repair",
        description: "Tap replacement, washer change, and mixer repair",
      },
      {
        id: "bathroom-fitting",
        label: "Bathroom fitting",
        description: "Shower, commode, basin installation and repair",
      },
      {
        id: "tank-fitting",
        label: "Tank fitting",
        description: "Overhead and underground tank installation",
      },
      {
        id: "drainage-issue",
        label: "Drainage issue",
        description: "Drain cleaning, blockage removal, and sewer work",
      },
    ],
  },
  {
    slug: "ac-cooler-fan-tv-repair",
    title: "AC / Cooler / Fan / TV Repair",
    shortTitle: "AC & Appliance Repair",
    description:
      "Cooling and appliance repair specialists. AC service, cooler repair, fan fixing, and TV repair at your doorstep.",
    icon: Wind,
    emoji: "❄️",
    image: "/images/categories/ac-cooler-fan-tv-repair.svg",
    typicalPriceRange: { min: 199, max: 4000 },
    visitCharge: 199,
    subServices: [
      {
        id: "ac-service",
        label: "AC service",
        description: "AC cleaning, maintenance, and repair",
      },
      {
        id: "gas-refill",
        label: "Gas refill",
        description: "AC gas charging and leak repair",
      },
      {
        id: "cooler-repair",
        label: "Cooler repair",
        description: "Desert and room cooler motor, pump, and pad repair",
      },
      {
        id: "fan-repair-appliance",
        label: "Fan repair",
        description: "All types of fan motor and blade repair",
      },
      {
        id: "tv-repair",
        label: "TV repair",
        description: "LED, LCD, and smart TV screen and board repair",
      },
      {
        id: "installation",
        label: "Installation",
        description: "AC, cooler, and TV mounting and setup",
      },
    ],
  },
  {
    slug: "labour",
    title: "Labour",
    shortTitle: "Labour",
    description:
      "Skilled and unskilled labour for construction, shifting, loading, and daily wage work. Reliable and hardworking.",
    icon: HardHat,
    emoji: "👷",
    image: "/images/categories/labour.svg",
    typicalPriceRange: { min: 499, max: 2500 },
    visitCharge: 0,
    subServices: [
      {
        id: "construction-labour",
        label: "Construction labour",
        description: "Masonry, carpentry helpers, and site work",
      },
      {
        id: "shifting-labour",
        label: "Shifting labour",
        description: "Home and office shifting assistance",
      },
      {
        id: "loading-unloading",
        label: "Loading / unloading",
        description: "Goods loading and unloading services",
      },
      {
        id: "helper",
        label: "Helper",
        description: "General helper for shops, warehouses, and events",
      },
      {
        id: "daily-wage-work",
        label: "Daily wage work",
        description: "Short-term daily wage labour on demand",
      },
    ],
  },
]

export const SERVICE_CATEGORY_MAP = new Map(
  SERVICE_CATEGORIES.map((c) => [c.slug, c])
)

export const SERVICE_CATEGORY_SLUGS = SERVICE_CATEGORIES.map(
  (category) => category.slug
)

export function isServiceCategorySlug(
  value: string | null | undefined
): value is ServiceCategory["slug"] {
  return SERVICE_CATEGORIES.some((category) => category.slug === value)
}

export function getCategoryBySlug(slug: string) {
  return SERVICE_CATEGORY_MAP.get(slug as ServiceCategory["slug"])
}

export function getSubServiceById(categorySlug: string, subServiceId: string) {
  const category = getCategoryBySlug(categorySlug)
  return category?.subServices.find((s) => s.id === subServiceId)
}
