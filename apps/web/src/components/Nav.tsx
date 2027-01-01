"use client";

import Link from "next/link";

import { useLocale, type Locale } from "@/i18n/LocaleProvider";

export function Nav() {
  const { t, locale, setLocale } = useLocale();
  const links = [
    { href: "/learn/start-here", label: t("navStart") },
    { href: "/learn", label: t("navLearn") },
    { href: "/projects", label: t("navProjects") },
    { href: "/workspace", label: t("navWorkspace") },
    { href: "/chat", label: t("navMentor") },
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-line/80 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-serif text-xl tracking-tight text-ink">{t("brand")}</span>
          <span className="hidden text-sm text-muted sm:inline">{t("brandLong")}</span>
        </Link>
        <nav className="flex flex-wrap items-center gap-1 text-sm">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-full px-3 py-1.5 text-ink hover:bg-card">
              {link.label}
            </Link>
          ))}
          <label className="ml-1 flex items-center gap-2 text-xs text-muted">
            <span className="sr-only">{t("language")}</span>
            <select
              aria-label={t("language")}
              className="rounded-full border border-line bg-card px-2 py-1 text-ink"
              value={locale}
              onChange={(event) => setLocale(event.target.value as Locale)}
            >
              <option value="en">{t("langEn")}</option>
              <option value="bem">{t("langBem")} (draft)</option>
              <option value="nya">{t("langNya")} (draft)</option>
            </select>
          </label>
        </nav>
      </div>
    </header>
  );
}
