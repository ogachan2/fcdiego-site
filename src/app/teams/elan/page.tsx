import { InstagramIcon } from "@/components/SocialIcons";
// 例: src/app/teams/elan/page.tsx  （diego/oneheart/masters も同様）
import Image from "next/image";
import Reveal from "@/components/Reveal";
import BannerStrip from "@/components/BannerStrip";

export default function TeamElanPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16 space-y-16">
      <Reveal>
        <section className="text-center">
          <div className="flex justify-center mb-4">
            <Image src="/emblem.PNG" alt="F.C. DIEGO emblem" width={120} height={120} />
          </div>
          <h1 className="text-3xl font-extrabold mb-2">F.C.ELAN</h1>
          <p className="text-neutral-700 max-w-2xl mx-auto">
            競技志向のトップカテゴリ。九州大会・全国大会を見据えたトレーニングと試合に臨みます。
          </p>
        </section>
      </Reveal>

      <Reveal>
        <section>
          <h2 className="text-2xl font-bold mb-4">About</h2>
          <ul className="text-neutral-700 space-y-2">
            <li>・活動方針：競技力の最大化と組織力の両立</li>
            <li>・主な活動：週末の試合／平日トレーニング（任意）</li>
            <li>・主将：兵頭遼馬（3年）</li>
          </ul>
        </section>
      </Reveal>

      <Reveal>
        <section>
          <BannerStrip
            images={[
              "/teams/elan/hero.jpg",
              "/teams/elan/sub1.jpg",
              "/teams/elan/sub2.jpg",
              "/teams/elan/sub3.jpg",
            ]}
            height={180}
            speedSec={25}
          />
        </section>
      </Reveal>

      <Reveal>
        <section>
          <h2 className="text-2xl font-bold mb-4">Links</h2>
          <p className="text-neutral-700">
            最新情報は <a className="text-blue-600 underline" href="/results">Results</a> や
            <a className="ml-1 inline-flex items-center gap-2 underline underline-offset-4" href="https://www.instagram.com/diego_pics_/" target="_blank" rel="noopener noreferrer"><InstagramIcon size={20} />Instagram</a> へ。
          </p>
        </section>
      </Reveal>
    </div>
  );
}
