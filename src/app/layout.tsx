import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { Providers } from "@/look/Providers";
import "./fonts.css";
import "./site.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://blackwatchtechnologies.in"),
  title: { default: "BlackWatch Technologies: software for every business on your street", template: "%s | BlackWatch Technologies" },
  description: "Billing, stock, school and hospital software made in West Bengal, in Bengali and English. Book a free demo.",
  openGraph: { siteName: "BlackWatch Technologies", type: "website", images: [{ url: "/ride/w/1-00.webp", width: 1920, height: 1200 }] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const jar = await cookies();
  const lang = jar.get("bw_lang")?.value === "bn" ? "bn" : "en";
  const theme = jar.get("bw_theme")?.value === "dark" ? "dark" : "light";

  return (
    <html lang={lang} className={theme === "dark" ? "dark" : undefined} suppressHydrationWarning>
      <body>
        <Providers initialLang={lang} initialTheme={theme}>{children}</Providers>
      </body>
    </html>
  );
}
