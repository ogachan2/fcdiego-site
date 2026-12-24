"use client";

import PageHero from "@/components/PageHero";
import NewsUnavailable from "@/components/NewsUnavailable";

export default function NewsError({ reset }: { reset: () => void }) {
  return <><PageHero page="news" /><NewsUnavailable reset={reset} /></>;
}
