import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "i.postimg.cc" },
    ],
  },
  experimental: {
    // Inline the (small, Tailwind-atomic) CSS into the <head> as a <style> tag
    // instead of a render-blocking <link>. Removes the CSS network round-trip,
    // improving FCP/LCP for first-time visitors and crawlers.
    inlineCss: true,
  },
  // Legacy index filenames don't exist in this app (they 404), but some SEO
  // audits expect them to redirect to the canonical root. permanent: true = 308,
  // which search engines treat the same as a 301.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/index.htm", destination: "/", permanent: true },
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/default.html", destination: "/", permanent: true },
      { source: "/home.html", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
