import { PaymentsScreen } from "@/features/marketplace/components/payments-screen"
import { createMetadata } from "@/lib/seo"
import { routes } from "@/lib/routes"

export const metadata = createMetadata({
  title: "Payments",
  description: "Manage your payment methods and transaction history.",
  path: routes.profilePayments,
  noIndex: true,
})

export default function PaymentsPage() {
  return <PaymentsScreen />
}
