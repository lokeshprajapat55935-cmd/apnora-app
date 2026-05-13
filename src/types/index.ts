// Core types for the Apnora marketplace app

export interface User {
  id: string
  email: string
  user_metadata: {
    full_name?: string
    phone?: string
    role?: string
    user_type?: string
    worker_profile?: WorkerProfileMetadata
  }
  app_metadata: {
    role?: string
    provider?: string
  }
}

export interface WorkerProfileMetadata {
  display_name: string
  city: string
  bio?: string
  experience_years: number
  completed_jobs: number
  rating: number
  verified: boolean
  work_gallery: string[]
  categories: WorkerCategoryMetadata[]
}

export interface WorkerCategoryMetadata {
  category_slug: string
  starting_price: number
  visit_charge: number
  min_price: number
  max_price: number
  pricing_type: 'starting_from' | 'custom' | 'inspection'
  custom_pricing_note?: string
  emergency_available: boolean
  sub_service_ids: string[]
}

export interface WorkerProfile {
  id: string
  userId: string
  displayName: string
  city: string
  bio?: string
  experienceYears: number
  completedJobs: number
  rating: number
  verified: boolean
  workGallery: string[]
  categories: WorkerCategory[]
  skills: string[]
  responseTime: string
  startingPrice: number
  visitCharge: number
  priceRange: { min: number; max: number }
  pricingType: 'starting_from' | 'custom' | 'inspection'
  pricingNote: string
  emergencyAvailable: boolean
  name: string
  trade: string
  categorySlug: string
  reviews: Review[]
  gallery: string[]
}

export interface WorkerCategory {
  categorySlug: string
  startingPrice: number
  visitCharge: number
  minPrice: number
  maxPrice: number
  pricingType: 'starting_from' | 'custom' | 'inspection'
  customPricingNote?: string
  emergencyAvailable: boolean
}

export interface Review {
  id: string
  customerName: string
  date: string
  rating: number
  comment: string
}

export interface BookingRequest {
  id: string
  clientId: string
  workerId: string
  categorySlug: string
  subServiceId: string
  description: string
  address: string
  preferredDate?: string
  preferredTime?: string
  imageUrl?: string
  status: 'pending' | 'accepted' | 'rejected' | 'completed' | 'cancelled'
  contactUnlocked: boolean
  contactUnlockedAt?: string
  priceQuoted?: number
  finalPrice?: number
  inspectionRequired: boolean
  createdAt: string
  updatedAt: string
  client?: User
  worker?: WorkerProfile
  category?: ServiceCategory
  subService?: SubService
  clientPhone?: string | null
  workerPhone?: string | null
}

export interface ServiceCategory {
  slug: string
  title: string
  shortTitle: string
  description: string
  icon: string
  image: string
  visitCharge: number
  startingPrice: number
  maxPrice: number
  isActive: boolean
  subServices: SubService[]
}

export interface SubService {
  id: string
  categorySlug: string
  label: string
  description?: string
  sortOrder: number
  isActive: boolean
}

export type ServiceCategorySlug = 
  | 'electrician'
  | 'plumber'
  | 'ac-appliance'
  | 'labour'

export type UserRole = 'customer' | 'worker' | 'admin'
export type PublicSignupRole = Exclude<UserRole, 'admin'>

export interface AuthClaims {
  app_metadata?: Record<string, unknown>
  email?: string
  role?: string
  sub?: string
  user_metadata?: Record<string, unknown>
  [key: string]: unknown
}

export interface RoleResolution {
  role: UserRole
  source: 'app_metadata' | 'default' | 'user_metadata'
}
