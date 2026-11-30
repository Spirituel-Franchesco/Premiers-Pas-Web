import type { CityCode, LanguageCode } from "./services/storage";

export const LANGUAGES: { code: LanguageCode; label: string; flag: string }[] = [
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "es", label: "Español", flag: "🇪🇸" },
];

export const CITIES: { code: CityCode; emoji: string }[] = [
  { code: "quebec", emoji: "🏙️" },
  { code: "levis", emoji: "🌉" },
  { code: "montreal", emoji: "🗺️" },
];

export const TRANSIT_NAMES: Record<CityCode, string> = {
  quebec: "RTC",
  levis: "STLévis",
  montreal: "STM",
};

export type ModuleKey =
  | "transport"
  | "daily"
  | "health"
  | "vocabulary"
  | "climate"
  | "admin";

// Même ordre et mêmes emojis que la grille de l'accueil mobile.
// `tint` : classes Tailwind écrites en entier pour que Tailwind les détecte.
export const MODULES: {
  key: ModuleKey;
  path: string;
  emoji: string;
  tint: string;
}[] = [
  { key: "transport", path: "/transport", emoji: "🚌", tint: "bg-orange-100 dark:bg-orange-400/15" },
  { key: "daily", path: "/daily-life", emoji: "🏪", tint: "bg-green-100 dark:bg-green-400/15" },
  { key: "health", path: "/health", emoji: "🏥", tint: "bg-pink-100 dark:bg-pink-400/15" },
  { key: "vocabulary", path: "/vocabulary", emoji: "💬", tint: "bg-blue-100 dark:bg-blue-400/15" },
  { key: "climate", path: "/climate", emoji: "❄️", tint: "bg-cyan-100 dark:bg-cyan-400/15" },
  { key: "admin", path: "/admin-steps", emoji: "📋", tint: "bg-purple-100 dark:bg-purple-400/15" },
];
