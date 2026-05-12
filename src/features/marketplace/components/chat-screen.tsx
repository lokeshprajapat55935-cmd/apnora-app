"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  Camera,
  CheckCheck,
  ImagePlus,
  MoreVertical,
  Phone,
  SendHorizontal,
  ShieldCheck,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { featuredWorkers } from "@/features/marketplace/data/landing"
import { routes } from "@/lib/routes"
import { cn } from "@/lib/utils"

type ChatMessage = {
  id: string
  author: "customer" | "worker"
  body: string
  time: string
  imageName?: string
}

const initialMessages: ChatMessage[] = [
  {
    id: "m-1",
    author: "worker",
    body: "Hi, I am nearby. Please share a photo of the switchboard and confirm the address.",
    time: "6:12 PM",
  },
  {
    id: "m-2",
    author: "customer",
    body: "The bedroom fan switch is sparking when turned on.",
    time: "6:13 PM",
  },
  {
    id: "m-3",
    author: "customer",
    body: "Photo attached.",
    time: "6:14 PM",
    imageName: "switchboard.jpg",
  },
  {
    id: "m-4",
    author: "worker",
    body: "Got it. I can inspect it in about 15 minutes.",
    time: "6:15 PM",
  },
]

function nowLabel() {
  return new Intl.DateTimeFormat("en", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date())
}

export function ChatScreen() {
  const worker = featuredWorkers[0]!
  const [messages, setMessages] = React.useState(initialMessages)
  const [draft, setDraft] = React.useState("")
  const [imageName, setImageName] = React.useState<string | null>(null)
  const fileInputRef = React.useRef<HTMLInputElement>(null)
  const endRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [messages])

  function sendMessage(event: React.FormEvent) {
    event.preventDefault()

    if (!draft.trim() && !imageName) {
      return
    }

    setMessages((current) => {
      const nextMessage: ChatMessage = {
        id: `m-${current.length + 1}`,
        author: "customer",
        body: draft.trim() || "Image attached.",
        time: nowLabel(),
      }

      if (imageName) {
        nextMessage.imageName = imageName
      }

      return [...current, nextMessage]
    })
    setDraft("")
    setImageName(null)
  }

  return (
    <div className="min-h-svh bg-muted/30">
      <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-md items-center justify-between gap-3 px-4 md:max-w-3xl">
          <div className="flex min-w-0 items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="rounded-full"
            >
              <Link href={routes.home} aria-label="Back to home">
                <ArrowLeft className="size-5" aria-hidden="true" />
              </Link>
            </Button>
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
              {worker.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold">
                {worker.name}
              </div>
              <div className="flex items-center gap-1 text-xs text-success">
                <span className="size-1.5 rounded-full bg-success" />
                Online now
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              aria-label="Call worker"
            >
              <Phone className="size-4" aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              aria-label="More chat options"
            >
              <MoreVertical className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-md px-4 pt-4 pb-32 md:max-w-3xl">
        <div className="mb-4 flex justify-center">
          <Badge variant="secondary" className="gap-1.5">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            Booking chat secured
          </Badge>
        </div>

        <div className="space-y-3">
          {messages.map((message, index) => {
            const fromCustomer = message.author === "customer"

            return (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, delay: index * 0.02 }}
                className={cn(
                  "flex",
                  fromCustomer ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[82%] rounded-lg px-3 py-2 shadow-sm",
                    fromCustomer
                      ? "bg-primary text-primary-foreground"
                      : "border bg-card text-card-foreground"
                  )}
                >
                  {message.imageName ? (
                    <div
                      className={cn(
                        "mb-2 flex aspect-[4/3] w-44 items-center justify-center rounded-md border border-white/20",
                        fromCustomer ? "bg-white/12" : "bg-muted"
                      )}
                    >
                      <div className="text-center text-xs">
                        <Camera
                          className="mx-auto mb-1 size-6"
                          aria-hidden="true"
                        />
                        {message.imageName}
                      </div>
                    </div>
                  ) : null}
                  <p className="text-sm leading-5">{message.body}</p>
                  <div
                    className={cn(
                      "mt-1 flex items-center justify-end gap-1 text-[10px]",
                      fromCustomer
                        ? "text-primary-foreground/72"
                        : "text-muted-foreground"
                    )}
                  >
                    {message.time}
                    {fromCustomer ? (
                      <CheckCheck className="size-3" aria-hidden="true" />
                    ) : null}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-1 rounded-full border bg-card px-3 py-1.5">
            <span className="size-1.5 animate-pulse rounded-full bg-primary" />
            <span className="size-1.5 animate-pulse rounded-full bg-primary [animation-delay:120ms]" />
            <span className="size-1.5 animate-pulse rounded-full bg-primary [animation-delay:240ms]" />
            {worker.name.split(" ")[0]} is typing
          </div>
        </div>
        <div ref={endRef} />
      </main>

      <footer className="fixed inset-x-0 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-40 border-t bg-background/95 backdrop-blur-xl md:bottom-0">
        <form
          onSubmit={sendMessage}
          className="mx-auto max-w-md space-y-2 px-4 py-3 md:max-w-3xl"
        >
          {imageName ? (
            <div className="flex items-center justify-between gap-3 rounded-lg border bg-card px-3 py-2 text-xs">
              <span className="truncate">Attached: {imageName}</span>
              <button
                type="button"
                className="font-medium text-primary"
                onClick={() => setImageName(null)}
              >
                Remove
              </button>
            </div>
          ) : null}
          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(event) => {
                setImageName(event.target.files?.[0]?.name ?? null)
                event.currentTarget.value = ""
              }}
            />
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-11 rounded-full"
              aria-label="Attach image"
              onClick={() => fileInputRef.current?.click()}
            >
              <ImagePlus className="size-5" aria-hidden="true" />
            </Button>
            <Input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Message worker..."
              className="h-11 rounded-full"
            />
            <Button
              type="submit"
              size="icon"
              className="size-11 rounded-full"
              aria-label="Send message"
            >
              <SendHorizontal className="size-5" aria-hidden="true" />
            </Button>
          </div>
        </form>
      </footer>
    </div>
  )
}
