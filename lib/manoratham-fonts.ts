import localFont from "next/font/local";

// Real fonts from the Manoratham site, self-hosted for the case study specimen.
export const satoshi = localFont({
  src: [
    { path: "../public/fonts/Satoshi_Complete/Satoshi-Variable.ttf", style: "normal" },
    { path: "../public/fonts/Satoshi_Complete/Satoshi-VariableItalic.ttf", style: "italic" },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

export const samarkan = localFont({
  src: "../public/fonts/samarkan/Samarkan.ttf",
  variable: "--font-samarkan",
  display: "swap",
});
