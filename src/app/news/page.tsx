import Link from "next/link";
import PageHero from "@/components/PageHero";
import { getNewsCategoryLabel } from "@/lib/news-categories";
import { formatNewsDate, getPublishedNewsList } from "@/lib/news";

export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const news = await getPublishedNewsList();

  return (
    <>
      <PageHero page="news" />
      <section aria-label="お知らせ一覧" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {news.length === 0 ? (
          <p className="text-sm text-neutral-600">現在、お知らせはありません。</p>
        ) : (
          <div className="border-t border-neutral-200">
            {news.map((item) => (
              <Link key={item.id} href={`/news/${item.id}`} className="group block border-b border-neutral-200 py-6 transition-colors hover:bg-white">
                <article className="grid gap-3 sm:grid-cols-[160px_1fr_auto] sm:items-center">
                  <div>
                    <time className="block text-sm" dateTime={item.date.toISOString()}>{formatNewsDate(item.date)}</time>
                    <p className="mt-1 text-xs text-neutral-500">{getNewsCategoryLabel(item.category)}</p>
                  </div>
                  <h2 className="text-base font-semibold leading-7 sm:text-lg">{item.title}</h2>
                  <span aria-hidden="true" className="hidden text-xl sm:block">→</span>
                </article>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
