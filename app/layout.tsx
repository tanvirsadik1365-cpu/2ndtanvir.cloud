import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import SiteStatus from "@/components/SiteStatus";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tanvir.cloud"),
  title: {
    default: "Tanvir.cloud | Websites, Apps & Growth Systems",
    template: "%s | Tanvir.cloud",
  },
  description:
    "Tanvir.cloud builds fast websites, secure backend systems, mobile apps, SEO foundations, full tracking setups and monthly digital marketing campaigns for businesses that want growth, speed and data.",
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
  ],
  openGraph: {
    title: "Tanvir.cloud - Digital Systems for Modern Businesses",
    description:
      "Premium websites, full-stack systems, mobile apps, SEO, tracking and growth support built around speed, security and data.",
    url: "/",
    siteName: "Tanvir.cloud",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tanvir.cloud - Websites, Apps, SEO, Tracking & Digital Systems",
    description:
      "Fast websites, secure backend systems, mobile apps, SEO foundations, tracking setups and monthly growth support.",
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

export const viewport = {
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
      className={`${spaceGrotesk.variable} antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground"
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
