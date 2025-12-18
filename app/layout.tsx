import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#581c87",
};

export const metadata: Metadata = {
  title: "Daddy Milk ($DMILK) - The Smoothest Memecoin on the Blockchain",
  description: "Join the Daddy Milk revolution! $DMILK is the creamiest cryptocurrency with 0% tax, locked liquidity, and a strong community. Buy $DMILK now and experience 1000x potential gains.",
  keywords: [
    "Daddy Milk",
    "DMILK",
    "cryptocurrency",
    "memecoin",
    "crypto token",
    "DeFi",
    "blockchain",
    "buy crypto",
    "cryptocurrency investment",
    "meme token",
    "crypto community",
    "altcoin",
  ],
  authors: [{ name: "Daddy Milk Team" }],
  creator: "Daddy Milk",
  publisher: "Daddy Milk",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://daddymilk.io"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Daddy Milk ($DMILK) - The Smoothest Memecoin",
    description: "The creamiest crypto experience. Join 69K+ holders in the lactose-intolerant revolution. 0% tax, locked liquidity, 1000x potential.",
    url: "https://daddymilk.io",
    siteName: "Daddy Milk",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Daddy Milk - The Smoothest Memecoin",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daddy Milk ($DMILK) - The Smoothest Memecoin",
    description: "Join the creamiest crypto revolution! 0% tax, locked liquidity, 69K+ holders. Experience 1000x potential with $DMILK.",
    images: ["/twitter-image.png"],
    creator: "@DaddyMilkToken",
    site: "@DaddyMilkToken",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
