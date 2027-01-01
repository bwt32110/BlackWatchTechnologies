import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Providers } from "@/components/Providers";
import type { Lang } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: "BlackWatch Technologies — Client Portal",
  description:
    "Request a project, track its progress and see your history. Owner-led, MSME-registered software studio.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const jar = await cookies();
  const lang: Lang = jar.get("bw_lang")?.value === "bn" ? "bn" : "en";
  const theme = jar.get("bw_theme")?.value === "dark" ? "dark" : "light";

  return (
    <html lang={lang} className={theme === "dark" ? "dark" : undefined}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Noto+Sans+Bengali:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <Providers initialLang={lang} initialTheme={theme}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
