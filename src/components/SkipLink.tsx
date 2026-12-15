"use client";

import { useLanguage } from "@/lib/language-context";

const strings = {
  en: "Skip to content",
  ar: "تخطَّ إلى المحتوى"
};

export default function SkipLink() {
  const { lang } = useLanguage();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-accent-blue focus:px-4 focus:py-2 focus:text-white"
    >
      {strings[lang]}
    </a>
  );
}
