"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Github, Maximize2 } from "lucide-react";
import { Project } from "@/lib/data";
import { useLanguage } from "@/lib/language-context";
import { toolLabelsAr } from "@/lib/data-ar";
import CountUp from "./CountUp";

const strings = {
  en: { viewFull: "View Full Dashboard", tools: "Tools", viewCaseStudy: "View Case Study", viewGithub: "Repository", linkSoon: "Link coming soon", scale: "Data scale" },
  ar: { viewFull: "عرض اللوحة كاملة", tools: "الأدوات", viewCaseStudy: "عرض دراسة الحالة", viewGithub: "المستودع", linkSoon: "الرابط قريبًا", scale: "حجم البيانات" }
};

const MAX_TILT = 6;
// One sweep: the line crosses the stage and the incoming screenshot is revealed behind it.
const poseWipe = (
  wipe: HTMLDivElement | null,
  line: HTMLSpanElement | null,
  progress: number,
  dir: number
) => {
  const eased = 1 - Math.pow(1 - progress, 3);
  if (wipe) {
    wipe.style.clipPath =
      dir > 0 ? `inset(0 ${(1 - eased) * 100}% 0 0)` : `inset(0 0 0 ${(1 - eased) * 100}%)`;
  }
  if (line) {
    line.style.left = `${(dir > 0 ? eased : 1 - eased) * 100}%`;
    line.style.opacity = progress > 0.02 && progress < 0.98 ? "1" : "0";
  }
};

const HOLD_MS = 4400;
const SWEEP_MS = 1100;

export default function ProjectCard({
  project,
  reversed,
  onOpenImage
}: {
  project: Project;
  reversed?: boolean;
  onOpenImage: (project: Project) => void;
}) {
  const { lang } = useLanguage();
  const s = strings[lang];

  const cardRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLButtonElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const wipeRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLSpanElement | null>(null);
  const dirRef = useRef<1 | -1>(1);
  const [revealed, setRevealed] = useState(false);
  const [entranceDone, setEntranceDone] = useState(false);
  const [tilting, setTilting] = useState(false);
  const canTilt = useRef(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    canTilt.current = fine && !calm;
    if (calm) {
      setRevealed(true);
      return;
    }
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  // The entrance animation owns the line for its first second; after that the walk does.
  useEffect(() => {
    if (!revealed) return;
    const t = setTimeout(() => setEntranceDone(true), 1200);
    return () => clearTimeout(t);
  }, [revealed]);

  // The card walks through the project's real screenshots: overview, then detail, then proof.
  // The card shows the report pages on their own, without the service's page navigator,
  // so a project can hand it a separate set of images framed for the card.
  const slides =
    project.cardImages && project.cardImages.length > 1
      ? project.cardImages
      : project.gallery && project.gallery.length > 1
        ? project.gallery.map((g) => g.src)
        : [project.image];
  // Every card's cover fills its column top to bottom, flush with the card's bottom edge.
  // The page is cropped to the column, anchored on the part of the cover that carries the
  // title and the numbers (cardFocus), so nothing reads as an accidental cut. On a phone the
  // column is short and full width, so the whole page is shown instead of cropped.
  const fitClass = "object-contain lg:object-cover";
  const slideKey = slides.join("|");
  const [tick, setTick] = useState(0);

  useEffect(() => {
    setTick(0);
    if (slides.length < 2) return;
    // The gallery wipe runs whatever the OS setting says: the owner asked for this
    // effect on his own site. Every other piece of motion still honours the setting.
    const stage = stageRef.current;
    if (!stage) return;

    let raf = 0;
    let visible = false;
    let mode: "hold" | "sweep" = "hold";
    let phaseStart = 0;

    const step = (now: number) => {
      if (!visible) {
        raf = 0;
        return;
      }
      if (!phaseStart) phaseStart = now;
      if (mode === "hold") {
        if (now - phaseStart >= HOLD_MS) {
          setTick((t) => t + 1);
          mode = "sweep";
          phaseStart = now;
        }
      } else {
        const progress = Math.min(1, (now - phaseStart) / SWEEP_MS);
        poseWipe(wipeRef.current, lineRef.current, progress, dirRef.current);
        if (progress >= 1) {
          mode = "hold";
          phaseStart = now;
        }
      }
      raf = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible) {
          if (mode === "sweep") {
            poseWipe(wipeRef.current, lineRef.current, 1, dirRef.current);
            mode = "hold";
          }
          phaseStart = 0;
          if (!raf) raf = requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 }
    );
    io.observe(stage);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slideKey]);

  // The sweep is the transition: the scan line crosses, revealing the next screenshot behind it,
  // and the next sweep comes back the other way with the one after that.
  const current = tick % slides.length;
  const base = tick === 0 ? 0 : (tick - 1 + slides.length) % slides.length;
  const wiping = tick === 0 ? null : current;
  const dir: 1 | -1 = tick % 2 === 1 ? 1 : -1;

  // Place the incoming screenshot at the start of its sweep before the browser paints it,
  // so a new image never flashes in fully revealed for a frame.
  useLayoutEffect(() => {
    dirRef.current = dir;
    if (tick > 0) poseWipe(wipeRef.current, lineRef.current, 0, dir);
  }, [tick, dir]);

  const onCardMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canTilt.current || !cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--cx", `${e.clientX - r.left}px`);
    cardRef.current.style.setProperty("--cy", `${e.clientY - r.top}px`);
  };

  const onStageMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!canTilt.current || !stageRef.current || !tiltRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const t = tiltRef.current;
      if (!t) return;
      t.style.transition = "transform 0.08s linear";
      t.style.transform = `perspective(1100px) rotateY(${(px - 0.5) * MAX_TILT * 2}deg) rotateX(${(0.5 - py) * MAX_TILT * 2}deg) scale3d(1.025,1.025,1.025)`;
      t.style.setProperty("--mx", `${px * 100}%`);
      t.style.setProperty("--my", `${py * 100}%`);
    });
    setTilting(true);
  };

  const onStageLeave = () => {
    cancelAnimationFrame(raf.current);
    const t = tiltRef.current;
    if (t) {
      t.style.transition = "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)";
      t.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
    }
    setTilting(false);
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={onCardMove}
      className="card-live group relative grid gap-6 overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card transition-[border-color,box-shadow] duration-300 hover:border-accent-blue/40 hover:shadow-xl dark:border-navy-border dark:bg-navy-850 dark:shadow-card-dark lg:min-h-[656px] lg:grid-cols-2 lg:gap-0"
    >
      <div className="card-spotlight absolute inset-0 z-0" aria-hidden="true" />

      <button
        ref={stageRef}
        onClick={() => onOpenImage(project)}
        onPointerMove={onStageMove}
        onPointerLeave={onStageLeave}
        aria-label={`View full ${project.title} dashboard`}
        className={`focus-ring relative z-10 block aspect-[16/10] w-full overflow-hidden bg-navy-950 lg:aspect-auto lg:h-full ${
          reversed ? "lg:order-2" : ""
        }`}
      >
        <div
          ref={tiltRef}
          className={`relative h-full w-full will-change-transform ${tilting ? "tilt-active" : ""} ${
            revealed ? "stage-in" : "stage-hidden"
          }`}
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0">
            <Image
              src={slides[(current + 1) % slides.length]}
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={fitClass}
              style={{ objectPosition: project.cardFocus ?? "center" }}
              loading="eager"
            />
          </div>
          <div className="absolute inset-0">
            <Image
              src={slides[base]}
              alt={wiping === null ? `${project.title} — screenshot ${base + 1} of ${slides.length}` : ""}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={fitClass}
              style={{ objectPosition: project.cardFocus ?? "center" }}
              priority
            />
          </div>
          {wiping !== null && (
            <div ref={wipeRef} className="absolute inset-0">
              <Image
                src={slides[wiping]}
                alt={`${project.title} — screenshot ${wiping + 1} of ${slides.length}`}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className={fitClass}
              style={{ objectPosition: project.cardFocus ?? "center" }}
                loading="eager"
              />
            </div>
          )}
          <span
            ref={lineRef}
            aria-hidden="true"
            className={`stage-scan-line${revealed && !entranceDone ? " stage-scan-run" : ""}`}
          />
          <span className="tilt-glare absolute inset-0" aria-hidden="true" />
        </div>
        <span className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 rounded-md bg-black/60 px-2.5 py-1.5 text-[11px] text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
          <Maximize2 size={12} /> {s.viewFull}
        </span>
      </button>

      <div className={`relative z-10 flex flex-col justify-center p-6 sm:p-8 ${reversed ? "lg:order-1" : ""}`}>
        <span className="text-xs font-medium text-accent-blue dark:text-accent-cyan">{project.type}</span>
        <h3 className="mt-2 font-display text-2xl font-semibold text-ink-900 dark:text-white">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-300">{project.description}</p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label={s.tools}>
          {project.tools.map((tool) => (
            <li
              key={tool}
              className="num rounded-full border border-ink-100 bg-ink-50/70 px-3 py-1 text-xs text-ink-700 transition-colors duration-200 hover:border-accent-blue/50 hover:bg-accent-blue/10 hover:text-accent-blue dark:border-navy-border dark:bg-navy-900/60 dark:text-ink-200 dark:hover:border-accent-cyan/50 dark:hover:text-accent-cyan"
            >
              {lang === "ar" ? toolLabelsAr[tool] ?? tool : tool}
            </li>
          ))}
        </ul>

        <div className="mt-5 grid grid-cols-2 overflow-hidden rounded-xl border border-ink-100 bg-ink-50/60 transition-colors duration-300 group-hover:border-accent-blue/30 dark:border-navy-border dark:bg-navy-900/60">
          <div className="px-4 py-3">
            <span className="text-[11px] text-ink-400">{project.keyResultLabel}</span>
            <div className="num text-2xl font-semibold text-ink-900 dark:text-white">
              <CountUp value={project.keyResultValue} />
            </div>
          </div>
          <div className="border-ink-100 px-4 py-3 ltr:border-l rtl:border-r dark:border-navy-border">
            <span className="text-[11px] text-ink-400">{s.scale}</span>
            <div className="num mt-1 text-sm font-medium leading-snug text-ink-700 dark:text-ink-200">
              {project.datasetScale}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            href={`/projects/${project.slug}`}
            className="focus-ring group/cta inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:gap-3 hover:bg-accent-blue dark:bg-white dark:text-navy-950 dark:hover:bg-accent-cyan"
          >
            {s.viewCaseStudy}
            <ArrowUpRight size={15} className="transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
          </Link>
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${s.viewGithub} — ${project.title} (GitHub, opens in a new tab)`}
              className="focus-ring group/gh inline-flex items-center gap-2 rounded-full border border-ink-200 px-4 py-2 text-sm font-medium text-ink-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-blue/60 hover:text-accent-blue hover:shadow-md dark:border-navy-border dark:text-ink-200 dark:hover:border-accent-cyan/60 dark:hover:text-accent-cyan"
            >
              <Github size={15} /> {s.viewGithub}
              <ExternalLink size={12} className="opacity-50 transition-opacity group-hover/gh:opacity-100" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-sm text-ink-400">
              <Github size={15} /> {s.linkSoon}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
