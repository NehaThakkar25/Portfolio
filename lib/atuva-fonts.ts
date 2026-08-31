import { Bricolage_Grotesque, Lato } from "next/font/google";

// Atuva's real typefaces (both open-source), used for the case study's brand modules.
// Bricolage Grotesque: logo, headlines, flavour names. Lato: body and data.
export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

export const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-lato",
  display: "swap",
});
