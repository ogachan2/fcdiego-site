import Image from "next/image";
import PageHero from "@/components/PageHero";

const teams = [
  { title: "F.C.ELAN", description: "年度末の選手投票で選ばれる、ディエゴの選抜チームです。同好会日本一を目指し、全国大会に挑みます。", league: "福岡地区社会人リーグ1部", image: "/teams/elan/hero.jpg" },
  { title: "F.C.DIEGO", description: "1年生から所属できるチームです。練習や試合に取り組みながら、ELAN入りを目指すメンバーもいます。", league: "福岡地区社会人リーグ3部", image: "/teams/diego/hero.jpg" },
  { title: "ONE HEART", description: "1年生から所属できるチームです。初心者から経験者まで、サッカーを楽しみながらリーグ戦に出場しています。", league: "福岡地区社会人リーグ4部", image: "/teams/oneheart/hero.jpg" },
  { title: "F.C.DIEGO MASTERS", description: "大学院生と社会人で構成されるチームです。研究や仕事と両立しながら、リーグ戦や練習に参加しています。", league: "福岡地区社会人リーグ1部", image: "/teams/masters/hero.jpg" },
];

export default function TeamsPage() {
  return (
    <>
      <PageHero page="teams" />
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <p className="max-w-2xl text-sm leading-7 sm:text-base sm:leading-8">ディエゴには、ELAN、DIEGO、ONE HEART、MASTERSの4つのカテゴリがあります。</p>
        {teams.map((team) => <section key={team.title} className="grid items-center gap-7 border-b border-neutral-200 pb-12 md:grid-cols-2 md:gap-12">
          <div><h2 className="display-heading text-4xl sm:text-5xl">{team.title}</h2><p className="mt-5 max-w-md text-sm leading-7">{team.description}</p><p className="mt-4 text-xs text-neutral-500">{team.league}</p></div>
          <div className="relative aspect-[4/3] overflow-hidden"><Image src={team.image} alt={team.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" /></div>
        </section>)}
      </div>
    </>
  );
}
