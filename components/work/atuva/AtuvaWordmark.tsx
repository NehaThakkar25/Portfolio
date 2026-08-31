import { bricolage, lato } from "@/lib/atuva-fonts";
import { PLUM_BRAND } from "@/lib/atuva-brand";

// The atuva lockup: lowercase Bricolage wordmark + two leaves sprouting from the
// u + the FREEZE-DRIED CRISPS descriptor. Rebuilt in the real typeface.
export default function AtuvaWordmark({
  color = PLUM_BRAND,
  descriptor = true,
  size = 64,
  className = "",
}: {
  color?: string;
  descriptor?: boolean;
  size?: number;
  className?: string;
}) {
  return (
    <div className={`relative inline-flex flex-col items-center ${className}`} style={{ lineHeight: 1 }}>
      {/* two leaves, above the u */}
      <svg
        viewBox="0 0 64 46"
        aria-hidden="true"
        style={{ position: "absolute", width: size * 0.46, top: -size * 0.32, left: "50%", transform: "translateX(-42%)" }}
      >
        <path d="M32 46 C 12 36, 6 15, 25 3 C 37 16, 43 37, 32 46 Z" fill="#8CC152" />
        <path d="M32 46 C 52 36, 58 15, 39 3 C 27 16, 21 37, 32 46 Z" fill="#2E7D32" />
      </svg>

      <span
        className={bricolage.className}
        style={{ color, fontWeight: 800, fontSize: size, letterSpacing: "-0.02em" }}
      >
        atuva
      </span>

      {descriptor && (
        <span
          className={lato.className}
          style={{
            color,
            fontSize: Math.max(9, size * 0.15),
            letterSpacing: "0.26em",
            textTransform: "uppercase",
            marginTop: size * 0.14,
            fontWeight: 700,
          }}
        >
          Freeze-dried crisps
        </span>
      )}
    </div>
  );
}
