import { HistoryScreen } from "@/features/booking/components/history-screen"
import { createMetadata } from "@/lib/seo"
import { routes } from "@/lib/routes"

export const metadata = createMetadata({
  title: "Booking History",
  description: "View your booking history and past activities.",
  path: routes.profileHistory,
  noIndex: true,
})

export default function HistoryPage() {
  return <HistoryScreen />
}
