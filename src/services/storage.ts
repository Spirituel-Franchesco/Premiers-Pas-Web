// Équivalent web de storageService.js (mobile) : localStorage remplace AsyncStorage.
// Mêmes clés que sur mobile pour garder la logique identique.

export type LanguageCode = "fr" | "en" | "es";
export type CityCode = "quebec" | "levis" | "montreal";
export type ThemeMode = "light" | "dark";

const KEYS = {
  LANGUAGE: "user_language",
  CITY: "user_city",
  ONBOARDING_DONE: "onboarding_done",
  THEME: "app_theme",
} as const;

const LANGUAGE_CODES: LanguageCode[] = ["fr", "en", "es"];
const CITY_CODES: CityCode[] = ["quebec", "levis", "montreal"];

// localStorage peut lancer une erreur (navigation privée, stockage bloqué) :
// on ne veut jamais que l'app plante pour ça.
const read = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* stockage indisponible : on garde la valeur en mémoire seulement */
  }
};

export const getLanguage = (): LanguageCode | null => {
  const value = read(KEYS.LANGUAGE);
  return LANGUAGE_CODES.includes(value as LanguageCode)
    ? (value as LanguageCode)
    : null;
};

export const getCity = (): CityCode | null => {
  const value = read(KEYS.CITY);
  return CITY_CODES.includes(value as CityCode) ? (value as CityCode) : null;
};

export const getTheme = (): ThemeMode | null => {
  const value = read(KEYS.THEME);
  return value === "dark" || value === "light" ? value : null;
};

export const isOnboardingDone = (): boolean =>
  read(KEYS.ONBOARDING_DONE) === "true";

export const saveLanguage = (code: LanguageCode) => write(KEYS.LANGUAGE, code);
export const saveCity = (code: CityCode) => write(KEYS.CITY, code);
export const saveTheme = (mode: ThemeMode) => write(KEYS.THEME, mode);
export const saveOnboardingDone = (done: boolean) =>
  write(KEYS.ONBOARDING_DONE, done ? "true" : "false");
