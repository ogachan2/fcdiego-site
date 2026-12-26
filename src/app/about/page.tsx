import { createSiteMetadata } from "@/lib/site-metadata";

import Image from "next/image";
import PageHero from "@/components/PageHero";

export const metadata = createSiteMetadata("クラブ紹介", "/about", "九州大学の学生を中心に約150人が所属するF.C.DIEGO。活動日時・場所や、サークルの活動を紹介します。");

const photos = [
  { src: "/about/about5.JPEG", alt: "グラウンドで円陣を組むメンバー" },
  { src: "/about/about6.JPEG", alt: "グラウンドでハイタッチするメンバー" },
  { src: "/about/about11.JPEG", alt: "グラウンドでの集合写真" },
  { src: "/about/about8.JPEG", alt: "街中での集合写真" },
  { src: "/top/top1.JPEG", alt: "観客席に並んだディエゴのメンバーの集合写真" },
  { src: "/about/about10.JPEG", alt: "テーマパークでの集合写真" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero page="about" />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <section className="grid items-center gap-8 pb-12 md:grid-cols-[1fr_240px] md:gap-16">
          <div>
            <h2 className="club-heading text-3xl sm:text-4xl">F.C.DIEGO</h2>
            <p className="mt-6 text-pretty text-sm leading-7 sm:text-base sm:leading-8">F.C.DIEGOは、九州大学の学生を中心に約150人が所属するサッカーサークルです！<br />「楽しく・強く」をモットーに、毎週土曜の9時から<span className="inline-block">13時まで、</span>福岡市内の<span className="inline-block">グラウンドで</span><span className="inline-block">活動しています。</span></p>
            <p className="mt-4 text-pretty text-sm leading-7 sm:text-base sm:leading-8">福岡大学、西南学院大学、福岡女子大学、専門学校などの学生も所属しています。</p>
            <p className="mt-4 text-pretty text-sm leading-7 sm:text-base sm:leading-8">土曜の活動は紅白戦が中心です。合宿や学年戦などの<span className="inline-block">イベントもあります。</span></p>
          </div>
          <Image src="/emblem.PNG" alt="F.C.DIEGO" width={240} height={240} className="mx-auto h-auto w-40 object-contain md:w-full" />
        </section>
        <section className="grid gap-8 border-t border-neutral-200 py-10 sm:grid-cols-2">
          <div><h2 className="text-lg font-semibold">活動日時</h2><p className="mt-3 text-sm leading-7">土曜：活動 9:00〜13:00<br />日曜：社会人リーグなどの試合</p></div>
          <div><h2 className="text-lg font-semibold">活動場所</h2><p className="mt-3 text-pretty text-sm leading-7">{["今津運動公園、", "西南の杜湖畔公園、", "九州大学多目的グラウンドなど"].map((place) => <span key={place} className="inline-block">{place}</span>)}</p></div>
        </section>
        <section aria-label="活動写真" className="grid grid-cols-2 gap-3 border-t border-neutral-200 pt-10 sm:grid-cols-3">
          {photos.map(({ src, alt }) => <div key={src} className="relative aspect-[4/3] overflow-hidden"><Image src={src} alt={alt} fill sizes="(min-width: 640px) 33vw, 50vw" className="object-cover" /></div>)}
        </section>
      </div>
    </>
  );
}
