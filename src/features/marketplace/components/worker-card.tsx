import { BadgeCheck, Clock, Siren, Star } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { FeaturedWorker } from "@/features/marketplace/types"
import { formatCurrency } from "@/lib/format"

export function WorkerCard({ worker }: { worker: FeaturedWorker }) {
  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-[4/3] bg-muted">
        <img
          src={worker.image}
          alt={`${worker.name}, ${worker.trade}`}
          className="h-full w-full object-cover"
        />
        {worker.verified ? (
          <Badge variant="success" className="absolute top-3 left-3 gap-1">
            <BadgeCheck className="size-3" aria-hidden="true" />
            Verified
          </Badge>
        ) : null}
        {worker.emergencyAvailable ? (
          <Badge variant="warning" className="absolute top-3 right-3 gap-1">
            <Siren className="size-3" aria-hidden="true" />
            Emergency
          </Badge>
        ) : null}
      </div>
      <CardContent className="space-y-4 p-4">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-semibold">{worker.name}</h3>
              <p className="text-sm text-muted-foreground">{worker.trade}</p>
            </div>
            <div className="text-right">
              <div className="font-semibold">
                {formatCurrency(worker.startingPrice)}
              </div>
              <div className="text-xs text-muted-foreground">starting</div>
            </div>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{worker.city}</p>
        </div>
        <div className="flex items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-1">
            <Star
              className="size-4 fill-warning text-warning"
              aria-hidden="true"
            />
            <span className="font-medium">{worker.rating}</span>
            <span className="text-muted-foreground">
              ({worker.completedJobs} jobs)
            </span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="size-4" aria-hidden="true" />
            {worker.responseTime}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {worker.skills.map((skill) => (
            <Badge key={skill} variant="outline">
              {skill}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
