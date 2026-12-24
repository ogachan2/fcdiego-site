"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { NEWS_CATEGORIES, getNewsCategoryLabel } from "@/lib/news-categories";
import { toNewsDateInputValue } from "@/lib/news-date";
import { NEWS_IMAGE_ACCEPT, validateNewsImage } from "@/lib/news-image-rules";

type NewsFormValue = {
  title: string;
  category: string | null;
  date: Date;
  content: string;
  imageUrl: string | null;
  isPublished: boolean;
};

type Props = {
  action: (formData: FormData) => void | Promise<void>;
  news?: NewsFormValue;
  submitLabel: string;
};

export default function NewsForm({ action, news, submitLabel }: Props) {
  const [title, setTitle] = useState(news?.title ?? "");
  const [category, setCategory] = useState(news?.category ?? NEWS_CATEGORIES[0].value);
  const [date, setDate] = useState(toNewsDateInputValue(news?.date ?? new Date()));
  const [content, setContent] = useState(news?.content ?? "");
  const [status, setStatus] = useState(news?.isPublished ? "published" : "draft");
  const [removeImage, setRemoveImage] = useState(false);
  const [selectedImagePreview, setSelectedImagePreview] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const imagePreview = removeImage ? null : selectedImagePreview ?? news?.imageUrl ?? null;

  useEffect(() => {
    return () => { if (selectedImagePreview) URL.revokeObjectURL(selectedImagePreview); };
  }, [selectedImagePreview]);

  const previewText = useMemo(() => {
    return content.trim() || "本文を入力するとここにプレビューされます。";
  }, [content]);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <form
        action={action}
        onSubmit={(event) => { if (imageError) event.preventDefault(); }}
        className="space-y-6 border border-neutral-200/80 bg-white px-5 py-6 sm:px-6 sm:py-7"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <label htmlFor="title" className="block text-sm font-medium text-neutral-800">
              タイトル
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
              className="w-full border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-neutral-950 focus:outline-none focus:ring-2 focus:ring-neutral-300"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="category" className="block text-sm font-medium text-neutral-800">
              カテゴリ
            </label>
            <select
              id="category"
              name="category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="w-full border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-neutral-950 focus:outline-none focus:ring-2 focus:ring-neutral-300"
            >
              {NEWS_CATEGORIES.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="date" className="block text-sm font-medium text-neutral-800">
              掲載日
            </label>
            <input
              id="date"
              name="date"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="w-full border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-neutral-950 focus:outline-none focus:ring-2 focus:ring-neutral-300"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="content" className="block text-sm font-medium text-neutral-800">
            本文
          </label>
          <textarea
            id="content"
            name="content"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            required
            rows={12}
            className="w-full border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-neutral-950 focus:outline-none focus:ring-2 focus:ring-neutral-300"
          />
        </div>

        <div className="space-y-3">
          <label htmlFor="image" className="block text-sm font-medium text-neutral-800">
            画像
          </label>
          <input type="hidden" name="existingImageUrl" value={news?.imageUrl ?? ""} />
          <input type="hidden" name="status" value={status} />
          {removeImage ? <input type="hidden" name="removeImage" value="on" /> : null}
          <input
            ref={fileInput}
            id="image"
            name="image"
            type="file"
            accept={NEWS_IMAGE_ACCEPT}
            aria-describedby="news-image-help news-image-error"
            aria-invalid={Boolean(imageError)}
            onChange={(event) => {
              const file = event.target.files?.[0];
              const error = file ? validateNewsImage(file) : null;
              setImageError(error);
              if (error) return;
              if (file) {
                setRemoveImage(false);
                setSelectedImagePreview(URL.createObjectURL(file));
              } else {
                setSelectedImagePreview(null);
              }
            }}
            className="block w-full text-sm text-neutral-700 file:mr-4 file:border-0 file:bg-neutral-950 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-neutral-800"
          />
          <p id="news-image-help" className="text-xs leading-5 text-neutral-500">
            JPG / PNG / WebP、3MBまで。
          </p>
          <p id="news-image-error" role={imageError ? "alert" : undefined} className="text-sm text-red-700">{imageError}</p>

          {imagePreview ? (
            <div className="overflow-hidden border border-neutral-200 bg-white">
              <div className="relative aspect-[16/9]">
                <Image src={imagePreview} alt="" fill className="object-cover" unoptimized />
              </div>
            </div>
          ) : null}
          {news?.imageUrl ? (
            <label className="flex items-center gap-2 border-t border-neutral-200 px-3 py-2 text-sm text-neutral-700">
              <input
                type="checkbox"
                checked={removeImage}
                onChange={(event) => {
                  setRemoveImage(event.target.checked);
                  setSelectedImagePreview(null);
                  setImageError(null);
                  if (fileInput.current) fileInput.current.value = "";
                }}
                className="h-4 w-4 rounded border-neutral-300 text-neutral-600 focus:ring-neutral-300"
              />
              現在の画像を削除する
            </label>
          ) : null}
        </div>

        <fieldset className="space-y-3 border border-neutral-200 bg-white p-4">
          <legend className="px-1 text-sm font-medium text-neutral-800">公開状態</legend>
          <label className="flex items-center gap-3 text-sm text-neutral-800">
            <input
              type="radio"
              checked={status === "draft"}
              onChange={() => setStatus("draft")}
              className="h-4 w-4 border-neutral-300 text-neutral-600 focus:ring-neutral-300"
            />
            下書き
          </label>
          <label className="flex items-center gap-3 text-sm text-neutral-800">
            <input
              type="radio"
              checked={status === "published"}
              onChange={() => setStatus("published")}
              className="h-4 w-4 border-neutral-300 text-neutral-600 focus:ring-neutral-300"
            />
            公開
          </label>
        </fieldset>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="submit"
            disabled={Boolean(imageError)}
            className="inline-flex items-center justify-center bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {submitLabel}
          </button>
          <a
            href="/admin/news"
            className="inline-flex items-center justify-center border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-neutral-800 transition hover:border-neutral-950"
          >
            キャンセル
          </a>
        </div>
      </form>

      <aside className="h-fit border border-neutral-200/80 bg-white p-4 lg:sticky lg:top-24">
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="display-heading text-2xl text-neutral-500">
            プレビュー
          </p>
          <span
            className={[
              " px-2.5 py-0.5 text-[11px] font-semibold",
              status === "published"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-amber-50 text-amber-700",
            ].join(" ")}
          >
            {status === "published" ? "公開" : "下書き"}
          </span>
        </div>

        <article className="overflow-hidden border border-neutral-200 bg-white">
          <div className="relative aspect-[16/10] bg-neutral-100">
            {imagePreview ? (
              <Image src={imagePreview} alt="" fill className="object-cover" unoptimized />
            ) : (
              <div className="flex h-full items-center justify-center display-heading text-2xl text-neutral-400">
                画像なし
              </div>
            )}
          </div>
          <div className="p-4">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="bg-neutral-950 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                {getNewsCategoryLabel(category)}
              </span>
              <span className="text-xs text-neutral-500">{date}</span>
            </div>
            <h2 className="text-lg font-bold leading-snug text-neutral-950">
              {title || "タイトルを入力してください"}
            </h2>
            <p className="mt-3 line-clamp-4 whitespace-pre-wrap text-sm leading-6 text-neutral-600">
              {previewText}
            </p>
          </div>
        </article>
      </aside>
    </div>
  );
}
