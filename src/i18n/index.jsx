import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { portfolio } from "../data/portfolio";
import { portfolioTranslations } from "./portfolioTranslations";
import { uiTranslations } from "./translations";

const LanguageContext = createContext(null);

function mergeTranslatedItems(items, translations) {
  return items.map((item) => ({
    ...item,
    ...(translations[item.slug] ?? {}),
  }));
}

export function getLocalizedPortfolio(language) {
  if (language === "pt") {
    return portfolio;
  }

  const translation = portfolioTranslations[language];
  if (!translation) {
    return portfolio;
  }

  return {
    ...portfolio,
    profile: { ...portfolio.profile, ...translation.profile },
    experiences: mergeTranslatedItems(
      portfolio.experiences,
      translation.experiences,
    ),
    projects: mergeTranslatedItems(portfolio.projects, translation.projects),
    skills: portfolio.skills.map((group, index) => ({
      ...group,
      ...(translation.skills[index] ?? {}),
    })),
    education: portfolio.education.map((item, index) => ({
      ...item,
      ...(translation.education[index] ?? {}),
    })),
  };
}

function readChoice() {
  try {
    return localStorage.getItem("portfolio-lang") === "pt" ? "pt" : "en";
  } catch {
    return "en";
  }
}

export function LanguageProvider({ children }) {
  // English is the default; the choice is stored only when the visitor makes one.
  const [language, setCurrent] = useState(readChoice);
  const setLanguage = useCallback((code) => {
    setCurrent(code);
    try {
      localStorage.setItem("portfolio-lang", code);
    } catch {
      // Storage blocked by the browser: the switch still works, it is just not remembered.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      ui: uiTranslations[language],
      portfolio: getLocalizedPortfolio(language),
    }),
    [language, setLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}
