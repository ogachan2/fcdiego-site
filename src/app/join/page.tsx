import { createSiteMetadata } from "@/lib/site-metadata";

import Image from "next/image";
import PageHero from "@/components/PageHero";
import { InstagramIcon } from "@/components/SocialIcons";

export const metadata = createSiteMetadata("メンバー募集", "/join", "F.C.DIEGOではプレイヤー・マネージャーを募集しています。募集内容と、活動への参加・見学の連絡先をご案内します。");

const recruitment = [
  { key: "PLAYER", title: "プレイヤー募集", image: "/join/player1.JPEG", imageAlt: "グラウンドで笑い合うメンバー",
    text: "大学でもサッカーを続けたい人も、これから始めたい人も大歓迎です！",
    detail: "九州大学以外の学生も参加できます。2年生以上や大学院生も歓迎です！" },
  { key: "MANAGER", title: "マネージャー募集", image: "/join/manager2.JPEG", imageAlt: "集合写真を撮影するメンバー",
    text: "サッカーに詳しくなくても大歓迎です！",
    detail: "練習や試合、合宿なども一緒に楽しみましょう！写真や動画の撮影、SNSの更新などもお願いしています！" },
];

function keepPhrasesTogether(text: string) {
  return text.split(/(これから始めたい人も大歓迎です！|大歓迎です！|SNSの更新なども|お願いしています！)/).map((part, index) => (
    /^(これから始めたい人も大歓迎です！|大歓迎です！|SNSの更新なども|お願いしています！)$/.test(part)
      ? <span key={index} className="inline-block">{part}</span>
      : part
  ));
}

export default function JoinPage() {
  return (
    <>
      <PageHero page="join" />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="space-y-12">
          {recruitment.map((item) => (
            <section key={item.key} className="grid items-center gap-7 border-b border-neutral-200 pb-12 md:grid-cols-[1.1fr_1fr] md:gap-12">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover object-top" />
              </div>
              <div>
                <h2 className="display-heading text-5xl sm:text-6xl">{item.key}</h2>
                <p className="mt-3 text-lg font-semibold">{item.title}</p>
                <p className="mt-6 max-w-md text-pretty text-sm leading-7">{keepPhrasesTogether(item.text)}</p>
                <p className="mt-4 max-w-md text-sm leading-7">{(item.detail.match(/[^。！？]+[。！？]?/g) ?? []).map((sentence) => <span key={sentence} className="block text-balance">{keepPhrasesTogether(sentence)}</span>)}</p>
              </div>
            </section>
          ))}
        </div>
        <section className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div><h2 className="text-xl font-semibold">活動への参加・見学</h2><p className="mt-3 text-pretty text-sm leading-7">参加・見学のご連絡や質問は、<span className="inline-block">InstagramのDMからお願いします。</span></p></div>
          <a href="https://www.instagram.com/diego_pics_/" target="_blank" rel="noreferrer"
            className="inline-flex w-fit items-center gap-5 bg-neutral-950 px-6 py-4 text-sm font-semibold text-white">
            <InstagramIcon size={20} />Instagram <span aria-hidden="true">↗</span>
          </a>
        </section>
      </div>
    </>
  );
}
