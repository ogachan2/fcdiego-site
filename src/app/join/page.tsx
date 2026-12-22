import Image from "next/image";
import PageHero from "@/components/PageHero";
import { InstagramIcon } from "@/components/SocialIcons";

const recruitment = [
  { key: "PLAYER", title: "プレイヤー募集", image: "/join/player1.JPEG",
    text: "大学でもサッカーを続けたい人も、これから始めたい人も大歓迎です！他大学の学生や、2年生以上・大学院生も参加できます。",
    detail: "まずは土曜の活動に来てみてください。一緒にサッカーをしましょう！スパイクを持って、運動できる服装でお越しください。" },
  { key: "MANAGER", title: "マネージャー募集", image: "/join/manager2.JPEG",
    text: "サッカーが好きな人、マネージャーをやってみたい人を募集しています！高校でマネージャーをしていた人も、大学で初めて挑戦する人も歓迎です。",
    detail: "練習や試合のサポート、写真・動画の撮影、SNSの更新などをしています。プレイヤーと一緒に、ディエゴでのサークル生活を楽しみましょう！" },
];

export default function JoinPage() {
  return (
    <>
      <PageHero page="join" />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="space-y-12">
          {recruitment.map((item) => (
            <section key={item.key} className="grid items-center gap-7 border-b border-neutral-200 pb-12 md:grid-cols-[1.1fr_1fr] md:gap-12">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={item.image} alt={item.title} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover object-top" />
              </div>
              <div>
                <h2 className="display-heading text-5xl sm:text-6xl">{item.key}</h2>
                <p className="mt-3 text-lg font-semibold">{item.title}</p>
                <p className="mt-6 max-w-md text-sm leading-7">{item.text}</p>
                <p className="mt-4 max-w-md text-sm leading-7">{item.detail}</p>
              </div>
            </section>
          ))}
        </div>
        <section className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div><h2 className="text-xl font-semibold">活動への参加・見学</h2><p className="mt-3 text-sm leading-7">参加・見学を希望する方は、InstagramのDMでご連絡ください。ディエゴについて聞きたいことがある方も、お気軽にどうぞ！</p></div>
          <a href="https://www.instagram.com/diego_pics_/" target="_blank" rel="noreferrer"
            className="inline-flex w-fit items-center gap-5 bg-neutral-950 px-6 py-4 text-sm font-semibold text-white">
            <InstagramIcon size={20} />Instagram <span aria-hidden="true">↗</span>
          </a>
        </section>
      </div>
    </>
  );
}
