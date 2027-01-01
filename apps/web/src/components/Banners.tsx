"use client";

import { isDemoMode } from "@/demo/mode";
import { useLocale } from "@/i18n/LocaleProvider";

export function Banners() {
  const { t, draft } = useLocale();
  const demo = isDemoMode();
  if (!demo && !draft) return null;
  return (
    <div className="border-b border-line bg-card/90">
      {demo ? (
        <p className="mx-auto max-w-6xl px-4 py-2 text-sm text-ink" data-testid="demo-banner">
          {t("demoBanner")}
        </p>
      ) : null}
      {draft ? (
        <p className="mx-auto max-w-6xl px-4 py-2 text-sm text-rust" data-testid="draft-banner">
          {t("draftBanner")}
        </p>
      ) : null}
    </div>
  );
}
