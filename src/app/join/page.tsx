import Image from "next/image";
import PageHero from "@/components/PageHero";
import { InstagramIcon } from "@/components/SocialIcons";

const recruitment = [
  { key: "PLAYER", title: "プレイヤー募集", image: "/join/player1.JPEG",
    text: "大学生・大学院生を募集しています。初心者・経験者ともに歓迎します。",
    label: "持ち物", items: ["スパイク", "運動できる服装", "飲み物"] },
  { key: "MANAGER", title: "マネージャー募集", image: "/join/manager2.JPEG",
    text: "練習や試合をサポートするマネージャーを募集しています。未経験の方も歓迎します。",
    label: "主な活動", items: ["練習・試合のサポート", "写真・動画の撮影", "SNSの更新"] },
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
                <h3 className="mt-7 text-sm font-semibold">{item.label}</h3>
                <ul className="mt-2 list-inside list-disc text-sm leading-8">{item.items.map((text) => <li key={text}>{text}</li>)}</ul>
              </div>
            </section>
          ))}
        </div>
        <section className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div><h2 className="text-xl font-semibold">練習参加・見学</h2><p className="mt-3 text-sm leading-7">参加希望の方は、InstagramのDMでご連絡ください。</p></div>
          <a href="https://www.instagram.com/diego_pics_/" target="_blank" rel="noreferrer"
            className="inline-flex w-fit items-center gap-5 bg-neutral-950 px-6 py-4 text-sm font-semibold text-white">
            <InstagramIcon size={20} />Instagram <span aria-hidden="true">↗</span>
          </a>
        </section>
      </div>
    </>
  );
}
