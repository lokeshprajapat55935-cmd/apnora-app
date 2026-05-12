import { ProfileScreen } from "@/features/marketplace/components/profile-screen"
import { createMetadata } from "@/lib/seo"
import { routes } from "@/lib/routes"

export const metadata = createMetadata({
  title: "Profile",
  description: "Manage your Apnora profile, settings, and app preferences.",
  path: routes.profile,
  noIndex: true,
})

export default function ProfilePage() {
  return <ProfileScreen />
}
