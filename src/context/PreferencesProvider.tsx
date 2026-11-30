import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import i18n from "../i18n";
import * as storage from "../services/storage";
import type { CityCode, LanguageCode, ThemeMode } from "../services/storage";
import { PreferencesContext } from "./preferencesContext";

const initialTheme = (): ThemeMode => {
  const saved = storage.getTheme();
  if (saved) return saved;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(
    () => storage.getLanguage() ?? "fr",
  );
  const [city, setCityState] = useState<CityCode | null>(() => storage.getCity());
  const [theme, setTheme] = useState<ThemeMode>(initialTheme);
  const [onboardingDone, setOnboardingDone] = useState(() =>
    storage.isOnboardingDone(),
  );

  // Le thème est appliqué via l'attribut data-theme sur <html>
  // (utilisé par Tailwind pour le variant `dark:`).
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((code: LanguageCode) => {
    setLanguageState(code);
    storage.saveLanguage(code);
    void i18n.changeLanguage(code);
  }, []);

  const setCity = useCallback((code: CityCode) => {
    setCityState(code);
    storage.saveCity(code);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      storage.saveTheme(next);
      return next;
    });
  }, []);

  const completeOnboarding = useCallback(() => {
    setOnboardingDone(true);
    storage.saveOnboardingDone(true);
  }, []);

  const resetOnboarding = useCallback(() => {
    setOnboardingDone(false);
    storage.saveOnboardingDone(false);
  }, []);

  const value = useMemo(
    () => ({
      language,
      city,
      theme,
      onboardingDone,
      setLanguage,
      setCity,
      toggleTheme,
      completeOnboarding,
      resetOnboarding,
    }),
    [language, city, theme, onboardingDone, setLanguage, setCity, toggleTheme, completeOnboarding, resetOnboarding],
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}
