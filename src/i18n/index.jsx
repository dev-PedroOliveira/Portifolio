import { createContext, useContext, useEffect, useMemo, useState } from "react";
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

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(
    () => localStorage.getItem("portfolio-language") ?? "pt",
  );

  useEffect(() => {
    localStorage.setItem("portfolio-language", language);
    document.documentElement.lang =
      language === "pt"
        ? "pt-BR"
        : language === "fr"
          ? "fr-FR"
          : language === "es"
            ? "es-ES"
            : "en-US";
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: (key) => uiTranslations[language]?.[key] ?? uiTranslations.pt[key] ?? key,
      ui: uiTranslations[language] ?? uiTranslations.pt,
      portfolio: getLocalizedPortfolio(language),
    }),
    [language],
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
