"use client";

import Link from "next/link";

import { useLocale } from "@/i18n/LocaleProvider";

export function Footer() {
  const { t } = useLocale();
  return (
    <footer className="mt-auto border-t border-line/80 bg-paper/80">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-sm text-muted">
        <p>
          OSMA · {t("footerLicense")} · Mwila Alfred Walima
        </p>
        <p className="flex flex-wrap gap-3">
          <Link href="/learn/start-here" className="hover:text-rust">
            {t("navStart")}
          </Link>
          <a href="https://github.com/Walima15/OpenSource-Mentor-AI" className="hover:text-rust">
            GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}
