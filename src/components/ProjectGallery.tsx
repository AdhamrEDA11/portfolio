"use client";

import { useState } from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import ImageViewerModal from "./ImageViewerModal";
import { useLanguage } from "@/lib/language-context";

type GalleryItem = { src: string; caption: string };

const strings = {
  en: { gallery: "Dashboard Gallery" },
  ar: { gallery: "معرض لوحة البيانات" }
};

export default function ProjectGallery({ items, title, wide }: { items: GalleryItem[]; title: string; wide?: boolean }) {
  const aspect = wide ? "aspect-[2/1]" : "aspect-[16/10]";
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { lang } = useLanguage();
  const s = strings[lang];

  if (!items || items.length === 0) return null;

  return (
    <div className="mt-14">
      <h2 className="font-display text-2xl font-semibold text-ink-900 dark:text-white">
        {s.gallery}
      </h2>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <button
            key={item.src}
            onClick={() => setOpenIndex(i)}
            aria-label={item.caption}
            className="focus-ring group relative block overflow-hidden rounded-xl border border-ink-100 bg-navy-950 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent-blue/40 hover:shadow-xl dark:border-navy-border dark:shadow-card-dark"
          >
            <div className={`relative w-full ${aspect}`}>
              <Image
                src={item.src}
                alt={item.caption}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/0 to-navy-950/0 opacity-70 transition-opacity duration-300 group-hover:opacity-90" />
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <ZoomIn size={15} />
              </span>
              <p className="absolute inset-x-0 bottom-0 px-3 py-2.5 text-start text-xs font-medium leading-snug text-white sm:text-[13px]">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <ImageViewerModal
          items={items}
          title={title}
          initialIndex={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </div>
  );
}

