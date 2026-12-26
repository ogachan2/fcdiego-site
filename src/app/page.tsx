import Image from "next/image";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import SocialLinks from "@/components/SocialLinks";

const pages = [
  { href: "/about", title: "ABOUT", label: "クラブ紹介", image: "/top/top1.JPEG" },
  { href: "/teams", title: "TEAMS", label: "カテゴリ紹介", image: "/join/player2.JPEG" },
  { href: "/results", title: "RESULTS", label: "戦績", image: "/top/top3.JPEG" },
];

export default function HomePage() {
  return (
    <div>
      <HeroSlider />
      <div className="bg-neutral-950 px-4 py-4 text-white">
        <div className="display-heading mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 text-xl uppercase sm:text-2xl">
          <span>Kyushu University Football Circle</span>
          <span className="text-neutral-400">Since 1993</span>
        </div>
      </div>
      <section aria-label="クラブ案内" className="mx-auto grid max-w-6xl gap-7 px-4 py-14 sm:px-6 lg:grid-cols-3 lg:px-8">
        {pages.map((page) => (
          <Link key={page.href} href={page.href} className="group block">
            <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
              <Image src={page.image} alt="" fill sizes="(min-width: 1024px) 352px, 100vw"
                className="object-cover transition duration-300 group-hover:scale-[1.02]" />
            </div>
            <div className="flex items-center justify-between border-b border-neutral-300 py-5">
              <div><h2 className="card-title">{page.title}</h2><p className="mt-1 text-xs text-neutral-600">{page.label}</p></div>
              <span aria-hidden="true" className="text-xl">→</span>
            </div>
          </Link>
        ))}
      </section>
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-14 sm:px-6 md:grid-cols-2 lg:px-8">
        <div className="border-t border-neutral-300 pt-6">
          <h2 className="display-heading text-3xl">SOCIAL</h2>
          <div className="mt-5"><SocialLinks /></div>
        </div>
        <Link href="/join" className="flex items-center justify-between border-t border-neutral-300 py-6">
          <div><h2 className="display-heading text-3xl">JOIN US</h2><p className="mt-2 text-sm">プレイヤー・マネージャー募集</p></div>
          <span aria-hidden="true" className="text-xl">→</span>
        </Link>
      </section>
    </div>
  );
}
