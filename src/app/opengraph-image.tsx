import { ImageResponse } from "next/og";

import { getContent } from "@/content";
import { DEFAULT_LOCALE } from "@/types";

// La imagen OG es la del idioma por defecto: el nombre y el rol son idénticos
// en ambos idiomas y sólo cambiaría el tagline.
const { profile } = getContent(DEFAULT_LOCALE);

export const dynamic = "force-static";
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 24,
        padding: "80px 96px",
        background: "#0a0a0f",
        color: "#f1f5f9",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          width: 64,
          height: 64,
          borderRadius: 16,
          alignItems: "center",
          justifyContent: "center",
          background: "#4f46e5",
          color: "#ffffff",
          fontSize: 28,
          fontWeight: 700,
        }}
      >
        KA
      </div>
      <div style={{ display: "flex", fontSize: 64, fontWeight: 700 }}>
        {profile.name}
      </div>
      <div style={{ display: "flex", fontSize: 32, color: "#818cf8" }}>
        {profile.role}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 26,
          color: "#9aa4b8",
          maxWidth: 900,
        }}
      >
        {profile.tagline}
      </div>
    </div>,
    { ...size },
  );
}
