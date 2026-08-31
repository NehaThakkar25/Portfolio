// The real Atuva logo, hosted. Single source of truth so every placement stays
// in sync; swap the URL here to update it everywhere. Uses a plain <img> so the
// browser loads it directly (no server-side optimisation of the remote host).
export const ATUVA_LOGO_SRC = "https://i.postimg.cc/J0DjJnJy/atuva-logo.png";

export default function AtuvaLogo({
  className = "h-24 w-auto",
  alt = "atuva, freeze-dried crisps",
}: {
  className?: string;
  alt?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={ATUVA_LOGO_SRC} alt={alt} className={className} />
  );
}
