import type { Metadata, Viewport } from "next";
import { Geist_Mono, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vangard.id";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Vangard Street Workout — Komunitas Calisthenics Banyumas",
    template: "%s | Vangard Street Workout",
  },
  description:
    "Vangard adalah komunitas calisthenics di Banyumas. Temukan spot latihan, jadwal event, dan cara bergabung dengan komunitas street workout terbesar di Banyumas.",
  keywords: [
    "calisthenics Banyumas",
    "street workout Banyumas",
    "komunitas calisthenics",
    "Vangard",
    "spot calisthenics Banyumas",
  ],
  applicationName: "Vangard Street Workout",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "Vangard",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "Vangard Street Workout",
    title: "Vangard Street Workout — Komunitas Calisthenics Banyumas",
    description:
      "Temukan spot latihan, jadwal event, dan cara bergabung dengan komunitas calisthenics Banyumas.",
    images: [{ url: "/images/logo_vangard_with_text.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vangard Street Workout — Komunitas Calisthenics Banyumas",
    description:
      "Temukan spot latihan, jadwal event, dan cara bergabung dengan komunitas calisthenics Banyumas.",
    images: ["/images/logo_vangard_with_text.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#B71C1C",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistMono.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
