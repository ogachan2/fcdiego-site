"use client";

import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import Image from "next/image";

type Partner = {
  name: string;
  logo: string;   // 画像パス（/public/partners/〜）
  url: string;    // リンク先URL
};

const DUMMY_PARTNERS: Partner[] = [
  { name: "Company A", logo: "/partners/companyA.png", url: "https://example.com" },
  { name: "Company B", logo: "/partners/companyB.png", url: "https://example.com" },
  { name: "Company C", logo: "/partners/companyC.png", url: "https://example.com" },
  { name: "Company D", logo: "/partners/companyD.png", url: "https://example.com" },
  { name: "Company E", logo: "/partners/companyE.png", url: "https://example.com" },
  { name: "Company F", logo: "/partners/companyF.png", url: "https://example.com" },
  { name: "Company G", logo: "/partners/companyG.png", url: "https://example.com" },
  { name: "Company H", logo: "/partners/companyH.png", url: "https://example.com" },
];

export default function Partners() {
  // ✅ Hydration 対策：クライアントマウント後のみ描画
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <section className="bg-white">  {/* ← 背景を必ず白に */}
      <div className="mx-auto w-full max-w-6xl border-t border-neutral-200 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Reveal>
          <h2 className="display-heading text-3xl sm:text-4xl">
            CLUB PARTNERS
          </h2>
          <p className="mt-2 mb-8 text-xs text-neutral-600">クラブパートナー</p>
        </Reveal>

        <Reveal>
          <ul className="grid grid-cols-2 items-center gap-3 sm:grid-cols-3 md:grid-cols-4">
            {DUMMY_PARTNERS.map((p) => (
              <li key={p.name} className="flex justify-center">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-24 w-full items-center justify-center border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-500"
                  aria-label={p.name}
                  title={p.name}
                >
                  <Image
                    src={p.logo}
                    width={240}
                    height={60}
                    alt={p.name}
                    className="h-10 w-auto object-contain"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <p className="mt-6 text-sm leading-7 text-neutral-600">
            クラブパートナーを募集しています。お問い合わせは{" "}
            <a href="/contact" className="underline underline-offset-4 hover:text-neutral-700">
              お問い合わせページ
            </a>
            からご連絡ください。
          </p>
        </Reveal>
      </div>
    </section>
  );
}
