import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "../components/Header"; // ← 追加
import Partners from "@/components/Partners";
import Footer from "@/components/Footer";


const anton = localFont({ src: "./fonts/Anton-Regular.ttf", variable: "--font-anton", weight: "400", display: "swap" });
const league = localFont({ src: "./fonts/LeagueGothic.ttf", variable: "--font-league", weight: "400", display: "swap" });

export const metadata: Metadata = {
  title: "F.C. DIEGO",
  description: "九州大学を中心に活動するサッカーサークル、F.C.DIEGO。クラブ紹介、カテゴリ紹介、戦績、メンバー募集のご案内。",
};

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
