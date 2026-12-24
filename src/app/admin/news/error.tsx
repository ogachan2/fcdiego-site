"use client";

import NewsUnavailable from "@/components/NewsUnavailable";

export default function AdminNewsError({ reset }: { reset: () => void }) {
  return <NewsUnavailable reset={reset} admin />;
}
