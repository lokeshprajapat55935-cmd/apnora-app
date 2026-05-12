"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  Camera,
  Check,
  AlertCircle,
  Loader2,
} from "lucide-react"
import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { useAuthSession } from "@/hooks/use-auth"
import { routes } from "@/lib/routes"
import { cn } from "@/lib/utils"
import { createBrowserSupabaseClient } from "@/lib/supabase/client"

export function EditProfileScreen() {
  const { t } = useTranslation()
  const router = useRouter()
  const auth = useAuthSession()
  const [isLoading, setIsLoading] = React.useState(false)
  const [isSuccess, setIsSuccess] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  
  const [formData, setFormData] = React.useState({
    fullName: "Lokesh Kumar",
    email: "",
    phone: "+91 98765 43210",
    address: "123 Main Street",
    city: "Delhi",
    bio: "Verified professional with 4.8 rating",
  })

  // Sync with auth data when it becomes available
  React.useEffect(() => {
    if (auth.user) {
      setFormData(prev => ({
        ...prev,
        fullName: auth.user?.user_metadata?.full_name ?? prev.fullName,
        email: auth.user?.email ?? "",
      }))
    }
  }, [auth.user])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setError(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      // Validate
      if (!formData.fullName.trim()) {
        throw new Error("Full name is required")
      }
      if (!formData.phone.trim()) {
        throw new Error("Phone number is required")
      }
      if (!formData.address.trim()) {
        throw new Error("Address is required")
      }

      // Get Supabase client
      const supabase = createBrowserSupabaseClient()
      
      // Update user metadata with profile information
      const { error: updateError } = await supabase.auth.updateUser({
        data: {
          full_name: formData.fullName,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          bio: formData.bio,
        },
      })

      if (updateError) {
        throw new Error(updateError.message || "Failed to update profile")
      }

      // Success
      setIsSuccess(true)
      setTimeout(() => {
        router.push(routes.profile)
      }, 1200)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update profile")
      setIsLoading(false)
    }
  }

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
            <h1 className="text-xl font-semibold">{t("profile.editProfile")}</h1>
            <p className="text-sm text-muted-foreground">
              Update your profile information
            </p>
          </div>
        </header>

        {/* Profile Photo Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="mb-6 border-dashed">
            <CardContent className="pt-8">
              <div className="flex flex-col items-center">
                <div className="relative mb-4">
                  <div className="flex size-24 items-center justify-center rounded-full bg-primary text-3xl font-semibold text-primary-foreground">
                    {formData.fullName.slice(0, 2).toUpperCase()}
                  </div>
                  <button
                    className="absolute bottom-0 right-0 flex size-8 items-center justify-center rounded-full bg-primary shadow-md transition-transform hover:scale-110 active:scale-95"
                    aria-label="Change profile photo"
                  >
                    <Camera className="size-4 text-primary-foreground" />
                  </button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Tap to change profile photo
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Error Alert */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex gap-3 rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive"
          >
            <AlertCircle className="size-5 shrink-0" />
            <span>{error}</span>
          </motion.div>
        )}

        {/* Success Alert */}
        {isSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex gap-3 rounded-lg border border-green-500/50 bg-green-500/10 p-4 text-sm text-green-600 dark:text-green-400"
          >
            <Check className="size-5 shrink-0" />
            <span>Profile updated successfully!</span>
          </motion.div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05 }}
          >
            <label className="mb-2 block text-sm font-medium">Full Name</label>
            <Input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              disabled={isLoading}
              className="min-h-11"
            />
          </motion.div>

          {/* Email (Read-only) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <label className="mb-2 block text-sm font-medium">Email</label>
            <Input
              type="email"
              value={formData.email}
              disabled
              className="min-h-11 bg-muted"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              Email cannot be changed
            </p>
          </motion.div>

          {/* Phone */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
          >
            <label className="mb-2 block text-sm font-medium">Phone Number</label>
            <Input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              disabled={isLoading}
              className="min-h-11"
            />
          </motion.div>

          {/* Address */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <label className="mb-2 block text-sm font-medium">Address</label>
            <Input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter your address"
              disabled={isLoading}
              className="min-h-11"
            />
          </motion.div>

          {/* City */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.25 }}
          >
            <label className="mb-2 block text-sm font-medium">City</label>
            <Input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter your city"
              disabled={isLoading}
              className="min-h-11"
            />
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <label className="mb-2 block text-sm font-medium">About You</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              placeholder="Tell us about yourself"
              disabled={isLoading}
              className="min-h-24 w-full rounded-lg border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:outline-none disabled:bg-muted disabled:text-muted-foreground"
            />
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.35 }}
            className="flex gap-3 pt-6"
          >
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push(routes.profile)}
              disabled={isLoading}
              className="min-h-11 flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading || isSuccess}
              className="min-h-11 flex-1 gap-2"
            >
              {isLoading && <Loader2 className="size-4 animate-spin" />}
              {isSuccess ? (
                <>
                  <Check className="size-4" />
                  Saved
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </motion.div>
        </form>
      </div>
    </main>
  )
}
