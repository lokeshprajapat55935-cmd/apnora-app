import { notFound } from "next/navigation"
import { BookingRequestForm } from "@/features/booking/components/booking-request-form"
import { createMetadata } from "@/lib/seo"
import { routes } from "@/lib/routes"
import { featuredWorkers } from "@/features/marketplace/data/landing"

interface WorkerRequestPageProps {
  params: Promise<{ id: string }>
  searchParams: Promise<{ category?: string; service?: string }>
}

export async function generateStaticParams() {
  return featuredWorkers.map((w) => ({ id: w.id }))
}

export async function generateMetadata({ params }: WorkerRequestPageProps) {
  const { id } = await params
  const worker = featuredWorkers.find((w) => w.id === id)

  return createMetadata({
    title: worker ? `Send Request to ${worker.name}` : "Worker not found",
    description: worker
      ? `Send a booking request to ${worker.name} for ${worker.trade} services.`
      : "The requested worker profile could not be found.",
    path: `${routes.workerDetail(id)}/request`,
  })
}

export default async function WorkerRequestPage({ 
  params, 
  searchParams 
}: WorkerRequestPageProps) {
  const { id } = await params
  const { category: categorySlug, service: subServiceId } = await searchParams
  
  const worker = featuredWorkers.find((w) => w.id === id)

  if (!worker) {
    notFound()
  }

  if (!categorySlug || !subServiceId) {
    notFound()
  }

  return (
    <BookingRequestForm
      worker={worker as any}
      categorySlug={categorySlug as any}
      subServiceId={subServiceId}
    />
  )
}
