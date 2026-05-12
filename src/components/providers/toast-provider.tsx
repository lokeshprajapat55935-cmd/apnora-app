"use client"

import * as React from "react"
import { Toast } from "radix-ui"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

type ToastVariant = "default" | "success" | "destructive"

type ToastInput = {
  title: string
  description?: string
  variant?: ToastVariant
}

type ToastItem = ToastInput & {
  id: string
}

type ToastContextValue = {
  toast: (input: ToastInput) => void
}

const ToastContext = React.createContext<ToastContextValue | null>(null)

export function useToast() {
  const context = React.useContext(ToastContext)

  if (!context) {
    throw new Error("useToast must be used inside ToastProvider")
  }

  return context
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<ToastItem[]>([])

  const remove = React.useCallback((id: string) => {
    setItems((current) => current.filter((item) => item.id !== id))
  }, [])

  const toast = React.useCallback((input: ToastInput) => {
    const id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : String(Date.now())

    setItems((current) => [
      ...current.slice(-3),
      {
        id,
        variant: "default",
        ...input,
      },
    ])
  }, [])

  return (
    <Toast.Provider duration={4200} swipeDirection="right">
      <ToastContext.Provider value={{ toast }}>
        {children}
      </ToastContext.Provider>

      {items.map((item) => (
        <Toast.Root
          key={item.id}
          className={cn(
            "grid w-full grid-cols-[1fr_auto] gap-x-3 gap-y-1 rounded-lg border bg-popover p-4 text-popover-foreground shadow-lg shadow-foreground/5",
            "data-[state=closed]:animate-out data-[state=closed]:fade-out-80 data-[state=open]:animate-in data-[state=open]:slide-in-from-right-full",
            item.variant === "success" &&
              "border-success/30 bg-success text-success-foreground",
            item.variant === "destructive" &&
              "border-destructive/30 bg-destructive text-white"
          )}
          onOpenChange={(open) => {
            if (!open) {
              remove(item.id)
            }
          }}
        >
          <Toast.Title className="text-sm font-semibold">
            {item.title}
          </Toast.Title>
          <Toast.Close className="row-span-2 rounded-md p-1 opacity-70 transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
            <X className="size-4" aria-hidden="true" />
            <span className="sr-only">Close notification</span>
          </Toast.Close>
          {item.description ? (
            <Toast.Description className="col-start-1 text-sm opacity-90">
              {item.description}
            </Toast.Description>
          ) : null}
        </Toast.Root>
      ))}

      <Toast.Viewport className="fixed right-4 bottom-4 z-50 flex w-[min(420px,calc(100vw-2rem))] flex-col gap-2 outline-none" />
    </Toast.Provider>
  )
}
