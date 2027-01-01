"use client";

import Link from "next/link";

import { isDemoMode } from "@/demo/mode";
import { useLocale } from "@/i18n/LocaleProvider";

const steps = [
  {
    title: "Start here",
    text: "Bitcoin basics, building Bitcoin Core, finding work, a first pull request, Lightning, and review.",
    href: "/learn/start-here",
  },
  {
    title: "Learn the protocol",
    text: "UTXOs, transactions, scripts, blocks, consensus, the peer-to-peer network, the mempool, BIPs, and Lightning. Each lesson ends in a quiz.",
    href: "/learn",
  },
  {
    title: "Practice on a real repo",
    text: "Bitcoin Core, BDK, LDK, rust-bitcoin, LND, Core Lightning, BTCPay Server, and the BOLTs, with setup notes and live good-first issues.",
    href: "/projects",
  },
];

export default function HomePage() {
  const { t } = useLocale();
  const demo = isDemoMode();
  return (
    <main className="mx-auto max-w-6xl px-4 py-14">
      <p className="text-sm uppercase tracking-[0.18em] text-rust">{t("homeKicker")}</p>
      <h1 className="mt-3 max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">{t("homeTitle")}</h1>
      <p className="mt-5 max-w-2xl text-lg text-muted">{t("homeLead")}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/learn/start-here" className="rounded-full bg-ink px-5 py-2.5 text-sm text-paper">
          {t("homeStart")}
        </Link>
        <Link href="/learn" className="rounded-full border border-line bg-card px-5 py-2.5 text-sm">
          {t("homeCurriculum")}
        </Link>
        <Link href="/chat" className="rounded-full border border-line bg-card px-5 py-2.5 text-sm">
          {t("homeMentor")}
        </Link>
      </div>
      <section className="mt-10 rounded-2xl border border-line bg-card p-5 shadow-card">
        <h2 className="font-serif text-2xl">{t("homePrivacyTitle")}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">{t("homePrivacy")}</p>
        {demo ? <p className="mt-2 text-sm text-rust">{t("demoBanner")}</p> : null}
      </section>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {steps.map((step) => (
          <Link key={step.title} href={step.href} className="rounded-2xl border border-line bg-card p-5 shadow-card">
            <h2 className="font-serif text-2xl">{step.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
