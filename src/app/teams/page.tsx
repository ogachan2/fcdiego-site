import Image from "next/image";
import PageHero from "@/components/PageHero";

const teams = [
  { title: "F.C.ELAN", members: "学部2〜4年生", description: "年度末の選手間投票でメンバーが決まる、ディエゴの選抜チームです。社会人リーグに加え、大学同好会の全国大会でも日本一を目指しています。", league: "福岡地区社会人リーグ1部", image: "/teams/elan/hero.jpg" },
  { title: "F.C.DIEGO", members: "学部1〜4年生", description: "1年生から入れるチームです。ELANを目指すメンバーや、ELANでプレーしていたメンバーも所属しています。", league: "福岡地区社会人リーグ3部", image: "/teams/diego/hero.jpg" },
  { title: "ONE HEART", members: "学部1〜4年生", description: "1年生から入れるチームで、大学からサッカーを始めたメンバーもいます。試合にも出ながら、サッカーを楽しみたい人におすすめです！", league: "福岡地区社会人リーグ4部", image: "/teams/oneheart/hero.jpg" },
  { title: "F.C.DIEGO MASTERS", members: "大学院生・社会人", description: "大学院生と社会人のチームです。学部時代からディエゴにいるメンバーも、大学院から入ったメンバーも所属しています。", league: "福岡地区社会人リーグ1部", image: "/teams/masters/hero.jpg" },
];

export default function TeamsPage() {
  return (
    <>
      <PageHero page="teams" />
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <p className="max-w-2xl text-sm leading-7 sm:text-base sm:leading-8">ディエゴには、ELAN、DIEGO、ONE HEART、MASTERSの4つのチームがあります。土曜の活動だけでなく試合にも出たい人は、チームに入って社会人リーグに参加できます！</p>
        {teams.map((team) => <section key={team.title} className="grid items-center gap-7 border-b border-neutral-200 pb-12 md:grid-cols-2 md:gap-12">
          <div><h2 className="display-heading text-4xl sm:text-5xl">{team.title}</h2><p className="mt-3 text-sm text-neutral-600">{team.members}</p><p className="mt-5 max-w-md text-sm leading-7">{team.description}</p><p className="mt-4 text-xs text-neutral-500">{team.league}</p></div>
          <div className="relative aspect-[4/3] overflow-hidden"><Image src={team.image} alt={team.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" /></div>
        </section>)}
      </div>
    </>
  );
}
