import type { Metadata } from "next";
import { Geist, Geist_Mono, JetBrains_Mono } from "next/font/google";
import "../globals.css";

const jetbrainsMono = JetBrains_Mono({subsets:['latin'],variable:'--font-mono'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DMP Stocks Market App",
  description: "Track real-time stock prices and market data with our sleek and intuitive DMP Stocks Market App. Stay informed, make smart investment decisions, and navigate the stock market with confidence using our powerful tools and insights.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="dark">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
