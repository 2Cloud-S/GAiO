import { ImageResponse } from "next/og"
import { siteName, siteTagline } from "@/lib/site"

export const alt = `${siteName} — Generative AI Optimization`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const OpengraphImage = () =>
  new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#141414",
          color: "#ffffff",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 40, fontWeight: 700 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: 16,
              background: "#ffffff",
              color: "#141414",
              fontSize: 44,
              fontWeight: 800,
            }}
          >
            G
          </div>
          {siteName}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ fontSize: 96, fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            Be the answer AI finds.
          </div>
          <div style={{ fontSize: 32, lineHeight: 1.35, color: "#b4b4b4", maxWidth: 960 }}>
            {siteTagline}
          </div>
        </div>
      </div>
    ),
    { ...size },
  )

export default OpengraphImage
