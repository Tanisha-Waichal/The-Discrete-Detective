// src/context/LanguageContext.jsx
import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { UI_TRANSLATIONS, STORY_TRANSLATIONS, SUPPORTED_LANGUAGES } from "../i18n/translations";

const LanguageContext = createContext(null);
const STORAGE_KEY_LANGUAGE = "detective_language";

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LANGUAGE);
      if (saved && ["en", "hi", "mr"].includes(saved)) {
        return saved;
      }
    } catch {
      // Fallback
    }
    return "en";
  });

  const setLanguage = useCallback((newLang) => {
    if (["en", "hi", "mr"].includes(newLang)) {
      setLanguageState(newLang);
      try {
        localStorage.setItem(STORAGE_KEY_LANGUAGE, newLang);
      } catch {
        // Storage fail
      }
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  /**
   * Translates UI key with fallback to English
   */
  const t = useCallback(
    (key) => {
      const langDict = UI_TRANSLATIONS[language] || UI_TRANSLATIONS.en;
      return langDict[key] || UI_TRANSLATIONS.en[key] || key;
    },
    [language]
  );

  /**
   * Helper to translate a story's dynamic properties
   */
  const translateStory = useCallback(
    (story) => {
      if (!story) return story;
      if (language === "en") return story;

      const storyTrans = STORY_TRANSLATIONS[story.id]?.[language];
      if (!storyTrans) return story;

      return {
        ...story,
        title: storyTrans.title || story.title,
        tagline: storyTrans.tagline || story.tagline,
        setting: storyTrans.setting || story.setting,
        time: storyTrans.time || story.time,
        objectOfMystery: storyTrans.objectOfMystery || story.objectOfMystery,
        overview: storyTrans.overview || story.overview,
        audioScript: storyTrans.audioScript || story.audioScript
      };
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, translateStory, supportedLanguages: SUPPORTED_LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
