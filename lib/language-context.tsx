"use client"

import React, { createContext, useContext, useCallback, useSyncExternalStore } from "react"

export type Language = "en" | "es"

interface LanguageContextType {
  language: Language
  toggleLanguage: () => void
  t: (en: string, es: string) => string
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  toggleLanguage: () => {},
  t: (en: string) => en,
})

const STORAGE_KEY = "portfolio-lang"
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getStoredLanguage(): Language {
  return localStorage.getItem(STORAGE_KEY) === "es" ? "es" : "en"
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // The server always renders English, so the first client render must match it
  const language = useSyncExternalStore<Language>(subscribe, getStoredLanguage, () => "en")

  const toggleLanguage = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, getStoredLanguage() === "en" ? "es" : "en")
    listeners.forEach((listener) => listener())
  }, [])

  const t = useCallback(
    (en: string, es: string) => (language === "en" ? en : es),
    [language]
  )

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
