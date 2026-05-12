import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <main className="container-shell py-8 sm:py-12">
      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <div className="space-y-5">
          <Skeleton className="h-7 w-36" />
          <Skeleton className="h-14 w-full max-w-2xl" />
          <Skeleton className="h-6 w-full max-w-xl" />
          <div className="grid gap-3 sm:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={index} className="h-24 rounded-lg" />
            ))}
          </div>
        </div>
        <Skeleton className="h-96 rounded-lg" />
      </div>
    </main>
  )
}
