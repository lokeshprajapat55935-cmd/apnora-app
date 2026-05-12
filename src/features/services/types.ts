import type { LucideIcon } from "lucide-react"

export type ServiceCategorySlug =
  | "electrician"
  | "plumber"
  | "ac-cooler-fan-tv-repair"
  | "labour"

export type SubService = {
  id: string
  label: string
  description?: string
}

export type ServiceCategory = {
  slug: ServiceCategorySlug
  title: string
  shortTitle: string
  description: string
  icon: LucideIcon
  emoji: string
  image: string
  subServices: SubService[]
  typicalPriceRange: { min: number; max: number }
  visitCharge: number
}

export type WorkerCategoryProfile = {
  categorySlug: ServiceCategorySlug
  subServiceIds: string[]
  experienceYears: number
  startingPrice: number
  visitCharge: number
  priceRange: { min: number; max: number }
  pricingType: "starting_from" | "custom" | "inspection"
  customPricingNote?: string
  emergencyAvailable: boolean
}

export type WorkerProfile = {
  id: string
  userId: string
  name: string
  avatar: string
  city: string
  rating: number
  completedJobs: number
  responseTime: string
  bio: string
  categories: WorkerCategoryProfile[]
  skills: string[]
  verified: boolean
  gallery: string[]
  reviews: WorkerReview[]
}

export type WorkerReview = {
  id: string
  customerName: string
  rating: number
  comment: string
  date: string
  categorySlug: ServiceCategorySlug
}

export type BookingStatus =
  | "pending"
  | "accepted"
  | "in_progress"
  | "completed"
  | "cancelled"

export type Booking = {
  id: string
  customerId: string
  workerId?: string
  categorySlug: ServiceCategorySlug
  subServiceId: string
  description: string
  imageUrl?: string
  status: BookingStatus
  address: string
  preferredDate?: string
  preferredTime?: string
  priceQuoted?: number
  finalPrice?: number
  createdAt: string
  updatedAt: string
}

export type BookingFilter = {
  category?: ServiceCategorySlug
  subService?: string
  city?: string
  minRating?: number
  maxPrice?: number
  emergencyOnly?: boolean
}

export type NotificationType =
  | "booking_received"
  | "booking_accepted"
  | "booking_completed"
  | "booking_cancelled"
  | "worker_approved"

export type AppNotification = {
  id: string
  userId: string
  type: NotificationType
  title: string
  message: string
  read: boolean
  createdAt: string
  metadata?: {
    bookingId?: string
    categorySlug?: ServiceCategorySlug
    workerId?: string
  }
}
