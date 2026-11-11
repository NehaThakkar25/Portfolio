"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { usePathname } from "next/navigation";

type Theme = "dark" | "light";

type ThemeContextValue = {
  // The user's chosen theme (what the toggle reflects).
  theme: Theme;
  toggle: () => void;
  // True on routes that are always dark by design (case studies), where the
  // toggle is hidden because it would have no visible effect.
  forced: boolean;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

// Immersive case-study routes (/work/<slug>) stay dark in both themes.
function isForcedDark(pathname: string | null): boolean {
  return !!pathname && /^\/work\/[^/]+/.test(pathname);
}

function apply(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const forced = isForcedDark(pathname);

  // Start from the saved preference (default dark). Read once on mount; the
  // inline script in the layout already set the attribute to avoid a flash.
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") setTheme(saved);
    } catch {
      // ignore
    }
  }, []);

  // Reconcile the document attribute whenever the route or preference changes:
  // forced-dark routes render dark, everything else follows the preference.
  useEffect(() => {
    apply(forced ? "dark" : theme);
  }, [forced, theme]);

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("theme", next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggle, forced }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
