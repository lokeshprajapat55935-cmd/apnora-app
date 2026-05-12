import { HelpScreen } from "@/features/marketplace/components/help-screen"
import { createMetadata } from "@/lib/seo"
import { routes } from "@/lib/routes"

export const metadata = createMetadata({
  title: "Help & Support",
  description: "Get help, FAQ, and support options.",
  path: routes.profileHelp,
  noIndex: true,
})

export default function HelpPage() {
  return <HelpScreen />
}
