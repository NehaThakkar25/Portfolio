import type { Metadata } from "next";
import { Playfair_Display, Mulish } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SITE_URL } from "@/lib/site";
import { buildMetadata } from "@/lib/metadata";
import { personSchema, websiteSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import "./globals.css";

// Load gtag only in production builds, and only when the id is set, so local
// dev and previews never pollute the analytics data.
const GA_ID =
  process.env.NODE_ENV === "production" ? process.env.NEXT_PUBLIC_GA_ID : undefined;

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const title = "Neha Thakkar | Product Designer in India";
const description =
  "A product designer in India crafting simple, human user experiences for startups and brands worldwide. Explore selected work and case studies.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: { index: true, follow: true },
  ...buildMetadata({ title, description, path: "/" }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${playfair.variable} ${mulish.variable} h-full`}
    >
      <body className="min-h-full">
        {/* Apply the theme before paint (default dark) so there is no flash.
            A ?theme=light|dark URL param overrides and is remembered. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var q=new URLSearchParams(location.search).get('theme');var t=(q==='light'||q==='dark')?q:(localStorage.getItem('theme')||'dark');if(q==='light'||q==='dark'){localStorage.setItem('theme',q);}document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();",
          }}
        />
        <JsonLd data={personSchema} />
        <JsonLd data={websiteSchema} />
        {children}
      </body>
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  );
}
