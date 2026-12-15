"use client";

import { useEffect, useRef, useState } from "react";
import { platforms } from "@/lib/data";
import { platformsAr } from "@/lib/data-ar";
import { useLanguage } from "@/lib/language-context";
import { ArrowUpRight } from "lucide-react";

const strings = {
  en: {
    eyebrow: "Freelance platforms",
    open: "Open profile",
    newTab: "opens in a new tab"
  },
  ar: {
    eyebrow: "منصات العمل الحر",
    open: "افتح الملف",
    newTab: "يُفتح في تبويب جديد"
  }
};

// The entrance: the marks arrive as a ring, turn once, then travel into the row.
const ORBIT_MS = 2200;
const FLY_MS = 900;
const TURN = -230; // degrees travelled during the turn
const RADIUS = { wide: 118, narrow: 96 };

export default function FreelancePlatforms() {
  const { lang } = useLanguage();
  const s = strings[lang];
  const listRef = useRef<HTMLUListElement | null>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  // "rest" is the real layout: the row. The ring is drawn with transforms on top of it,
  // so whatever happens the page settles in the row.
  const [phase, setPhase] = useState<"rest" | "orbit" | "fly">("rest");
  const [inAir, setInAir] = useState(false);
  const startedRef = useRef(false);

  // A finger or pointer on a card while the entrance is still running: finish it
  // immediately and let the touch be the click the visitor meant to make.
  const settleNow = () => {
    cardRefs.current.forEach((el) => {
      if (!el) return;
      el.style.transition = "";
      el.style.transform = "";
    });
    setPhase("rest");
    setInAir(false);
  };

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || startedRef.current) return;
        startedRef.current = true;
        io.disconnect();
        setPhase("orbit");
        setInAir(true);
      },
      { threshold: 0.33 }
    );
    io.observe(list);
    return () => io.disconnect();
  }, []);

  // The turn itself, then the flight into the row.
  useEffect(() => {
    if (phase !== "orbit") return;
    const list = listRef.current;
    if (!list) return;
    const cards = cardRefs.current.filter(Boolean) as HTMLAnchorElement[];
    if (cards.length === 0) return;

    const listRect = list.getBoundingClientRect();
    const centre = { x: listRect.left + listRect.width / 2, y: listRect.top + listRect.height / 2 };
    const radius = window.matchMedia("(min-width: 640px)").matches ? RADIUS.wide : RADIUS.narrow;
    const base = cards.map((el) => {
      const r = el.getBoundingClientRect();
      return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
    });
    const step = 360 / cards.length;

    let raf = 0;
    let done = false;
    const start = performance.now();
    const ease = (t: number) => 1 - Math.pow(1 - t, 4);

    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / ORBIT_MS);
      const turned = TURN * (1 - ease(t));
      cards.forEach((el, i) => {
        const angle = ((i * step + turned) * Math.PI) / 180;
        const x = centre.x + Math.cos(angle) * radius - base[i].cx;
        const y = centre.y + Math.sin(angle) * radius - base[i].cy;
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(0.9 + 0.1 * ease(t)).toFixed(3)})`;
      });
      if (t < 1) raf = requestAnimationFrame(frame);
      else if (!done) {
        done = true;
        setPhase("fly");
      }
    };
    raf = requestAnimationFrame(frame);
    // A page scrolled away can pause frames; the entrance still has to finish.
    const safety = setTimeout(() => {
      if (!done) {
        done = true;
        setPhase("fly");
      }
    }, ORBIT_MS + 400);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(safety);
    };
  }, [phase]);

  // Fly: the cards keep their ring transforms and are released into their real cells.
  useEffect(() => {
    if (phase !== "fly") return;
    const cards = cardRefs.current.filter(Boolean) as HTMLAnchorElement[];
    cards.forEach((el) => {
      el.style.transition = `transform ${FLY_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;
      el.style.transform = "translate(0px, 0px) scale(1)";
    });
    const t = setTimeout(() => {
      cards.forEach((el) => {
        el.style.transition = "";
        el.style.transform = "";
      });
      setPhase("rest");
      setInAir(false);
    }, FLY_MS + 80);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <section id="platforms" aria-labelledby="platforms-heading" className="relative pt-10 sm:pt-14">
      <div className="container-x">
        <div className="mx-auto max-w-4xl">
          <h2 id="platforms-heading" className="sr-only">
            {s.eyebrow}
          </h2>

          <ul
            ref={listRef}
            className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
          >
            {platforms.map((p, i) => {
              const label = (platformsAr[i] as { name: string } | undefined)?.name ?? p.name;
              return (
                <li key={p.name}>
                  <a
                    ref={(el) => void (cardRefs.current[i] = el)}
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.name} — ${s.open} (${s.newTab})`}
                    onPointerDown={inAir ? settleNow : undefined}
                    style={{ "--accent": p.accent } as React.CSSProperties}
                    className="platform-card focus-ring group relative flex h-full min-h-[112px] flex-col items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-ink-100 bg-white px-3 py-5 text-center shadow-card transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[color:var(--accent)] hover:shadow-xl dark:border-navy-border dark:bg-navy-850 dark:shadow-card-dark"
                  >
                    <span aria-hidden="true" className="platform-sheen pointer-events-none absolute inset-0" />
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
