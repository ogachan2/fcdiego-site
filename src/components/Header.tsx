"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { InstagramIcon, NoteIcon } from "@/components/SocialIcons";

const navItems = [
  { href: "/", label: "HOME", sub: "ホーム" },
  { href: "/about", label: "ABOUT", sub: "クラブ紹介" },
  { href: "/teams", label: "TEAMS", sub: "カテゴリ紹介" },
  { href: "/results", label: "RESULTS", sub: "過去の戦績" },
  { href: "/join", label: "JOIN", sub: "メンバー募集" },
  { href: "/contact", label: "CONTACT", sub: "お問い合わせ" },
] as const;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    if (!menu) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    if (desktop.matches) {
      setOpen(false);
      return;
    }
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const background = Array.from(document.body.children)
      .filter((element): element is HTMLElement => element instanceof HTMLElement && !element.contains(menu) && !["SCRIPT", "STYLE", "LINK"].includes(element.tagName))
      .map((element) => ({ element, inert: element.inert }));
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    background.forEach(({ element }) => { element.inert = true; });
    closeButtonRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const controls = Array.from(menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex="0"]'))
        .filter((element) => element.tabIndex >= 0 && element.getClientRects().length > 0);
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (!first || !last) return;
      if (!menu.contains(document.activeElement) || (event.shiftKey && document.activeElement === first)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const onFocusIn = (event: FocusEvent) => {
      if (event.target instanceof Node && !menu.contains(event.target)) {
        closeButtonRef.current?.focus({ preventScroll: true });
      }
    };
    const onBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);
    desktop.addEventListener("change", onBreakpointChange);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
      desktop.removeEventListener("change", onBreakpointChange);
      background.forEach(({ element, inert }) => { element.inert = inert; });
      document.body.style.overflow = prev;
      if (previousFocus?.isConnected) {
        const target = previousFocus.getClientRects().length > 0 ? previousFocus : document.querySelector<HTMLElement>("header a");
        target?.focus({ preventScroll: true });
      }
    };
  }, [open]);

  return (
    <>
      <header
        className={[
          "sticky top-0 z-50 border-b border-neutral-200 bg-white transition-all duration-300",
          "shadow-none",
        ].join(" ")}
      >
        <div
          className={[
            "mx-auto flex max-w-6xl items-center justify-between px-4 transition-all duration-300",
            scrolled ? "h-14" : "h-20",
          ].join(" ")}
        >
          <Link
            href="/"
            className={[
              "club-heading group flex items-center gap-2.5 transition-all duration-300",
              scrolled ? "text-lg" : "text-2xl",
            ].join(" ")}
          >
            <Image
              src="/emblem.PNG"
              alt="F.C.DIEGO emblem"
              width={40}
              height={40}
              className="object-contain transition duration-300 group-hover:scale-105"
            />
            <span>F.C.DIEGO</span>
          </Link>

          <nav className="relative hidden h-full items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    "group relative flex h-full min-w-[74px] flex-col items-center justify-center px-2 py-2 text-xs",
                    "transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950",
                    active ? "text-neutral-950" : "text-neutral-600",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "absolute inset-x-2 bottom-0 h-0.5 bg-neutral-950 transition-opacity duration-200",
                      active
                        ? "scale-100 opacity-100"
                        : "scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100",
                    ].join(" ")}
                  />
                  <span
                    className={[
                      "display-heading relative z-10 text-[25px] transition-colors duration-200",
                      active ? "text-neutral-950" : "group-hover:text-neutral-950",
                    ].join(" ")}
                  >
                    {item.label}
                  </span>
                  <span
                    className={[
                      "relative z-10 mt-0.5 text-[10px] leading-none transition duration-300",
                      active
                        ? "text-neutral-600"
                        : "text-neutral-500 group-hover:text-neutral-700",
                    ].join(" ")}
                  >
                    {item.sub}
                  </span>
                </Link>
              );
            })}

            <div className="ml-3 flex items-center gap-2 border-l border-neutral-200 pl-3">
              <a
                href="https://www.instagram.com/diego_pics_/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Instagram"
                className="inline-flex h-9 w-9 items-center justify-center text-neutral-800 transition-opacity hover:opacity-50"
              >
                <InstagramIcon size={16} />
              </a>

              <a
                href="https://note.com/fcdiego_1993"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open note"
                className="inline-flex h-9 w-9 items-center justify-center text-neutral-800 transition-opacity hover:opacity-50"
              >
                <NoteIcon size={28} />
              </a>
            </div>
          </nav>

          <button
            type="button"
            aria-label="メニューを開く"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
            className="inline-flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span className="h-px w-6 bg-neutral-950" />
            <span className="h-px w-6 bg-neutral-950" />
            <span className="h-px w-6 bg-neutral-950" />
          </button>
        </div>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        className={[
          "fixed inset-0 z-[9999] lg:hidden",
          "transition-opacity duration-300",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
        role="dialog"
        aria-label="メニュー"
        aria-modal="true"
        aria-hidden={!open}
        inert={!open}
      >
        <button
          aria-label="Close menu backdrop"
          tabIndex={-1}
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
        />

        <aside
          className={[
            "absolute right-0 top-0 flex h-full w-80 max-w-[86%] flex-col overflow-hidden",
            "border-l border-neutral-200 bg-white",
            "transform transition-transform duration-300 ease-out",
            open ? "translate-x-0" : "translate-x-full",
          ].join(" ")}
        >
          <div className="relative border-b border-neutral-200 px-5 py-5">
            <div className="hidden" />
            <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Image
                src="/emblem.PNG"
                alt="F.C.DIEGO emblem"
                width={28}
                height={28}
                className="rounded-full object-contain"
              />
              <div>
                <span className="display-heading block text-3xl">
                  F.C.DIEGO
                </span>
                <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.24em] text-neutral-500">
                  メニュー
                </span>
              </div>
            </div>
            <button
              ref={closeButtonRef}
              aria-label="メニューを閉じる"
              onClick={() => setOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center transition-opacity hover:opacity-50"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </button>
            </div>
          </div>

          <nav className="min-h-0 flex-1 overflow-y-auto px-6 py-2">
            <ul className="text-base">
              {navItems.map((item, index) => (
                <li
                  key={item.href}
                  className={[
                    "transition-all duration-400 ease-out",
                    open
                      ? "translate-x-0 opacity-100"
                      : "translate-x-2 opacity-0",
                  ].join(" ")}
                  style={{
                    transitionDelay: open ? `${0.06 * (index + 1)}s` : "0s",
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={[
                      "group relative block border-b border-neutral-200 py-4 transition-colors duration-200",
                      "hover:text-neutral-950",
                      pathname === item.href ||
                      (item.href !== "/" && pathname.startsWith(item.href))
                        ? "text-neutral-950"
                        : "text-neutral-500",
                    ].join(" ")}
                  >
                    <span className="relative z-10 flex items-center justify-between gap-4">
                      <span>
                        <span className="display-heading block text-3xl">
                          {item.label}
                        </span>
                        <span
                          className={[
                            "mt-1 block text-[11px] leading-none",
                            pathname === item.href ||
                            (item.href !== "/" && pathname.startsWith(item.href))
                              ? "text-neutral-600"
                              : "text-neutral-500",
                          ].join(" ")}
                        >
                          {item.sub}
                        </span>
                      </span>
                      <span
                        className={[
                          "text-lg transition-opacity duration-200",
                          pathname === item.href ||
                          (item.href !== "/" && pathname.startsWith(item.href))
                            ? "opacity-100"
                            : "opacity-0 group-hover:opacity-100",
                        ].join(" ")}
                      >
                        →
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div
            className={[
              "flex shrink-0 items-center justify-between border-t border-neutral-200 px-6 py-4",
              "transition-all duration-400 ease-out",
              open ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
            ].join(" ")}
            style={{ transitionDelay: open ? "0.42s" : "0s" }}
          >
            <span className="display-heading text-2xl">SOCIAL</span>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/diego_pics_/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                aria-label="Open Instagram"
                className="inline-flex h-9 w-9 items-center justify-center transition-opacity hover:opacity-50"
              >
                <InstagramIcon size={16} />
              </a>

              <a
                href="https://note.com/fcdiego_1993"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                aria-label="Open note"
                className="inline-flex h-9 w-9 items-center justify-center transition-opacity hover:opacity-50"
              >
                <NoteIcon size={30} />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
