import { SettingsScreen } from "@/features/marketplace/components/settings-screen"
import { createMetadata } from "@/lib/seo"
import { routes } from "@/lib/routes"

export const metadata = createMetadata({
  title: "Settings",
  description: "Manage your app settings and preferences.",
  path: routes.profileSettings,
  noIndex: true,
})

export default function SettingsPage() {
  return <SettingsScreen />
}
