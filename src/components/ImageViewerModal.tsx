"use client";

import { useEffect, useLayoutEffect, useRef, useState, type TouchEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

const strings = {
  en: { prev: "Previous", next: "Next", zoomOut: "Zoom out", zoomIn: "Zoom in", close: "Close" },
  ar: { prev: "السابق", next: "التالي", zoomOut: "تصغير", zoomIn: "تكبير", close: "إغلاق" }
};

type Props = {
  title: string;
  items: { src: string; caption: string }[];
  initialIndex: number;
  onClose: () => void;
};

const buttonStyle = "focus-ring touch-manipulation grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 text-white hover:bg-white/10";

export default function ImageViewerModal({ title, items, initialIndex, onClose }: Props) {
  const { lang } = useLanguage();
  const s = strings[lang];
  const [index, setIndex] = useState(initialIndex);
  const [zoomed, setZoomed] = useState(false);
  const pan = useRef<HTMLDivElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const direction = lang === "ar" ? -1 : 1;
  const item = items[index];

  useEffect(() => {
    const dialog = viewer.current!;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    // Keep a horizontal swipe from starting a fling that swallows the next tap.
    const area = pan.current!;
    function preventFling(event: globalThis.TouchEvent) {
      if (!start.current || event.touches.length !== 1 || !event.cancelable) return;
      const touch = event.touches[0];
      if (Math.abs(touch.clientX - start.current.x) > Math.abs(touch.clientY - start.current.y)) {
        event.preventDefault();
      }
    }
    area.addEventListener("touchmove", preventFling, { passive: false });
    return () => {
      area.removeEventListener("touchmove", preventFling);
      dialog.close();
      document.body.style.overflow = previous;
    };
  }, []);

  useLayoutEffect(() => {
    const area = pan.current;
    if (!zoomed || !area) return;
    area.scrollTop = (area.scrollHeight - area.clientHeight) / 2;
    area.scrollLeft = direction * (area.scrollWidth - area.clientWidth) / 2;
  }, [zoomed, direction]);

  function move(step: number) {
    setZoomed(false);
    setIndex((i) => (i + step + items.length) % items.length);
  }

  function onTouchStart(event: TouchEvent) {
    const touch = event.touches[0];
    start.current = !zoomed && event.touches.length === 1
      ? { x: touch.clientX, y: touch.clientY }
      : null;
  }

  function onTouchEnd(event: TouchEvent) {
    if (!start.current) return;
    const dx = event.changedTouches[0].clientX - start.current.x;
    const dy = event.changedTouches[0].clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      move(dx < 0 ? direction : -direction);
    }
  }

  return (
    <dialog
      ref={viewer}
      aria-label={title}
      onCancel={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(direction);
        if (e.key === "ArrowLeft") move(-direction);
      }}
      className="fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none flex-col overflow-hidden bg-navy-950/95 p-0 text-white backdrop-blur-sm open:flex"
    >
      <div className="flex items-center gap-2 px-3 py-3 sm:px-6">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{title}</p>
          <p aria-live="polite" className="line-clamp-2 text-xs text-ink-300">{item.caption}</p>
        </div>
        <button type="button" className={buttonStyle} onClick={() => setZoomed(!zoomed)}
          aria-label={zoomed ? s.zoomOut : s.zoomIn}>
          {zoomed ? <ZoomOut size={19} /> : <ZoomIn size={19} />}
        </button>
        <button type="button" className={buttonStyle} onClick={onClose} aria-label={s.close}>
          <X size={20} />
        </button>
      </div>
      <div
        ref={pan}
        className={`min-h-0 flex-1 overscroll-contain ${zoomed ? "overflow-auto" : "overflow-hidden touch-pinch-zoom"}`}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onTouchCancel={() => { start.current = null; }}
      >
        {/* Use a real scroll area so the image edges remain reachable at high zoom. */}
        <button
          type="button"
          className={`relative block ${zoomed ? "flex min-h-full w-[200%] min-w-[1152px] items-center cursor-zoom-out" : "h-full w-full cursor-zoom-in"}`}
          aria-label={zoomed ? s.zoomOut : s.zoomIn}
          onClick={() => setZoomed(!zoomed)}
        >
          {zoomed ? (
            <Image src={item.src} alt={item.caption} width={1800} height={1100}
              sizes="(max-width: 576px) 1152px, 200vw" className="h-auto w-full" priority />
          ) : (
            <Image src={item.src} alt={item.caption} fill sizes="100vw" className="object-contain" priority />
          )}
        </button>
      </div>
      {items.length > 1 && (
        <div className="flex shrink-0 items-center justify-center gap-6 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <button type="button" onClick={() => move(-1)} className={buttonStyle} aria-label={s.prev}>
            <ChevronLeft className="rtl:rotate-180" size={20} />
          </button>
          <span className="num text-sm" dir="ltr">{index + 1} / {items.length}</span>
          <button type="button" onClick={() => move(1)} className={buttonStyle} aria-label={s.next}>
            <ChevronRight className="rtl:rotate-180" size={20} />
          </button>
        </div>
      )}
    </dialog>
  );
}

