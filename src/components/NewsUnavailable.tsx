"use client";

import Link from "next/link";
import { InstagramIcon } from "@/components/SocialIcons";

export default function NewsUnavailable({ reset, admin = false }: { reset: () => void; admin?: boolean }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <h2 className="text-xl font-semibold">{admin ? "管理画面を読み込めませんでした" : "お知らせを読み込めませんでした"}</h2>
      <p className="mt-4 text-sm leading-7">時間をおいて、もう一度お試しください。</p>
      {!admin && <p className="mt-2 text-sm leading-7">活動の様子はInstagramでも紹介しています。</p>}
      <div className="mt-6 flex flex-wrap items-center gap-6">
        <button type="button" onClick={reset} className="border border-neutral-300 px-5 py-3 text-sm transition-colors hover:border-neutral-950">もう一度読み込む</button>
        {!admin && <a href="https://www.instagram.com/diego_pics_/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-sm"><InstagramIcon size={20} />Instagram <span aria-hidden="true">↗</span></a>}
        <Link href="/" className="text-sm underline underline-offset-4">ホームへ</Link>
      </div>
    </section>
  );
}
