import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const clashDisplay = localFont({
  src: [{ path: "./fonts/ClashDisplay-Variable.woff2", weight: "100 900" }],
  variable: "--font-clash",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kai — Business Analytics & Data",
  description:
    "NUS Business Analytics student. GovTech Data Engineer, incoming GIC Quant Strategy intern.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${clashDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
