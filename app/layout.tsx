import type { Metadata, Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SiteStatus from "@/components/SiteStatus";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tanvir.cloud"),
  title: {
    default: "London Web Design, SEO & Tracking | Tanvir.cloud",
    template: "%s | Tanvir.cloud",
  },
  description:
    "London-based web design, SEO and full customer journey tracking with GTM, GA4, server-side tracking, Meta Pixel and Clarity for growing businesses.",
  applicationName: "Tanvir.cloud",
  icons: {
    icon: [{ url: "/tanvir-mark.svg", type: "image/svg+xml" }],
    shortcut: "/tanvir-mark.svg",
  },
  alternates: { canonical: "/" },
  category: "technology",
  authors: [{ name: "Tanvir" }],
  creator: "Tanvir",
  publisher: "Tanvir.cloud",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Tanvir.cloud",
  },
  keywords: [
    "modern website development",
    "full-stack web development",
    "business website design",
    "SEO website development",
    "server-side tracking setup",
    "GA4 and GTM setup",
    "Meta Pixel setup",
    "Google Ads conversion tracking",
    "Android app development",
    "business dashboard development",
    "digital marketing support",
    "website analytics setup",
    "secure backend development",
    "London web designer",
    "conversion tracking London",
  ],
  openGraph: {
    title: "Websites, SEO & Full-Journey Tracking | Tanvir.cloud",
    description:
      "London-based websites, SEO and customer journey tracking built to turn attention into measurable growth.",
    url: "/",
    siteName: "Tanvir.cloud",
    type: "website",
    images: [{ url: "/og.png", width: 1736, height: 907, alt: "Tanvir.cloud — websites, SEO and full-journey tracking in London" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tanvir.cloud - Websites, SEO & Full-Journey Tracking",
    description:
      "Fast websites, strong SEO and connected tracking from first visit to lead or sale.",
    images: ["/og.png"],
  },
  other: {
    "geo.region": "GB-LND",
    "geo.placename": "London",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#071018",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${manrope.variable} antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen bg-background font-sans text-foreground"
        suppressHydrationWarning
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
        <FloatingWhatsApp />
        <SiteStatus />
      </body>
    </html>
  );
}
