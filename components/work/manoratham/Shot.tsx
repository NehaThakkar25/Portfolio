import Image from "next/image";

// A screenshot slot. Renders the real image when `src` is set, otherwise a warm,
// labelled placeholder so the layout reads correctly before screenshots arrive.
// To add a screenshot: drop the file in /public/work/manoratham/ and pass its
// path as `src` (e.g. "/work/manoratham/hero.jpg").
export default function Shot({
  src,
  alt,
  label,
  ratioClass = "aspect-[16/10]",
}: {
  src?: string;
  alt: string;
  label: string;
  ratioClass?: string;
}) {
  return (
    <div
      className={`relative w-full ${ratioClass} overflow-hidden`}
      style={{ background: "linear-gradient(155deg, #efe6d4 0%, #ddcaa6 55%, #cbb890 100%)" }}
    >
      {src ? (
        <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 60vw" />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-[#5c4f3a]">
          <span className="font-sans text-[10px] uppercase tracking-[0.26em]">{label}</span>
          <span className="font-sans text-[11px] italic text-[#5c4f3a]/60">screenshot goes here</span>
        </div>
      )}
    </div>
  );
}
