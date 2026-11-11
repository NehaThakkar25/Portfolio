import AtuvaLogo from "@/components/work/atuva/AtuvaLogo";
import { HEROES } from "@/lib/atuva-brand";

const DOTS = [
  { x: 12, y: 20, s: 20, c: 0 },
  { x: 82, y: 16, s: 26, c: 2 },
  { x: 24, y: 76, s: 16, c: 4 },
  { x: 86, y: 72, s: 22, c: 5 },
  { x: 66, y: 30, s: 14, c: 3 },
  { x: 40, y: 84, s: 18, c: 1 },
];

// Code-native Work-card cover for the Atuva case study.
export default function AtuvaCover() {
  return (
    <div data-theme="dark" className="absolute inset-0 overflow-hidden" style={{ background: "radial-gradient(120% 100% at 50% 0%, #6F2F66, #2a0a16 78%)" }}>
      {DOTS.map((d, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.s, height: d.s, background: HEROES[d.c].hex, opacity: 0.28 }}
        />
      ))}
      <div className="absolute inset-0 flex items-center justify-center p-6">
        <AtuvaLogo className="h-16 w-auto sm:h-20" />
      </div>
    </div>
  );
}
