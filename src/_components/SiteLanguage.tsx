"use client";

import { useSyncExternalStore } from "react";

export type Language = "en" | "de";
export type Translate = (english: string, german: string) => string;

const storageKey = "deko-language";
const changes = new EventTarget();
const translations: Record<Language, Translate> = {
  en: (english) => english,
  de: (_, german) => german,
};
let unsavedLanguage: Language | undefined;

function subscribe(notify: () => void) {
  changes.addEventListener("change", notify);
  window.addEventListener("storage", notify);
  return () => {
    changes.removeEventListener("change", notify);
    window.removeEventListener("storage", notify);
  };
}

function readLanguage(): Language {
  if (unsavedLanguage) return unsavedLanguage;
  try {
    return localStorage.getItem(storageKey) === "de" ? "de" : "en";
  } catch {
    return "en";
  }
}

function setLanguage(language: Language) {
  try {
    localStorage.setItem(storageKey, language);
    unsavedLanguage = undefined;
  } catch {
    unsavedLanguage = language;
  }
  changes.dispatchEvent(new Event("change"));
}

export function useSiteLanguage() {
  const language = useSyncExternalStore(subscribe, readLanguage, (): Language => "en");
  return { language, t: translations[language] };
}

export function LanguageSwitch({ className }: { className: string }) {
  const { language, t } = useSiteLanguage();
  return (
    <div role="group" aria-label={t("Language", "Sprache")} className={className}>
      {(["en", "de"] as const).map((code) => (
        <button key={code} type="button" lang={code} aria-label={code === "en" ? "English" : "Deutsch"}
          aria-pressed={language === code} onClick={() => setLanguage(code)}>
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
