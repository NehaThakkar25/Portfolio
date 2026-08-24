import { ImageResponse } from "next/og";

export const alt = "Manoratham, a UI and website design case study by Neha Thakkar";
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
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div style={{ display: "flex", width: "48px", height: "3px", backgroundColor: "#e8506f" }} />
          <div style={{ fontSize: "24px", letterSpacing: "8px", color: "#e8506f", textTransform: "uppercase" }}>
            Case Study · UI Design
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "960px" }}>
          <div style={{ fontSize: "104px", lineHeight: 1.02, fontWeight: 700 }}>Manoratham</div>
          <div style={{ display: "flex", marginTop: "14px", fontSize: "34px", color: "#e8a9b8" }}>
            A homely Himalayan villa stay, Dharamshala
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={{ display: "flex", width: "12px", height: "12px", borderRadius: "999px", backgroundColor: "#e8506f" }} />
            <div style={{ display: "flex" }}>Neha Thakkar</div>
            <div style={{ display: "flex", width: "5px", height: "5px", borderRadius: "999px", backgroundColor: "rgba(244,236,239,0.4)" }} />
            <div style={{ display: "flex" }}>UI &amp; Website Design</div>
          </div>
          <div style={{ display: "flex", fontSize: "24px", color: "rgba(244,236,239,0.55)" }}>designwithneha.in</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
