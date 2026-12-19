import { useEffect, useMemo } from "react";
import { t, languages } from "./translations";
import type { Language } from "../types";

const supported = new Set<Language>(languages.map(({ code }) => code));
export function detectLanguage(): Language {
  if (typeof navigator === "undefined") return "en";
  const candidate = navigator.languages?.[0] ?? navigator.language ?? "en";
  const exact = candidate.toLowerCase() as Language;
  if (supported.has(exact)) return exact;
  const base = candidate.split("-")[0]?.toLowerCase() as Language | undefined;
  return base && supported.has(base) ? base : "en";
}
export function useI18n(language: Language) {
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  return useMemo(() => (key: Parameters<typeof t>[1]) => t(language, key), [language]);
}
