"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Language = "en" | "fi";
interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
}
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("language");
      if (stored === "fi" || stored === "en") setLanguage(stored);
    } catch { /* Continue with English when storage is unavailable. */ }
  }, []);

  useEffect(() => { document.documentElement.lang = language; }, [language]);

  const toggleLanguage = () => {
    const nextLanguage = language === "en" ? "fi" : "en";
    setLanguage(nextLanguage);
    try { localStorage.setItem("language", nextLanguage); } catch { /* Language switching remains available. */ }
  };

  return <LanguageContext.Provider value={{ language, toggleLanguage }}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
