import { createSiteMetadata } from "@/lib/site-metadata";

export const metadata = createSiteMetadata(
  "戦績",
  "/results",
  "F.C.DIEGOの主な戦績と年度別の大会結果。全国大会、社会人リーグなどの成績を掲載しています。",
);

export default function ResultsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
