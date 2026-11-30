import { createContext } from "react";
import type { CityCode, LanguageCode, ThemeMode } from "../services/storage";

// Réunit ce que le mobile gardait dans ThemeContext + storageService :
// langue, ville, thème et état de l'onboarding, partagés dans toute l'app.
export interface Preferences {
  language: LanguageCode;
  city: CityCode | null;
  theme: ThemeMode;
  onboardingDone: boolean;
  setLanguage: (code: LanguageCode) => void;
  setCity: (code: CityCode) => void;
  toggleTheme: () => void;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
}

export const PreferencesContext = createContext<Preferences | null>(null);
