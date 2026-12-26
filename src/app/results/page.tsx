"use client";

import { useState } from "react";
import PageHero from "@/components/PageHero";
import { TEAM_NAMES } from "@/data/club-teams";
import { results } from "@/data/results";

const summaries = [
  {
    competition: "全国国公立大学同好会サッカー選手権大会",
    team: TEAM_NAMES.elan,
    records: [{ years: "2026年度", achievements: [{ stage: "", placing: "優勝" }] }],
  },
  {
    competition: "全国大学同好会サッカー選手権大会",
    team: TEAM_NAMES.elan,
    records: [
      { years: "2025年度", achievements: [{ stage: "九州予選", placing: "準優勝" }, { stage: "全国大会", placing: "10位" }] },
      { years: "2018・2019年度", achievements: [{ stage: "全国大会", placing: "2年連続準優勝" }] },
    ],
  },
  {
    competition: "ロイスタ春季リーグ",
    team: TEAM_NAMES.elan,
    records: [{ years: "2019〜2023年度", achievements: [{ stage: "", placing: "5連覇" }] }],
  },
  {
    competition: "福岡県社会人サッカーリーグ1部",
    team: TEAM_NAMES.elan,
    records: [{ years: "2021年度", achievements: [{ stage: "順位決定トーナメント", placing: "準優勝" }] }],
  },
  {
    competition: "福岡市社会人リーグ1部",
    team: TEAM_NAMES.masters,
    records: [{ years: "2019年度", achievements: [{ stage: "", placing: "優勝" }] }],
  },
];

export default function ResultsPage() {
  const [selectedYear, setSelectedYear] = useState<number | null>(results[0].year);
  const visibleResults = selectedYear === null ? results : results.filter(({ year }) => year === selectedYear);

  return (
    <>
      <PageHero page="results" />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <section aria-labelledby="results-highlights" className="border-b border-neutral-200 pb-12">
          <h2 id="results-highlights" className="text-2xl font-semibold sm:text-3xl">主な戦績</h2>
          <div className="mt-6 max-w-3xl space-y-6 text-sm leading-7 sm:text-base sm:leading-8">
            {summaries.map(({ competition, team, records }) => (
              <section key={competition}>
                <p className="display-heading mb-1 text-base text-neutral-600">{team}</p>
                <h3 className="text-base font-semibold sm:text-lg">{competition.split(/(サッカー選手権大会)/).map((part, index) => part === "サッカー選手権大会" ? <span key={index} className="inline-block">{part}</span> : part)}</h3>
                <ul className="mt-1">
                  {records.map(({ years, achievements }) => (
                    <li key={years}>
                      {years}：
                      {achievements.map(({ stage, placing }, index) => (
                        <span key={stage}>
                          {index > 0 && "・"}<span className="inline-block whitespace-nowrap sm:inline sm:whitespace-normal">{stage}{stage && " "}<span className="font-semibold">{placing}</span></span>
                        </span>
                      ))}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section aria-labelledby="results-by-year" className="pt-10">
        <h2 id="results-by-year" className="mb-3 text-lg font-semibold">年度別の戦績</h2>
        <nav aria-label="戦績を年度で絞り込み" className="mb-6 flex flex-wrap gap-x-5 gap-y-1 border-b border-neutral-300 sm:gap-x-7">
          {[null, ...results.map(({ year }) => year)].map((year) => (
            <button
              key={year ?? "all"}
              type="button"
              aria-label={year === null ? "すべての年度" : year + "年度"}
              aria-pressed={selectedYear === year}
              onClick={() => setSelectedYear(year)}
              className={"border-b-2 py-2 text-sm " + (selectedYear === year ? "border-neutral-950 font-semibold" : "border-transparent hover:border-neutral-950")}
            >
              {year ?? "すべて"}
            </button>
          ))}
        </nav>
        <section aria-label="戦績一覧" aria-live="polite" className="space-y-8">
          {visibleResults.map(({ year, items }) => (
            <section key={year} aria-labelledby={"y" + year}>
              <h3 id={"y" + year} className="mb-2 text-base font-semibold sm:text-lg">{year}年度</h3>
              <ul className="divide-y divide-neutral-200 border-y border-neutral-300 text-sm leading-7 sm:text-base sm:leading-8">
                {items.map(({ competition, stage, placing, team }) => (
                  <li key={[competition, stage, team].join("-")} className="py-3">
                    <p className="display-heading mb-1 text-base text-neutral-600">{TEAM_NAMES[team]}</p>
                    <span>{competition}</span>
                    {" "}
                    <span className="inline-block whitespace-nowrap sm:inline sm:whitespace-normal">{stage}{stage && " "}<span className="font-semibold">{placing}</span></span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </section>
        </section>
      </div>
    </>
  );
}
