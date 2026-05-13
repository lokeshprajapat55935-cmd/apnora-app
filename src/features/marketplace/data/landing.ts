import type { LucideIcon } from "lucide-react"

import type {
  AppNotification,
  Booking,
  ServiceCategorySlug,
  TrustMetric,
  FeaturedWorker,
} from "@/features/marketplace/types"
import {
  SERVICE_CATEGORIES,
  getCategoryBySlug,
} from "@/features/services/data/categories"

// TODO: Replace these fixtures with API-backed calls:
// - GET /api/service-categories
// - GET /api/sub-services
// - GET /api/workers?category=...
// - GET /api/bookings?category=...
// - GET /api/admin/category-analytics

export { SERVICE_CATEGORIES as serviceCategories }

export const featuredWorkers: FeaturedWorker[] = [
  {
    id: "w-1",
    userId: "u-1",
    name: "Ramesh Kumar",
    displayName: "Ramesh Kumar",
    trade: "Electrician",
    city: "Delhi",
    rating: 4.8,
    completedJobs: 124,
    responseTime: "15 min",
    experienceYears: 7,
    startingPrice: 149,
    visitCharge: 149,
    priceRange: { min: 149, max: 2500 },
    pricingType: "inspection",
    pricingNote: "Starts from Rs 149. Final price after inspection.",
    emergencyAvailable: true,
    image: "/images/categories/electrician.svg",
    skills: ["Fan repair", "Switch fitting", "Inverter work"],
    verified: true,
    categorySlug: "electrician",
    gallery: [
      "/images/categories/electrician.svg",
      "/images/categories/ac-cooler-fan-tv-repair.svg",
    ],
    workGallery: [
      "/images/categories/electrician.svg",
      "/images/categories/ac-cooler-fan-tv-repair.svg",
    ],
    categories: [
      {
        categorySlug: "electrician",
        startingPrice: 149,
        visitCharge: 149,
        minPrice: 149,
        maxPrice: 2500,
        pricingType: "inspection" as const,
        customPricingNote: "Starts from Rs 149. Final price after inspection.",
        emergencyAvailable: true,
      },
    ],
    reviews: [
      {
        id: "rv-1",
        customerName: "Nisha Verma",
        rating: 5,
        comment: "Quick switch board replacement and clean wiring work.",
        date: "2026-05-02",
        categorySlug: "electrician",
      },
      {
        id: "rv-2",
        customerName: "Arvind Mehta",
        rating: 4.7,
        comment: "Explained the inverter fault clearly before quoting.",
        date: "2026-04-20",
        categorySlug: "electrician",
      },
    ],
  },
  {
    id: "w-2",
    userId: "u-2",
    name: "Suresh Yadav",
    displayName: "Suresh Yadav",
    trade: "Plumber",
    city: "Noida",
    rating: 4.6,
    completedJobs: 89,
    responseTime: "20 min",
    experienceYears: 6,
    startingPrice: 149,
    visitCharge: 149,
    priceRange: { min: 149, max: 3000 },
    pricingType: "custom",
    pricingNote:
      "Visit charge applies. Material and fitting costs are quoted on-site.",
    emergencyAvailable: true,
    image: "/images/categories/plumber.svg",
    skills: ["Pipe leakage", "Bathroom fitting", "Tap repair"],
    verified: true,
    categorySlug: "plumber",
    gallery: [
      "/images/categories/plumber.svg",
      "/images/categories/labour.svg",
    ],
    workGallery: [
      "/images/categories/plumber.svg",
      "/images/categories/labour.svg",
    ],
    categories: [
      {
        categorySlug: "plumber",
        startingPrice: 149,
        visitCharge: 149,
        minPrice: 149,
        maxPrice: 3000,
        pricingType: "custom" as const,
        customPricingNote: "Visit charge applies. Material and fitting costs are quoted on-site.",
        emergencyAvailable: true,
      },
    ],
    reviews: [
      {
        id: "rv-3",
        customerName: "Irfan Ali",
        rating: 4.8,
        comment: "Fixed a pipe leakage the same evening.",
        date: "2026-04-29",
        categorySlug: "plumber",
      },
      {
        id: "rv-4",
        customerName: "Priya Sethi",
        rating: 4.5,
        comment: "Neat bathroom fitting work and fair pricing.",
        date: "2026-04-12",
        categorySlug: "plumber",
      },
    ],
  },
  {
    id: "w-3",
    userId: "u-3",
    name: "Amit Sharma",
    displayName: "Amit Sharma",
    trade: "AC / Cooler / Fan / TV Repair",
    city: "Gurgaon",
    rating: 4.9,
    completedJobs: 210,
    responseTime: "10 min",
    experienceYears: 9,
    startingPrice: 199,
    visitCharge: 199,
    priceRange: { min: 199, max: 4000 },
    pricingType: "inspection",
    pricingNote:
      "Inspection required for gas refill, TV panel, and board faults.",
    emergencyAvailable: true,
    image: "/images/categories/ac-cooler-fan-tv-repair.svg",
    skills: ["AC service", "Gas refill", "TV repair"],
    verified: true,
    categorySlug: "ac-cooler-fan-tv-repair",
    gallery: [
      "/images/categories/ac-cooler-fan-tv-repair.svg",
      "/images/categories/electrician.svg",
    ],
    workGallery: [
      "/images/categories/ac-cooler-fan-tv-repair.svg",
      "/images/categories/electrician.svg",
    ],
    categories: [
      {
        categorySlug: "ac-cooler-fan-tv-repair",
        startingPrice: 199,
        visitCharge: 199,
        minPrice: 199,
        maxPrice: 4000,
        pricingType: "inspection" as const,
        customPricingNote: "Inspection required for gas refill, TV panel, and board faults.",
        emergencyAvailable: true,
      },
    ],
    reviews: [
      {
        id: "rv-5",
        customerName: "Sanjana Rao",
        rating: 5,
        comment: "AC cooling issue was diagnosed before any extra charge.",
        date: "2026-05-05",
        categorySlug: "ac-cooler-fan-tv-repair",
      },
      {
        id: "rv-6",
        customerName: "Dev Malhotra",
        rating: 4.9,
        comment: "Mounted the TV and cleaned the work area after installation.",
        date: "2026-04-18",
        categorySlug: "ac-cooler-fan-tv-repair",
      },
    ],
  },
  {
    id: "w-4",
    userId: "u-4",
    name: "Mahesh Pal",
    displayName: "Mahesh Pal",
    trade: "Labour",
    city: "Delhi",
    rating: 4.7,
    completedJobs: 156,
    responseTime: "25 min",
    experienceYears: 8,
    startingPrice: 499,
    visitCharge: 0,
    priceRange: { min: 499, max: 2500 },
    pricingType: "custom",
    pricingNote:
      "Daily wage, helper, loading, and shifting quotes vary by team size.",
    emergencyAvailable: false,
    image: "/images/categories/labour.svg",
    skills: ["Shifting labour", "Loading / unloading", "Helper"],
    verified: true,
    categorySlug: "labour",
    gallery: [
      "/images/categories/labour.svg",
      "/images/categories/plumber.svg",
    ],
    workGallery: [
      "/images/categories/labour.svg",
      "/images/categories/plumber.svg",
    ],
    categories: [
      {
        categorySlug: "labour",
        startingPrice: 499,
        visitCharge: 0,
        minPrice: 499,
        maxPrice: 2500,
        pricingType: "custom" as const,
        customPricingNote: "Daily wage, helper, loading, and shifting quotes vary by team size.",
        emergencyAvailable: false,
      },
    ],
    reviews: [
      {
        id: "rv-7",
        customerName: "Kavita Arora",
        rating: 4.8,
        comment: "Two helpers arrived on time for home shifting.",
        date: "2026-05-01",
        categorySlug: "labour",
      },
      {
        id: "rv-8",
        customerName: "Rohit Jain",
        rating: 4.6,
        comment: "Good loading support and careful handling.",
        date: "2026-04-22",
        categorySlug: "labour",
      },
    ],
  },
]

export const bookingRequests: Booking[] = [
  {
    id: "bk-1001",
    customerId: "c-1",
    workerId: "w-1",
    categorySlug: "electrician",
    subServiceId: "switch-fitting",
    description: "Bedroom switchboard sparks when the fan is turned on.",
    imageUrl: "/images/categories/electrician.svg",
    status: "pending",
    address: "Lajpat Nagar, Delhi",
    preferredDate: "2026-05-10",
    preferredTime: "10:30",
    priceQuoted: 149,
    createdAt: "2026-05-09T09:30:00.000Z",
    updatedAt: "2026-05-09T09:30:00.000Z",
  },
  {
    id: "bk-1002",
    customerId: "c-2",
    workerId: "w-2",
    categorySlug: "plumber",
    subServiceId: "pipe-leakage",
    description: "Kitchen sink pipe is leaking under the cabinet.",
    status: "accepted",
    address: "Sector 62, Noida",
    preferredDate: "2026-05-10",
    preferredTime: "12:00",
    priceQuoted: 149,
    createdAt: "2026-05-09T08:15:00.000Z",
    updatedAt: "2026-05-09T08:50:00.000Z",
  },
  {
    id: "bk-1003",
    customerId: "c-3",
    workerId: "w-3",
    categorySlug: "ac-cooler-fan-tv-repair",
    subServiceId: "ac-service",
    description: "AC is not cooling and needs service before evening.",
    imageUrl: "/images/categories/ac-cooler-fan-tv-repair.svg",
    status: "in_progress",
    address: "DLF Phase 3, Gurgaon",
    preferredDate: "2026-05-09",
    preferredTime: "17:00",
    priceQuoted: 199,
    createdAt: "2026-05-09T07:45:00.000Z",
    updatedAt: "2026-05-09T10:20:00.000Z",
  },
  {
    id: "bk-1004",
    customerId: "c-4",
    workerId: "w-4",
    categorySlug: "labour",
    subServiceId: "loading-unloading",
    description: "Need two labourers for unloading household items.",
    status: "completed",
    address: "Karol Bagh, Delhi",
    preferredDate: "2026-05-08",
    preferredTime: "09:00",
    priceQuoted: 900,
    finalPrice: 1200,
    createdAt: "2026-05-07T14:00:00.000Z",
    updatedAt: "2026-05-08T12:45:00.000Z",
  },
]

export const appNotifications: AppNotification[] = [
  {
    id: "nt-1",
    userId: "w-1",
    type: "booking_received",
    title: "New Electrician booking received",
    message: "Switch fitting request in Lajpat Nagar, Delhi.",
    read: false,
    createdAt: "2026-05-09T09:30:00.000Z",
    metadata: {
      bookingId: "bk-1001",
      categorySlug: "electrician",
      workerId: "w-1",
    },
  },
  {
    id: "nt-2",
    userId: "c-2",
    type: "booking_accepted",
    title: "Plumber accepted your request",
    message: "Suresh Yadav accepted your pipe leakage booking.",
    read: false,
    createdAt: "2026-05-09T08:50:00.000Z",
    metadata: {
      bookingId: "bk-1002",
      categorySlug: "plumber",
      workerId: "w-2",
    },
  },
  {
    id: "nt-3",
    userId: "admin",
    type: "worker_approved",
    title: "AC / Cooler / Fan / TV Repair worker approved",
    message: "Amit Sharma is now visible for appliance repair bookings.",
    read: true,
    createdAt: "2026-05-08T16:10:00.000Z",
    metadata: {
      categorySlug: "ac-cooler-fan-tv-repair",
      workerId: "w-3",
    },
  },
]

export const workerApprovalQueue = [
  {
    id: "ap-1",
    name: "Pawan Rawat",
    categorySlug: "electrician" as ServiceCategorySlug,
    subServices: ["Wiring", "Light installation"],
    experienceYears: 5,
    startingPrice: 149,
    visitCharge: 149,
    emergencyAvailable: true,
    status: "Pending verification",
  },
  {
    id: "ap-2",
    name: "Rafiq Khan",
    categorySlug: "labour" as ServiceCategorySlug,
    subServices: ["Construction labour", "Daily wage work"],
    experienceYears: 10,
    startingPrice: 600,
    visitCharge: 0,
    emergencyAvailable: false,
    status: "Document review",
  },
]

export const categoryAnalytics = SERVICE_CATEGORIES.map((category, index) => {
  const workers = featuredWorkers.filter(
    (worker) => worker.categorySlug === category.slug
  )
  const bookings = bookingRequests.filter(
    (booking) => booking.categorySlug === category.slug
  )
  const completed = bookings.filter((booking) => booking.status === "completed")
  const revenue = completed.reduce(
    (total, booking) =>
      total + (booking.finalPrice ?? booking.priceQuoted ?? 0),
    0
  )

  return {
    categorySlug: category.slug,
    categoryName: category.title,
    activeWorkers: workers.length,
    bookings: bookings.length,
    completedJobs: completed.length,
    pendingBookings: bookings.filter((booking) => booking.status === "pending")
      .length,
    emergencyWorkers: workers.filter((worker) => worker.emergencyAvailable)
      .length,
    revenue,
    conversionRate: [72, 68, 81, 63][index] ?? 70,
  }
})

export const trustMetrics: TrustMetric[] = [
  {
    label: "Verified workers",
    value: "500+",
    detail: "Across Electrician, Plumber, Repair, and Labour categories",
  },
  {
    label: "Jobs completed",
    value: "12K+",
    detail: "Tracked with category-level booking analytics",
  },
  {
    label: "Average rating",
    value: "4.7",
    detail: "From verified customer reviews",
  },
]

export const operatingPrinciples: Array<{
  title: string
  description: string
  icon: LucideIcon
}> = []

export function getCategoryTitle(categorySlug: ServiceCategorySlug) {
  return getCategoryBySlug(categorySlug)?.title ?? "Service"
}

export function getBookingNotificationTitle(
  type: AppNotification["type"],
  categorySlug: ServiceCategorySlug
) {
  const categoryTitle = getCategoryTitle(categorySlug)

  if (type === "booking_received") {
    return `New ${categoryTitle} booking received`
  }

  if (type === "booking_accepted") {
    return `${categoryTitle} accepted your request`
  }

  if (type === "booking_completed") {
    return `${categoryTitle} booking completed`
  }

  if (type === "booking_cancelled") {
    return `${categoryTitle} booking cancelled`
  }

  return `${categoryTitle} worker approved`
}
