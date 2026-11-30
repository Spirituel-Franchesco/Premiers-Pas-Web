import { useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CITIES, LANGUAGES } from "../constants";
import { usePreferences } from "../context/usePreferences";
import type { CityCode } from "../services/storage";

interface OptionProps {
  selected: boolean;
  onSelect: () => void;
  children: ReactNode;
}

const Option = ({ selected, onSelect, children }: OptionProps) => (
  <button
    type="button"
    aria-pressed={selected}
    onClick={onSelect}
    className={`flex w-full items-center gap-4 rounded-2xl border-2 px-5 py-4 text-left text-lg transition-colors ${
      selected
        ? "border-brand bg-brand/5 font-semibold text-brand dark:border-brand-light dark:bg-brand-light/10 dark:text-brand-light"
        : "border-slate-200 font-medium hover:border-slate-300 dark:border-slate-700 dark:hover:border-slate-600"
    }`}
  >
    <span className="flex flex-1 items-center gap-4">{children}</span>
    {selected && <span className="font-bold">✓</span>}
  </button>
);

const OnboardingScreen = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { language, setLanguage, city, setCity, completeOnboarding } = usePreferences();
  const [step, setStep] = useState<0 | 1>(0);
  const [selectedCity, setSelectedCity] = useState<CityCode | null>(city);

  const handleContinue = () => {
    if (step === 0) {
      setStep(1);
      return;
    }
    if (!selectedCity) return;
    setCity(selectedCity);
    completeOnboarding();
    navigate("/home", { replace: true });
  };

  const canContinue = step === 0 || selectedCity !== null;

  return (
    <div className="flex min-h-dvh items-center justify-center bg-linear-to-br from-brand to-brand-light p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl md:p-8 dark:bg-slate-900">
        {/* Indicateur d'étapes */}
        <div className="mb-8 flex items-center justify-center gap-2" aria-hidden>
          <span className={`h-3 rounded-full transition-all ${step === 0 ? "w-6 bg-brand" : "w-3 bg-slate-200 dark:bg-slate-700"}`} />
          <span className="h-0.5 w-14 bg-slate-200 dark:bg-slate-700" />
          <span className={`h-3 rounded-full transition-all ${step === 1 ? "w-6 bg-brand" : "w-3 bg-slate-200 dark:bg-slate-700"}`} />
        </div>

        {step === 0 ? (
          <section className="text-center">
            <p className="text-6xl">🌍</p>
            <h1 className="mt-4 font-display text-3xl font-bold">{t("onboarding.welcome")}</h1>
            <p className="mt-2 mb-8 text-slate-500 dark:text-slate-400">
              {t("onboarding.chooseLanguage")}
            </p>
            <div className="space-y-3">
              {LANGUAGES.map((lang) => (
                <Option
                  key={lang.code}
                  selected={language === lang.code}
                  onSelect={() => setLanguage(lang.code)}
                >
                  <span className="text-3xl">{lang.flag}</span>
                  {lang.label}
                </Option>
              ))}
            </div>
          </section>
        ) : (
          <section className="text-center">
            <button
              type="button"
              onClick={() => setStep(0)}
              className="mb-2 block text-sm font-semibold text-brand hover:underline dark:text-brand-light"
            >
              {t("onboarding.back")}
            </button>
            <p className="text-6xl">📍</p>
            <h1 className="mt-4 mb-8 font-display text-3xl font-bold">
              {t("onboarding.chooseCity")}
            </h1>
            <div className="space-y-3">
              {CITIES.map((c) => (
                <Option
                  key={c.code}
                  selected={selectedCity === c.code}
                  onSelect={() => setSelectedCity(c.code)}
                >
                  <span className="text-3xl">{c.emoji}</span>
                  {t(`cities.${c.code}`)}
                </Option>
              ))}
            </div>
          </section>
        )}

        <button
          type="button"
          onClick={handleContinue}
          disabled={!canContinue}
          className="mt-8 w-full rounded-2xl bg-brand py-4 text-lg font-bold tracking-wide text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-slate-400 disabled:shadow-none"
        >
          {step === 0 ? t("onboarding.continue") : t("onboarding.start")}
        </button>
      </div>
    </div>
  );
};

export default OnboardingScreen;
