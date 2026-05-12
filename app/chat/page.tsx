import { ChatScreen } from "@/features/marketplace/components/chat-screen"
import { createMetadata } from "@/lib/seo"
import { routes } from "@/lib/routes"

export const metadata = createMetadata({
  title: "Chat",
  description: "Message verified workers about active bookings.",
  path: routes.chat,
})

export default function ChatPage() {
  return <ChatScreen />
}
