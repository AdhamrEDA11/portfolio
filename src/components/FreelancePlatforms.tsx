"use client";

import { useEffect, useRef } from "react";
import { platforms } from "@/lib/data";
import { platformsAr } from "@/lib/data-ar";
import { useLanguage } from "@/lib/language-context";

const strings = {
  en: { eyebrow: "Freelance platforms" },
  ar: { eyebrow: "منصات العمل الحر" }
};

const RADIUS = 100;
const SWEEP = -230;
const DURATION = 2100;

export default function FreelancePlatforms() {
  const { lang } = useLanguage();
  const s = strings[lang];
  const names = lang === "ar" ? platformsAr : platforms;
  const stageRef = useRef<HTMLDivElement | null>(null);
  const chipRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const pausedRef = useRef(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const place = (offset: number, progress: number) => {
      platforms.forEach((_, i) => {
        const el = chipRefs.current[i];
        if (!el) return;
        const angle = ((i * 90 + offset) * Math.PI) / 180;
        const x = Math.cos(angle) * RADIUS;
        const y = Math.sin(angle) * RADIUS;
        el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${(0.92 + 0.08 * progress).toFixed(3)})`;
        el.style.opacity = String(Math.min(1, progress * 1.8).toFixed(3));
      });
    };

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = window.matchMedia("(min-width: 640px)").matches;

    if (still || !wide) {
      place(0, 1);
      return;
    }

    place(SWEEP, 0);

    let raf = 0;
    let start = 0;
    let pausedAt = 0;
    let pausedTotal = 0;
    const ease = (t: number) => 1 - Math.pow(1 - t, 4);

    const step = (now: number) => {
      if (!start) start = now;
      if (pausedRef.current) {
        if (!pausedAt) pausedAt = now;
        raf = requestAnimationFrame(step);
        return;
      }
      if (pausedAt) {
        pausedTotal += now - pausedAt;
        pausedAt = 0;
      }
      const t = Math.min(1, (now - start - pausedTotal) / DURATION);
      const p = ease(t);
      place(SWEEP * (1 - p), p);
      if (t < 1) raf = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          io.disconnect();
          raf = requestAnimationFrame(step);
        }
      },
      { threshold: 0.35 }
    );
    io.observe(stage);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const chip = (p: (typeof platforms)[number], i: number, orbit: boolean) => {
    const label = (names[i] as { name: string }).name;
    return (
      <a
        key={p.name}
        ref={orbit ? (el) => void (chipRefs.current[i] = el) : undefined}
        href={p.href}
        target="_blank"
        rel="noreferrer"
        aria-label={label}
        style={
          {
            "--accent": p.accent,
            ...(orbit ? { transform: "translate(-50%, -50%)", opacity: 0 } : {})
          } as React.CSSProperties
        }
        className={`group flex h-9 items-center rounded-full border border-ink-200 bg-white px-3.5 shadow-card transition-[transform,border-color,box-shadow] duration-300 hover:border-[color:var(--accent)] hover:shadow-lg dark:border-navy-border dark:bg-navy-850 dark:shadow-card-dark ${
          orbit ? "absolute left-1/2 top-1/2" : ""
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.logo}
          alt=""
          width={p.width}
          height={p.height}
          style={{ height: p.height > 200 ? 15 : p.height > 100 ? 17 : 19, width: "auto" }}
          className="block"
        />
        <span className="sr-only">{label}</span>
      </a>
    );
  };

  return (
    <section id="platforms" aria-labelledby="platforms-heading" className="relative pt-8 sm:pt-10">
      <div className="container-x">
        <div className="mx-auto max-w-[560px]">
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

          <div
            ref={stageRef}
            className="relative mx-auto mt-1 hidden h-[262px] w-[340px] sm:block"
            onMouseEnter={() => void (pausedRef.current = true)}
            onMouseLeave={() => void (pausedRef.current = false)}
          >
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink-200/70 dark:border-white/10"
            />
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[262px] w-[262px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-ink-200/50 dark:border-white/[0.06]"
            />
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-blue/60 dark:bg-accent-cyan/70"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-blue/[0.07] blur-2xl dark:bg-accent-cyan/[0.08]"
            />
            {platforms.map((p, i) => chip(p, i, true))}
          </div>

          <div className="mx-auto mt-5 grid max-w-[260px] grid-cols-2 place-items-center gap-2.5 sm:hidden">
            {platforms.map((p, i) => chip(p, i, false))}
          </div>
        </div>
      </div>
    </section>
  );
}
