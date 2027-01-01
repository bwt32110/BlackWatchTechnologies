const supabase = (() => { try { return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).origin; } catch { return "https://*.supabase.co"; } })();
const dev = process.env.NODE_ENV !== "production";

// What a page may load and talk to. Everything that is not named here is blocked by the browser.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data: blob:",
  `connect-src 'self' ${supabase} ${supabase.replace(/^http/, "ws")}${dev ? " ws:" : ""}`,
  "worker-src 'self' blob:",
  "frame-src 'none'", "frame-ancestors 'none'", "object-src 'none'", "base-uri 'self'",
  `form-action 'self' ${supabase} https://accounts.google.com`,
  ...(dev || supabase.startsWith("http:") ? [] : ["upgrade-insecure-requests"]),
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true }, // the image service is not used, so its address stays closed
  experimental: { serverActions: { bodySizeLimit: "5mb" } },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: csp },
        { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
      ],
    },
    // Pictures and fonts are kept by the browser; the ride's pictures carry their own version in the address.
    { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    { source: "/ride/:set(t|w)/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] },
    { source: "/screens/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
    ];
  },
};

export default nextConfig;
