import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Onest } from "next/font/google";
import { SiteFrame } from "@/components/layout/SiteFrame";
import { SiteRails } from "@/components/layout/SiteRails";
import { MiniPlayer } from "@/components/MiniPlayer";
import { MainShell } from "@/components/MainShell";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PlayerProvider } from "@/context/PlayerContext";
import { siteMeta } from "@/lib/data";
import "./globals.css";

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: `${siteMeta.name} — ${siteMeta.tagline}`, template: `%s · ${siteMeta.name}` },
  description: siteMeta.description,
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
    shortcut: ["/favicon.ico"],
  },
  openGraph: {
    title: siteMeta.name,
    description: siteMeta.description,
    type: "website",
    siteName: siteMeta.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteMeta.name,
    description: siteMeta.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#08080c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${onest.variable} ${jetbrains.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <PlayerProvider>
          <SiteHeader />
          <SiteFrame>
            <SiteRails>
              <MainShell>{children}</MainShell>
              <SiteFooter />
            </SiteRails>
          </SiteFrame>
          <MiniPlayer />
        </PlayerProvider>
      </body>
    </html>
  );
}
