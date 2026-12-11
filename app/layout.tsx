import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, DM_Serif_Text } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";

const display = DM_Serif_Display({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--f-display",
  display: "swap",
});

const text = DM_Serif_Text({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--f-text",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://taofit-redesign.vercel.app"),
  title: "Taofitcoaching | Qi Gong, Yi Quan & Kung Fu in Bali with Lucas Galliot",
  description:
    "Train Qi Gong, Yi Quan and Kung Fu in Canggu, Bali with Lucas Galliot, 2x European Champion. Small-group retreats, private training and online coaching.",
  openGraph: {
    title: "Taofitcoaching | Qi Gong, Yi Quan & Kung Fu in Bali",
    description: "Small-group Qi Gong retreats, private training and online coaching with Lucas Galliot.",
    images: ["/img/hero-1280.webp"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#282829",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
