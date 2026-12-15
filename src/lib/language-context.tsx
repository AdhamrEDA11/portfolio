"use client";

import { createContext, useContext, useEffect, useLayoutEffect, useState, ReactNode } from "react";

export type Lang = "en" | "ar";

type LanguageContextType = {
  lang: Lang;
  toggleLang: () => void;
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  toggleLang: () => {}
});

const STORE_KEY = "lang";

function storedLang(): Lang | null {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (fromUrl === "ar" || fromUrl === "en") return fromUrl;
    const saved = window.localStorage.getItem(STORE_KEY);
    if (saved === "ar" || saved === "en") return saved;
  } catch {
    /* private mode, no storage: fall through to English */
  }
  return null;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  // Restore the visitor's choice before the first paint, so Arabic survives a
  // reload, a case-study page and any other route.
  useLayoutEffect(() => {
    const saved = storedLang();
    if (saved && saved !== "en") setLang(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "ar" ? "ar" : "en";
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    try {
      window.localStorage.setItem(STORE_KEY, lang);
      const url = new URL(window.location.href);
      if (lang === "ar") url.searchParams.set("lang", "ar");
      else url.searchParams.delete("lang");
      window.history.replaceState(null, "", url.toString());
    } catch {
      /* no storage or no history: the page still shows the chosen language */
    }
  }, [lang]);

  const toggleLang = () => setLang((l) => (l === "en" ? "ar" : "en"));

  return (
    <LanguageContext.Provider value={{ lang, toggleLang }}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
