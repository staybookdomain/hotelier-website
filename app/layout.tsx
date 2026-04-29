import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { getHotelConfig } from "@/lib/getHotelConfig";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "StayBook",
  description: "White-label hotel websites by StayBook",
  metadataBase: new URL("https://staybook.in"),
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const group = await getHotelConfig();

  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} scroll-smooth`}>
      <body
        className="font-sans bg-white text-stone-900 antialiased"
        style={
          {
            "--color-primary": group?.primaryColor ?? "#1f2937",
            "--color-accent": group?.accentColor ?? "#9ca3af",
          } as React.CSSProperties
        }
      >
        <main>{children}</main>
      </body>
    </html>
  );
}
