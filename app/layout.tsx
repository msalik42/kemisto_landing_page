import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

import "./templates.css";
import "./dispensary.css";
import "./medicine-search.css";
import "./partner.css";
import { MedicineLocationProvider } from "@/components/medicine-location";
import NavigationScroll from "@/components/navigation-scroll";
export const metadata: Metadata = {
  icons: {
    icon: "/icon.svg",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  metadataBase: new URL("https://kemisto.com"),
  title: "Kemisto — Your Medical Store. Now Online.",
  description:
    "Create your pharmacy website with 12 templates. Manage medicines, CSV stock imports, store photos, opening hours, locations, team access, branches and printable QR displays.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Kemisto — Your Medical Store. Now Online.",
    description:
      "Your pharmacy website, medicine inventory, team and branch QR displays in one business workspace.",
    url: "https://kemisto.com",
    siteName: "Kemisto",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kemisto — Your Medical Store. Now Online.",
  },
  robots: { index: true, follow: true },
  other: {
    "page-type": "software",
    "site-kind": "software",
    "theme-color": "#ffffff",
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-type="software"
      data-radius="soft"
      data-buttons="solid"
      data-motion="live"
      data-ground="sage"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wdth,wght@75..100,400..700&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/taste/motion/motion.css" />
        <link rel="modulepreload" href="/taste/moments/moments.js" />
        <link rel="modulepreload" href="/taste/moments/lib.js" />
        <link
          rel="modulepreload"
          href="/taste/moments/word-highlight/moment.js"
        />
        <link rel="modulepreload" href="/taste/moments/iris-opens/moment.js" />
      </head>
      <body suppressHydrationWarning>
        <MedicineLocationProvider>
          <NavigationScroll />
          {children}
        </MedicineLocationProvider>
        <Script
          id="kemisto-entrance"
          strategy="beforeInteractive"
        >{`document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500);`}</Script>
        <Script
          type="module"
          src="/taste/motion/motion.js"
          strategy="afterInteractive"
        />
        <Script
          type="module"
          src="/taste/moments/moments.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
