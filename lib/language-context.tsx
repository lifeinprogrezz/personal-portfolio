"use client"

import React, { createContext, useContext, useCallback, useEffect, useSyncExternalStore } from "react"

export type Language = "en" | "es"

interface LanguageContextType {
  language: Language
  toggleLanguage: () => void
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  toggleLanguage: () => {},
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

  // Screen readers and translators need the real language of the page
  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const toggleLanguage = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, getStoredLanguage() === "en" ? "es" : "en")
    listeners.forEach((listener) => listener())
  }, [])

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
