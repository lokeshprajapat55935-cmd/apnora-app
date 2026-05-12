import { NotificationsScreen } from "@/features/marketplace/components/notifications-screen"
import { createMetadata } from "@/lib/seo"
import { routes } from "@/lib/routes"

export const metadata = createMetadata({
  title: "Notifications",
  description: "Manage your notifications and alerts.",
  path: routes.profileNotifications,
  noIndex: true,
})

export default function NotificationsPage() {
  return <NotificationsScreen />
}
