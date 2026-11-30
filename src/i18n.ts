// Équivalent web de translationService.js (mobile).
// Les fichiers de traduction sont les mêmes que sur mobile (+ quelques clés web).
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import fr from "./locales/fr.json";
import en from "./locales/en.json";
import es from "./locales/es.json";
import { getLanguage } from "./services/storage";

void i18n.use(initReactI18next).init({
  lng: getLanguage() ?? "fr",
  fallbackLng: "fr",
  resources: {
    fr: { translation: fr },
    en: { translation: en },
    es: { translation: es },
  },
  interpolation: { escapeValue: false },
});

export default i18n;
