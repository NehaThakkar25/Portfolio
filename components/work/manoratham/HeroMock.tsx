// A stylized, earthy recreation of the Manoratham hero, used as the Selected
// Work card cover. Fills its container.
export default function HeroMock({ className = "" }: { className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{ background: "linear-gradient(180deg, #f5efe1 0%, #efe3ca 55%, #e7d7b6 100%)" }}
    >
      {/* soft sun / haze */}
      <div
        className="absolute right-[15%] top-[24%] h-11 w-11 rounded-full blur-[2px]"
        style={{ background: "radial-gradient(circle, #f8ead0, #edd6a3 68%, rgba(237,214,163,0) 100%)" }}
      />

      {/* layered ridgelines: stretch-fit (no clipping) and softened */}
      <svg viewBox="0 0 400 200" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[46%] w-full">
        <path d="M0 118 L70 54 L140 110 L210 40 L280 104 L340 68 L400 116 L400 200 L0 200 Z" fill="#9aa886" opacity="0.3" />
        <path d="M0 150 L80 96 L165 140 L245 84 L320 134 L400 100 L400 200 L0 200 Z" fill="#7f8c68" opacity="0.42" />
        <path d="M0 178 L90 140 L180 172 L270 132 L360 168 L400 150 L400 200 L0 200 Z" fill="#5f6a4c" opacity="0.58" />
      </svg>

      {/* nav */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-3.5">
        <span className="font-serif text-[16px] tracking-wide text-[#2a2118]">Manoratham</span>
        <span className="rounded-full bg-[#2a2118] px-3 py-1 font-sans text-[8px] uppercase tracking-[0.16em] text-[#f5efe1]">
          Book a stay
        </span>
      </div>

      {/* headline, kept in the clear sky above the ridgeline */}
      <div className="absolute left-5 top-[28%] max-w-[80%]">
        <span className="font-sans text-[9px] uppercase tracking-[0.22em] text-[#4a3a28]">Dharamshala</span>
        <div className="mt-1.5 font-serif text-[22px] italic leading-[1.12] text-[#241c14]">
          A cosy
          <br />
          Himalayan home
        </div>
      </div>
    </div>
  );
}
