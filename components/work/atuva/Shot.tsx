// A photo slot. Renders the real image when `src` is set, otherwise a plum-tinted
// placeholder. Uses a plain <img> so the browser loads the (external) image
// directly, no server-side optimisation of a third-party host.
export default function Shot({
  src,
  alt,
  label,
  ratioClass = "aspect-[4/3]",
}: {
  src?: string;
  alt: string;
  label: string;
  ratioClass?: string;
}) {
  return (
    <div
      data-theme="dark"
      className={`relative w-full ${ratioClass} overflow-hidden rounded-2xl border border-fg/10`}
      style={{ background: "linear-gradient(150deg, #3a1230 0%, #1e0c1b 70%)" }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-ink/45">
          <span className="font-sans text-[10px] uppercase tracking-[0.26em] text-rouge-soft/70">{label}</span>
          <span className="font-sans text-[11px] italic">photo goes here</span>
        </div>
      )}
    </div>
  );
}
