import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "../components/Header";
import { CITIES, LANGUAGES } from "../constants";
import { usePreferences } from "../context/usePreferences";

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mb-8">
    <h2 className="mb-3 px-1 text-sm font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
      {title}
    </h2>
    <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200/70 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
      {children}
    </div>
  </section>
);

const Choice = ({
  selected,
  onSelect,
  children,
}: {
  selected: boolean;
  onSelect: () => void;
  children: ReactNode;
}) => (
  <button
    type="button"
    aria-pressed={selected}
    onClick={onSelect}
    className={`flex w-full items-center gap-3 px-5 py-4 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60 ${
      selected ? "font-semibold text-brand dark:text-brand-light" : ""
    }`}
  >
    <span className="flex flex-1 items-center gap-3">{children}</span>
    {selected && <span className="font-bold">✓</span>}
  </button>
);

const SettingsScreen = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { language, setLanguage, city, setCity, theme, toggleTheme, resetOnboarding } =
    usePreferences();
  const isDark = theme === "dark";

  const handleRestart = () => {
    resetOnboarding();
    navigate("/", { replace: true });
  };

  return (
    <div className="max-w-2xl">
      <Header title={t("settings.title")} emoji="⚙️" />

      <Section title={t("settings.language")}>
        {LANGUAGES.map((lang) => (
          <Choice
            key={lang.code}
            selected={language === lang.code}
            onSelect={() => setLanguage(lang.code)}
          >
            <span className="text-xl">{lang.flag}</span>
            {lang.label}
          </Choice>
        ))}
      </Section>

      <Section title={t("settings.city")}>
        {CITIES.map((c) => (
          <Choice key={c.code} selected={city === c.code} onSelect={() => setCity(c.code)}>
            <span className="text-xl">{c.emoji}</span>
            {t(`cities.${c.code}`)}
          </Choice>
        ))}
      </Section>

      <Section title={t("settings.theme")}>
        <button
          type="button"
          role="switch"
          aria-checked={isDark}
          onClick={toggleTheme}
          className="flex w-full items-center gap-3 px-5 py-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60"
        >
          <span className="text-xl">{isDark ? "🌙" : "☀️"}</span>
          <span className="flex-1">{isDark ? t("settings.dark") : t("settings.light")}</span>
          <span
            className={`relative h-7 w-12 rounded-full transition-colors ${isDark ? "bg-brand-light" : "bg-slate-300"}`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${isDark ? "left-6" : "left-1"}`}
            />
          </span>
        </button>
      </Section>

      <Section title={t("settings.about")}>
        <div className="px-5 py-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {t("guides.welcome.description")}
        </div>
        <button
          type="button"
          onClick={handleRestart}
          className="w-full px-5 py-4 text-left text-sm font-medium text-brand hover:bg-slate-50 dark:text-brand-light dark:hover:bg-slate-800/60"
        >
          ↺ {t("settings.restart")}
        </button>
      </Section>
    </div>
  );
};

export default SettingsScreen;
