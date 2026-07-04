import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-body",
  weight: "variable",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Daily Origins — Off Sugar | 1:1 Monk Fruit Sweetener",
  description:
    "Off Sugar by Daily Origins is a 1:1 monk fruit and erythritol sweetener — zero calories, zero glycemic index, same spoon as sugar. 250g pack, made for Indian kitchens.",
  metadataBase: new URL("https://dailyorigins.com"),
  openGraph: {
    title: "Daily Origins — Off Sugar",
    description: "1:1 Monk Fruit + Erythritol Sweetener. Zero calories, zero sugar.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <MotionConfig reducedMotion="user">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </MotionConfig>
      </body>
    </html>
  );
}
