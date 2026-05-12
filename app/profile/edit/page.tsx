import { EditProfileScreen } from "@/features/marketplace/components/edit-profile-screen"
import { createMetadata } from "@/lib/seo"
import { routes } from "@/lib/routes"

export const metadata = createMetadata({
  title: "Edit Profile",
  description: "Update your profile information.",
  path: routes.profileEdit,
  noIndex: true,
})

export default function EditProfilePage() {
  return <EditProfileScreen />
}
