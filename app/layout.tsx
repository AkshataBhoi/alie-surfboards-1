import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif, Libre_Baskerville, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const dmSans = DM_Sans({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const libreBaskerville = Libre_Baskerville({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-libre-baskerville",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ALIE Surfboards",
  description: "Shaped by the ocean. Made for you.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", dmSans.variable, instrumentSerif.variable, libreBaskerville.variable, "font-sans", geist.variable)}
    >
      <body className="min-h-full bg-[#f8f7f3] text-[#0b2935] font-sans">
        {children}
      </body>
    </html>
  );
}
