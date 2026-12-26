import Image from "next/image";
import PageHero from "@/components/PageHero";
import { TEAM_NAMES } from "@/data/club-teams";

const teams = [
  { title: TEAM_NAMES.elan, members: "学部2〜4年生", description: "年度末の選手間投票で決まる選抜チームです。毎年、大学同好会の全国大会に出場しています！", league: "福岡地区社会人リーグ1部", image: "/teams/elan/hero.jpg" },
  { title: TEAM_NAMES.diego, members: "学部1〜4年生", description: "1年生から社会人リーグの試合に出場できます！", league: "福岡地区社会人リーグ3部", image: "/teams/diego/hero.jpg" },
  { title: TEAM_NAMES.oneheart, members: "学部1〜4年生", description: "大学からサッカーを始めたメンバーもいます。1年生から試合に出場できます！", league: "福岡地区社会人リーグ4部", image: "/teams/oneheart/hero.jpg" },
  { title: TEAM_NAMES.masters, members: "大学院生・社会人", description: "大学院から入ったメンバーもいます。", league: "福岡地区社会人リーグ1部", image: "/teams/masters/hero.jpg" },
];

export default function TeamsPage() {
  return (
    <>
      <PageHero page="teams" />
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <p className="max-w-2xl text-sm leading-7 sm:text-base sm:leading-8">ディエゴには4つのカテゴリがあります。土曜の活動に加えて、チームに所属して社会人リーグの試合にも出場できます！</p>
        {teams.map((team) => <section key={team.title} className="grid items-center gap-7 border-b border-neutral-200 pb-12 md:grid-cols-2 md:gap-12">
          <div>
            <h2 className="display-heading text-4xl sm:text-5xl">{team.title}</h2>
            <p className="mt-3 text-sm text-neutral-600">{team.members}</p>
            <p className="mt-6 max-w-md text-base leading-8">{team.description}</p>
            <p className="mt-4 text-sm leading-7 text-neutral-500">{team.league}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden"><Image src={team.image} alt={team.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" /></div>
        </section>)}
      </div>
    </>
  );
}
