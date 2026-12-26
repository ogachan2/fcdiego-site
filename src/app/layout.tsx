import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "../components/Header"; // ← 追加
import Partners from "@/components/Partners";
import Footer from "@/components/Footer";
import { createSiteMetadata } from "@/lib/site-metadata";


const anton = localFont({ src: "./fonts/Anton-Regular.ttf", variable: "--font-anton", weight: "400", display: "swap" });
const league = localFont({ src: "./fonts/LeagueGothic.ttf", variable: "--font-league", weight: "400", display: "swap" });

export const metadata: Metadata = createSiteMetadata();

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={anton.variable + " " + league.variable}>
      <head>
        <meta name="theme-color" content="#ffffff" />
        <meta name="color-scheme" content="light" />
      </head>
      <body className="bg-white text-neutral-900 antialiased">
        {/* ▼ここだけ置き換え */}
        <Header />
        {/* ▲ここだけ置き換え */}

        {/* Page */}
        <main id="main-content" className="flex-1">{children}</main>

        {/* ← ここにクラブパートナー */}
        <Partners />

        {/* フッターがあればこの下に */}
        <Footer />
      </body>
    </html>
  );
}
