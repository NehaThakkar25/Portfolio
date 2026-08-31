import { ImageResponse } from "next/og";

export const alt = "Atuva, a freeze-dried crisp brand identity by Neha Thakkar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const FRUITS = ["#F75454", "#FFEA7E", "#F59300", "#F4529F", "#9CAB26", "#8E1F47"];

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
            "radial-gradient(120% 80% at 82% -10%, rgba(111,47,102,0.55), rgba(111,47,102,0) 60%), radial-gradient(100% 70% at 0% 115%, rgba(123,45,67,0.5), rgba(123,45,67,0) 60%)",
          color: "#f4ecef",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div style={{ display: "flex", width: "48px", height: "3px", backgroundColor: "#e8506f" }} />
          <div style={{ fontSize: "24px", letterSpacing: "8px", color: "#e8506f", textTransform: "uppercase" }}>
            Case Study · Branding
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "128px", lineHeight: 1, fontWeight: 800 }}>atuva</div>
          <div style={{ display: "flex", marginTop: "16px", fontSize: "34px", color: "#e8a9b8" }}>
            Freeze-dried crisps · a full brand identity
          </div>
          <div style={{ display: "flex", gap: "14px", marginTop: "28px" }}>
            {FRUITS.map((c) => (
              <div key={c} style={{ display: "flex", width: "26px", height: "26px", borderRadius: "999px", backgroundColor: c }} />
            ))}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={{ display: "flex", width: "12px", height: "12px", borderRadius: "999px", backgroundColor: "#e8506f" }} />
            <div style={{ display: "flex" }}>Neha Thakkar</div>
            <div style={{ display: "flex", width: "5px", height: "5px", borderRadius: "999px", backgroundColor: "rgba(244,236,239,0.4)" }} />
            <div style={{ display: "flex" }}>Brand Identity &amp; Packaging</div>
          </div>
          <div style={{ display: "flex", fontSize: "24px", color: "rgba(244,236,239,0.55)" }}>designwithneha.in</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
