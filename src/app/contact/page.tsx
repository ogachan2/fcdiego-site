import { createSiteMetadata } from "@/lib/site-metadata";

import Image from "next/image";
import PageHero from "@/components/PageHero";
import { InstagramIcon } from "@/components/SocialIcons";

export const metadata = createSiteMetadata("お問い合わせ", "/contact", "F.C.DIEGOへの練習参加・見学、練習試合のお申し込み、クラブパートナーに関するお問い合わせを公式InstagramのDMで受け付けています。");

export default function ContactPage() {
  return (
    <>
      <PageHero page="contact" />
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 sm:py-16 md:grid-cols-2 md:gap-14 lg:px-8">
        <div>
          <p className="max-w-md text-balance text-sm leading-8 sm:text-base"><span className="inline-block">練習への参加・見学、</span><span className="inline-block">練習試合のお申し込みは、</span><span className="inline-block">InstagramのDMからお願いします。</span></p>
          <p className="mt-4 max-w-md text-balance text-sm leading-8 sm:text-base"><span className="inline-block">クラブパートナーに関する</span><span className="inline-block">お問い合わせ・ご相談も承っております。</span></p>
          <a href="https://www.instagram.com/diego_pics_/" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-5 bg-neutral-950 px-6 py-4 text-sm font-semibold text-white"><InstagramIcon size={20} />Instagram <span aria-hidden="true">↗</span></a>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image src="/join/player3.JPEG" alt="グラウンドに集まったディエゴのメンバー" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-contain" />
        </div>
      </div>
    </>
  );
}
