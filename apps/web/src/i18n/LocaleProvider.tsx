"use client";

import { createContext, useContext, useEffect, useMemo, useSyncExternalStore } from "react";

import { bem } from "./bem";
import { en, type MessageKey, type Messages } from "./en";
import { nya } from "./nya";
import { startHereBem, startHereNya, type LessonOverlay } from "./startHere";

export type Locale = "en" | "bem" | "nya";

const TABLES: Record<Locale, Messages> = { en, bem, nya };
const STORAGE = "osma-locale";
const EVENT = "osma-locale";

type Ctx = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey) => string;
  draft: boolean;
  lessonOverlay: (lessonId: string) => LessonOverlay | null;
};

const LocaleContext = createContext<Ctx | null>(null);

function parseLocale(value: string | null): Locale {
  return value === "bem" || value === "nya" || value === "en" ? value : "en";
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(EVENT, onStoreChange);
  };
}

function getLocaleSnapshot(): Locale {
  return parseLocale(window.localStorage.getItem(STORAGE));
}

function getServerLocale(): Locale {
  return "en";
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getLocaleSnapshot, getServerLocale);

  useEffect(() => {
    document.documentElement.lang = locale === "bem" ? "bem" : locale === "nya" ? "ny" : "en";
  }, [locale]);

  const value = useMemo<Ctx>(() => {
    const table = TABLES[locale];
    return {
      locale,
      setLocale: (next) => {
        window.localStorage.setItem(STORAGE, next);
        window.dispatchEvent(new Event(EVENT));
      },
      t: (key) => table[key] ?? en[key],
      draft: locale !== "en",
      lessonOverlay: (lessonId) => {
        if (locale === "bem") return startHereBem[lessonId] ?? null;
        if (locale === "nya") return startHereNya[lessonId] ?? null;
        return null;
      },
    };
  }, [locale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    return {
      locale: "en" as Locale,
      setLocale: () => undefined,
      t: (key: MessageKey) => en[key],
      draft: false,
      lessonOverlay: () => null,
    };
  }
  return ctx;
}
