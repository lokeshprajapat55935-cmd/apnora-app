import type { Route } from "next"

export const routes = {
  home: "/" as Route,
  login: "/login" as Route,
  signup: "/signup" as Route,
  authCallback: "/auth/callback" as Route,
  signOut: "/auth/signout" as Route,
  dashboard: "/dashboard" as Route,
  unauthorized: "/unauthorized" as Route,
  categories: "/categories" as Route,
  categoryDetail: (slug: string) => `/categories/${slug}` as Route,
  workers: "/workers" as Route,
  workerDetail: (id: string) => `/workers/${id}` as Route,
  booking: "/booking" as Route,
  chat: "/chat" as Route,
  profile: "/profile" as Route,
  profileEdit: "/profile/edit" as Route,
  profileNotifications: "/profile/notifications" as Route,
  profilePayments: "/profile/payments" as Route,
  profileSettings: "/profile/settings" as Route,
  profileHelp: "/profile/help" as Route,
  profilePrivacyPolicy: "/profile/privacy-policy" as Route,
  profileHistory: "/profile/history" as Route,
  bookingNew: (category?: string, subService?: string) => {
    const params = new URLSearchParams()

    if (category) {
      params.set("category", category)
    }

    if (subService) {
      params.set("service", subService)
    }

    const query = params.toString()

    return `/booking${query ? `?${query}` : ""}` as Route
  },
  search: "/search" as Route,
  admin: "/admin" as Route,
} as const
