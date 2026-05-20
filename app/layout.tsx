import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import PageTransition from "@/components/PageTransition";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "一代 | Portfolio",
  description: "Personal portfolio showcasing creative work and projects",
  metadataBase: new URL("https://kzy.vercel.app"),
  openGraph: {
    title: "一代 | Portfolio",
    description: "Personal portfolio showcasing creative work and projects",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <meta name="theme-color" content="#CDCDC0" />
      </head>
      <body className="min-h-screen antialiased">
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
