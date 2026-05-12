import { MarketplaceHome } from "@/features/marketplace/components/marketplace-home"
import { createMetadata } from "@/lib/seo"

export const metadata = createMetadata({
  title: "Hire verified local workers",
  description:
    "Apnora helps households and local businesses book verified nearby workers with transparent rates, fast matching, and operational quality controls.",
  path: "/",
})

export default function HomePage() {
  return <MarketplaceHome />
}
