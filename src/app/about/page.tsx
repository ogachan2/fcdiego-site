import Image from "next/image";
import PageHero from "@/components/PageHero";

const photos = ["/about/about5.JPEG", "/about/about6.JPEG", "/about/about7.JPEG", "/about/about8.JPEG", "/about/about9.JPEG", "/about/about10.JPEG"];

export default function AboutPage() {
  return (
    <>
      <PageHero page="about" />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <section className="grid items-center gap-8 pb-12 md:grid-cols-[1fr_240px] md:gap-16">
          <div>
            <h2 className="club-heading text-3xl sm:text-4xl">F.C.DIEGO</h2>
            <p className="mt-5 text-2xl font-semibold tracking-wide sm:text-3xl">強く、楽しく。</p>
            <p className="mt-6 text-sm leading-7 sm:text-base sm:leading-8">ディエゴは、九州大学を中心に活動するサッカーサークルです。<br />学部生・院生・社会人あわせて約150人が所属しています。</p>
            <p className="mt-4 text-sm leading-7 sm:text-base sm:leading-8">ELAN、DIEGO、ONE HEART、MASTERSの4カテゴリで、社会人リーグや大学同好会の大会に出場しています。</p>
          </div>
          <Image src="/emblem.PNG" alt="F.C.DIEGO" width={240} height={240} className="mx-auto h-auto w-40 object-contain md:w-full" />
        </section>
        <section className="grid gap-8 border-t border-neutral-200 py-10 sm:grid-cols-2">
          <div><h2 className="text-lg font-semibold">活動日時</h2><p className="mt-3 text-sm leading-7">毎週土曜 9:00〜13:00<br />日曜は社会人リーグなどの試合があります。</p></div>
          <div><h2 className="text-lg font-semibold">活動場所</h2><p className="mt-3 text-sm leading-7">今津運動公園、西南の杜湖畔公園、<br className="hidden sm:block" />九州大学多目的グラウンドなど</p></div>
        </section>
        <section aria-label="活動写真" className="grid grid-cols-2 gap-3 border-t border-neutral-200 pt-10 sm:grid-cols-3">
          {photos.map((src) => <div key={src} className="relative aspect-[4/3] overflow-hidden"><Image src={src} alt="" fill sizes="(min-width: 640px) 33vw, 50vw" className="object-cover" /></div>)}
        </section>
      </div>
    </>
  );
}
