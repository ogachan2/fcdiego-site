import Image from "next/image";
import PageHero from "@/components/PageHero";
import { InstagramIcon } from "@/components/SocialIcons";

export default function ContactPage() {
  return (
    <>
      <PageHero page="contact" />
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 sm:py-16 md:grid-cols-2 md:gap-14 lg:px-8">
        <div>
          <p className="text-sm leading-8 sm:text-base">活動への参加や練習試合のお申し込みなどは、InstagramのDMで受け付けています。お気軽にご連絡ください！</p>
          <a href="https://www.instagram.com/diego_pics_/" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-5 bg-neutral-950 px-6 py-4 text-sm font-semibold text-white"><InstagramIcon size={20} />Instagram <span aria-hidden="true">↗</span></a>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image src="/about/about7.JPEG" alt="F.C.DIEGO" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
      </div>
    </>
  );
}
