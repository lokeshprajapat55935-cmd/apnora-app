import type { MetadataRoute } from "next"

import { env } from "@/env"
import { routes } from "@/lib/routes"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  return [
    {
      url: `${env.NEXT_PUBLIC_APP_URL}${routes.home}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
  ]
}
