import { ImageResponse } from "next/og";

// Shared default 1200x630 social card, generated at build time (PNG, so link
// previews on LinkedIn, WhatsApp and Facebook render reliably). Used by the
// root opengraph-image and twitter-image; specific pages can still override it.
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = "Neha Thakkar, Product and Experience Designer in India";

export function defaultOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "84px",
          backgroundColor: "#0b0306",
          backgroundImage:
            "radial-gradient(120% 80% at 82% -10%, rgba(232,80,111,0.30), rgba(232,80,111,0) 60%), radial-gradient(100% 70% at 0% 115%, rgba(123,45,67,0.55), rgba(123,45,67,0) 60%)",
          color: "#f4ecef",
          fontFamily: "sans-serif",
        }}
      >
        {/* eyebrow */}
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div style={{ display: "flex", width: "48px", height: "3px", backgroundColor: "#e8506f" }} />
          <div style={{ fontSize: "24px", letterSpacing: "8px", color: "#e8506f", textTransform: "uppercase" }}>
            Portfolio
          </div>
        </div>

        {/* title */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: "980px" }}>
          <div style={{ fontSize: "92px", lineHeight: 1.02, fontWeight: 700 }}>Neha Thakkar</div>
          <div style={{ display: "flex", fontSize: "46px", lineHeight: 1.15, marginTop: "18px", color: "rgba(244,236,239,0.82)" }}>
            Product &amp; Experience Designer
            <span style={{ color: "#e8a9b8", fontStyle: "italic", marginLeft: "14px" }}>in India</span>
          </div>
        </div>

        {/* footer */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={{ display: "flex", width: "12px", height: "12px", borderRadius: "999px", backgroundColor: "#e8506f" }} />
            <div style={{ display: "flex" }}>Simple, human product design</div>
          </div>
          <div style={{ display: "flex", fontSize: "24px", color: "rgba(244,236,239,0.55)" }}>designwithneha.in</div>
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
