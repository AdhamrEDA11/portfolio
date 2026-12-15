"use client";

import { platforms } from "@/lib/data";
import { platformsAr } from "@/lib/data-ar";
import { useLanguage } from "@/lib/language-context";
import { ArrowUpRight } from "lucide-react";

const strings = {
  en: {
    eyebrow: "Freelance platforms",
    lead: "Five platforms where I take on client work. Each mark opens my public profile there.",
    open: "Open profile",
    newTab: "opens in a new tab"
  },
  ar: {
    eyebrow: "منصات العمل الحر",
    lead: "خمس منصات أعمل عليها مع العملاء. كل علامة تفتح ملفي العام على المنصة.",
    open: "افتح الملف",
    newTab: "يُفتح في تبويب جديد"
  }
};

export default function FreelancePlatforms() {
  const { lang } = useLanguage();
  const s = strings[lang];

  return (
    <section id="platforms" aria-labelledby="platforms-heading" className="relative pt-10 sm:pt-14">
      <div className="container-x">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="h-px flex-1 bg-ink-100 dark:bg-navy-border" />
            <h2
              id="platforms-heading"
              className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.24em] text-ink-600 dark:text-ink-300"
            >
              {s.eyebrow}
            </h2>
            <span aria-hidden="true" className="h-px flex-1 bg-ink-100 dark:bg-navy-border" />
          </div>

          <p className="mx-auto mt-4 max-w-md text-center text-sm leading-relaxed text-ink-500 dark:text-ink-400">
            {s.lead}
          </p>

          <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {platforms.map((p, i) => {
              const label = (platformsAr[i] as { name: string } | undefined)?.name ?? p.name;
              return (
                <li key={p.name}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.name} — ${s.open} (${s.newTab})`}
                    style={{ "--accent": p.accent } as React.CSSProperties}
                    className="platform-card focus-ring group relative flex h-full min-h-[112px] flex-col items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-ink-100 bg-white px-3 py-5 text-center shadow-card transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[color:var(--accent)] hover:shadow-xl dark:border-navy-border dark:bg-navy-850 dark:shadow-card-dark"
                  >
                    <span
                      aria-hidden="true"
                      className="platform-sheen pointer-events-none absolute inset-0"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-6 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{ background: "linear-gradient(90deg, transparent, var(--accent), transparent)" }}
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.logo}
                      alt=""
                      width={p.width}
                      height={p.height}
                      style={{ height: p.height > 200 ? 18 : p.height > 100 ? 20 : 22, width: "auto" }}
                      className="relative block transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="relative flex items-center gap-1 text-[11px] font-medium text-ink-500 transition-colors duration-300 group-hover:text-[color:var(--accent)] dark:text-ink-400">
                      {lang === "ar" ? label : p.name}
                      <ArrowUpRight
                        size={11}
                        className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
