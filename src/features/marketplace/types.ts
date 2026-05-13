export type {
  AppNotification,
  Booking,
  BookingFilter,
  BookingStatus,
  NotificationType,
  ServiceCategory,
  ServiceCategorySlug,
  SubService,
  WorkerCategoryProfile,
  WorkerProfile,
  WorkerReview,
} from "@/features/services/types"

import type {
  ServiceCategorySlug,
  WorkerReview,
} from "@/features/services/types"

export type TrustMetric = {
  label: string
  value: string
  detail: string
}

export type FeaturedWorker = {
  id: string
  userId: string
  name: string
  displayName: string
  trade: string
  city: string
  rating: number
  completedJobs: number
  responseTime: string
  experienceYears: number
  startingPrice: number
  visitCharge: number
  priceRange: { min: number; max: number }
  pricingType: "starting_from" | "custom" | "inspection"
  pricingNote: string
  emergencyAvailable: boolean
  image: string
  skills: string[]
  verified: boolean
  categorySlug: ServiceCategorySlug
  gallery: string[]
  workGallery: string[]
  reviews: WorkerReview[]
  categories: any[]
}
