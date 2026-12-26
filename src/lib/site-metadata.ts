import type { Metadata } from "next";

const SITE_TITLE = "九州大学サッカーサークル F.C.DIEGO｜公式サイト";
const SITE_DESCRIPTION = "九州大学の学生を中心に活動するサッカーサークル、F.C.DIEGOの公式サイト。活動内容、カテゴリ紹介、戦績、メンバー募集をご案内しています。";
const SITE_URL = "https://fcdiego-site.vercel.app";
const SHARE_IMAGE = {
  url: "/hero1.jpg",
  width: 1567,
  height: 861,
  alt: "F.C.DIEGOのサッカーの試合風景",
};

export function createSiteMetadata(pageTitle?: string, path = "/", description = SITE_DESCRIPTION): Metadata {
  const title = pageTitle ? `${pageTitle}｜${SITE_TITLE}` : SITE_TITLE;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ja_JP",
      siteName: "F.C.DIEGO 公式サイト",
      title,
      description,
      url: path,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: SHARE_IMAGE.url, alt: SHARE_IMAGE.alt }],
    },
  };
}
