// Dark browser chrome that wraps a screenshot or mock (the "dark frame" holding
// Manoratham's warm, earthy screens).
export default function BrowserFrame({
  url = "villa.manoratham.com",
  children,
  className = "",
}: {
  url?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      data-theme="dark"
      className={`overflow-hidden rounded-2xl border border-fg/12 bg-[#150e13] shadow-[0_40px_100px_rgba(0,0,0,0.55)] ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-fg/8 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-fg/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-fg/14" />
        <span className="h-2.5 w-2.5 rounded-full bg-fg/10" />
        <span className="ml-3 flex-1 truncate rounded-md bg-fg/5 px-3 py-1 text-center font-sans text-[11px] tracking-wide text-ink/40">
          {url}
        </span>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
