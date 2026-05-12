import { ImageResponse } from "next/og"

import { siteConfig } from "@/config/site"

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#f8faf9",
        color: "#10221f",
        padding: 72,
        fontFamily: "Arial",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 16,
            background: "#0f766e",
          }}
        />
        <div style={{ fontSize: 42, fontWeight: 700 }}>{siteConfig.name}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            maxWidth: 900,
            fontSize: 72,
            fontWeight: 700,
            letterSpacing: 0,
            lineHeight: 1,
          }}
        >
          Local workers, reliably booked.
        </div>
        <div
          style={{
            marginTop: 28,
            maxWidth: 820,
            color: "#4d625e",
            fontSize: 30,
            lineHeight: 1.35,
          }}
        >
          Verified nearby professionals, transparent rates, and marketplace
          operations that keep bookings moving.
        </div>
      </div>
    </div>,
    size
  )
}
