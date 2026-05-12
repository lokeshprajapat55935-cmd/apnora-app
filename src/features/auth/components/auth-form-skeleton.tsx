import { Card, CardContent, CardHeader } from "@/components/ui/card"

export function AuthFormSkeleton() {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <div className="h-4 w-24 rounded bg-muted" />
        <div className="h-8 w-48 rounded bg-muted" />
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="h-11 rounded-lg bg-muted" />
        <div className="h-11 rounded-lg bg-muted" />
        <div className="h-10 rounded-lg bg-muted" />
      </CardContent>
    </Card>
  )
}
