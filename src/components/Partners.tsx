"use client";

import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import Image from "next/image";

type Partner = {
  name: string;
  logo: string;   // 画像パス（/public/partners/〜）
  url?: string;   // URLがある枠だけリンクにする
};

const PARTNERS: Partner[] = [
  { name: "シントウ株式会社", logo: "/partners/companyA.png", url: "https://example.com" },
  { name: "クラブパートナー募集中", logo: "/partners/companyB.png" },
  { name: "クラブパートナー募集中", logo: "/partners/companyC.png" },
  { name: "クラブパートナー募集中", logo: "/partners/companyD.png" },
  { name: "クラブパートナー募集中", logo: "/partners/companyE.png" },
  { name: "クラブパートナー募集中", logo: "/partners/companyF.png" },
  { name: "クラブパートナー募集中", logo: "/partners/companyG.png" },
  { name: "クラブパートナー募集中", logo: "/partners/companyH.png" },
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
            {PARTNERS.map((p) => {
              const url = p.url?.trim();
              const recruiting = p.name === "クラブパートナー募集中";
              const logo = recruiting
                ? <span className="text-center text-xs font-semibold leading-relaxed text-neutral-600 sm:text-sm"><span className="block whitespace-nowrap">クラブパートナー</span><span className="block">募集中</span></span>
                : <Image src={p.logo} width={240} height={60} alt={p.name} className="h-10 w-auto object-contain" />;
              const tileClass = "flex min-h-24 w-full items-center justify-center border border-neutral-200 bg-white " + (recruiting ? "p-3 sm:p-5" : "p-5");
              return (
              <li key={p.logo} className="flex justify-center">
                {url ? <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${tileClass} transition-colors hover:border-neutral-500`}
                  aria-label={p.name}
                  title={p.name}
                >
                  {logo}
                </a> : <div className={tileClass}>{logo}</div>}
              </li>
              );
            })}
          </ul>
        </Reveal>

      </div>
    </section>
  );
}
