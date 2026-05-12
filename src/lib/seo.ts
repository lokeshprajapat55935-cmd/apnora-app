import type { Metadata } from "next"

import { siteConfig } from "@/config/site"
import { env } from "@/env"

type MetadataInput = {
  title: string
  description: string
  path?: string
  image?: string
  noIndex?: boolean
}

export function createMetadata({
  title,
  description,
  path = "/",
  image = "/opengraph-image",
  noIndex = false,
}: MetadataInput): Metadata {
  const url = new URL(path, env.NEXT_PUBLIC_APP_URL).toString()
  const imageUrl = new URL(image, env.NEXT_PUBLIC_APP_URL).toString()

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} marketplace preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  }
}
