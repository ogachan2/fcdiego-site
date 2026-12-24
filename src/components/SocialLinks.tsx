import { InstagramIcon, NoteIcon } from "@/components/SocialIcons";

export default function SocialLinks() {
  return (
    <nav aria-label="公式SNS・ブログ" className="grid grid-cols-2 gap-3">
      <a href="https://www.instagram.com/diego_pics_/" target="_blank" rel="noreferrer"
        className="group relative flex min-h-28 items-center overflow-hidden border border-neutral-200 px-5 py-6 transition-colors hover:border-neutral-500">
        <span className="relative z-10 inline-flex items-center gap-2 text-sm font-semibold"><InstagramIcon size={20} />Instagram <span aria-hidden="true">↗</span></span>
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-black/[0.055]"><InstagramIcon size={76} /></span>
      </a>
      <a href="https://note.com/fcdiego_1993" target="_blank" rel="noreferrer"
        className="group relative flex min-h-28 items-center overflow-hidden border border-neutral-200 px-5 py-6 transition-colors hover:border-neutral-500">
        <span className="relative z-10 text-sm font-semibold">note <span aria-hidden="true" className="ml-2">↗</span></span>
        <span className="pointer-events-none absolute -right-6 top-1/2 -translate-y-1/2 text-black/[0.055]"><NoteIcon size={176} /></span>
      </a>
    </nav>
  );
}
