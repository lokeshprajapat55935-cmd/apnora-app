import type { MetadataRoute } from "next"

import { siteConfig } from "@/config/site"
import { routes } from "@/lib/routes"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.title,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: routes.home,
    display: "standalone",
    background_color: "#f8faf9",
    theme_color: "#0f766e",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  }
}
