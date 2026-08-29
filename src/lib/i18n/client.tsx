"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import {
  getTranslations,
  LANGUAGES,
  type LanguageCode,
  type Translations,
} from "./translations";

const LANGUAGE_COOKIE = "useme_language";
const DEFAULT_LANGUAGE: LanguageCode = "en";

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  t: Translations[LanguageCode];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readSavedLanguage(): LanguageCode {
  if (typeof document === "undefined") return DEFAULT_LANGUAGE;
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${LANGUAGE_COOKIE}=([^;]*)`)
  );
  const saved = match?.[1] as LanguageCode | undefined;
  if (saved && LANGUAGES.some((l) => l.code === saved)) {
    return saved;
  }
  return DEFAULT_LANGUAGE;
}

export function LanguageProvider({
  children,
  initialLang = DEFAULT_LANGUAGE,
}: {
  children: ReactNode;
  initialLang?: LanguageCode;
}) {
  const [lang, setLangState] = useState<LanguageCode>(() => {
    const saved = readSavedLanguage();
    return saved !== DEFAULT_LANGUAGE ? saved : initialLang;
  });

  const setLang = (next: LanguageCode) => {
    setLangState(next);
    document.cookie = `${LANGUAGE_COOKIE}=${next};path=/;max-age=${60 * 60 * 24 * 365}`;
  };

  const t = getTranslations(lang);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}

export function useT() {
  return useLanguage().t;
}
