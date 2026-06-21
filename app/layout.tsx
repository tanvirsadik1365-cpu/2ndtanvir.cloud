import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tanvir.cloud"),
  title: "Tanvir.cloud - Websites, Apps, SEO, Tracking & Digital Systems",
  description:
    "Tanvir.cloud builds fast websites, secure backend systems, mobile apps, SEO foundations, full tracking setups and monthly digital marketing campaigns for businesses that want growth, speed and data.",
  applicationName: "Tanvir.cloud",
  authors: [{ name: "Tanvir" }],
  creator: "Tanvir",
  publisher: "Tanvir.cloud",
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
    url: "https://tanvir.cloud",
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
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
