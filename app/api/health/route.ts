import { env } from "@/env"
import { siteConfig } from "@/config/site"

export const dynamic = "force-dynamic"

export async function GET() {
  return Response.json(
    {
      app: siteConfig.name,
      environment: env.NODE_ENV,
      status: "ok",
      timestamp: new Date().toISOString(),
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  )
}
