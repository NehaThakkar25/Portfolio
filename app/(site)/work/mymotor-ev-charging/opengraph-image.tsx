import { ImageResponse } from "next/og";

// Branded 1200x630 social card, generated at build time (no image asset needed).
export const alt = "Designing EV Charging Inside MyMotor, a product design case study by Neha Thakkar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
            Case Study
          </div>
        </div>

        {/* title */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: "960px" }}>
          <div style={{ fontSize: "78px", lineHeight: 1.04, fontWeight: 700 }}>Designing EV Charging</div>
          <div style={{ display: "flex", fontSize: "78px", lineHeight: 1.04, fontWeight: 700 }}>
            inside&nbsp;
            <span style={{ color: "#e8a9b8", fontStyle: "italic" }}>MyMotor</span>
          </div>
        </div>

        {/* footer */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={{ display: "flex", width: "12px", height: "12px", borderRadius: "999px", backgroundColor: "#e8506f" }} />
            <div style={{ display: "flex" }}>Neha Thakkar</div>
            <div style={{ display: "flex", width: "5px", height: "5px", borderRadius: "999px", backgroundColor: "rgba(244,236,239,0.4)" }} />
            <div style={{ display: "flex" }}>Product Design</div>
          </div>
          <div style={{ display: "flex", fontSize: "24px", color: "rgba(244,236,239,0.55)" }}>designwithneha.in</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
