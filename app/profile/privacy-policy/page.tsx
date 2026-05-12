import { PrivacyPolicyScreen } from "@/features/marketplace/components/privacy-policy-screen"
import { createMetadata } from "@/lib/seo"
import { routes } from "@/lib/routes"

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: "Learn how Apnora protects your privacy and data.",
  path: routes.profilePrivacyPolicy,
  noIndex: true,
})

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyScreen />
}
