import { useState } from "react";
import { useTranslation } from "react-i18next";
import Header from "../components/Header";

const STEP_KEYS = ["nas", "ramq", "bank", "license", "housing"] as const;
type StepKey = (typeof STEP_KEYS)[number];

// Mêmes clés que sur mobile (AsyncStorage → localStorage)
const STORAGE_KEY = "admin_steps_progress";
const DATES_KEY = "admin_steps_dates";

const readJson = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const writeJson = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* stockage indisponible */
  }
};

const AdminStepsScreen = () => {
  const { t, i18n } = useTranslation();
  const [completed, setCompleted] = useState<string[]>(() => readJson(STORAGE_KEY, []));
  const [dates, setDates] = useState<Record<string, string>>(() => readJson(DATES_KEY, {}));

  const toggleStep = (key: StepKey) => {
    const isDone = completed.includes(key);
    const nextCompleted = isDone ? completed.filter((k) => k !== key) : [...completed, key];
    const nextDates = { ...dates };
    if (isDone) delete nextDates[key];
    else nextDates[key] = new Date().toISOString();
    setCompleted(nextCompleted);
    setDates(nextDates);
    writeJson(STORAGE_KEY, nextCompleted);
    writeJson(DATES_KEY, nextDates);
  };

  const doneCount = STEP_KEYS.filter((k) => completed.includes(k)).length;
  const total = STEP_KEYS.length;
  const percent = Math.round((doneCount / total) * 100);
  const allDone = doneCount === total;

  // Date dans la langue choisie (le mobile l'affichait toujours en français)
  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString(i18n.language, { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="max-w-3xl">
      <Header title={t("admin.title")} subtitle={t("admin.subtitle")} emoji="📋" backTo="/home" />

      {/* Progression */}
      <section className="mb-6 rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-2 flex items-baseline justify-between">
          <p className="font-medium">
            {doneCount}/{total} {t("admin.progress")}
          </p>
          <p className={`font-display text-xl font-bold ${allDone ? "text-health" : "text-brand dark:text-brand-light"}`}>
            {percent}%
          </p>
        </div>
        <div
          className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={doneCount}
        >
          <div
            className={`h-full rounded-full transition-all duration-500 ${allDone ? "bg-health" : "bg-brand dark:bg-brand-light"}`}
            style={{ width: `${percent}%` }}
          />
        </div>
        {allDone && <p className="mt-3 font-medium text-health">🎉 {t("admin.congrats")}</p>}
      </section>

      {/* Étapes */}
      <ol className="space-y-3">
        {STEP_KEYS.map((key, index) => {
          const isDone = completed.includes(key);
          return (
            <li
              key={key}
              className={`rounded-2xl border p-5 shadow-sm transition-colors ${
                isDone
                  ? "border-health/40 bg-health/5"
                  : "border-slate-200/70 bg-white dark:border-slate-800 dark:bg-slate-900"
              }`}
            >
              <div className="flex items-start gap-4">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isDone}
                  aria-label={isDone ? t("admin.markUndone") : t("admin.markDone")}
                  title={isDone ? t("admin.markUndone") : t("admin.markDone")}
                  onClick={() => toggleStep(key)}
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 text-lg font-bold transition-colors ${
                    isDone
                      ? "border-health bg-health text-white"
                      : "border-slate-300 hover:border-brand dark:border-slate-600 dark:hover:border-brand-light"
                  }`}
                >
                  {isDone && "✓"}
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-sm font-semibold text-slate-400">0{index + 1}</span>
                    <h2
                      className={`font-display text-base font-semibold md:text-lg ${
                        isDone ? "text-slate-500 line-through decoration-health/60 dark:text-slate-400" : ""
                      }`}
                    >
                      {t(`admin.steps.${key}.title`)}
                    </h2>
                    <span
                      className={`ml-auto rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        isDone
                          ? "bg-health/15 text-health"
                          : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                      }`}
                    >
                      {t(isDone ? "admin.status.completed" : "admin.status.notStarted")}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {t(`admin.steps.${key}.description`)}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={t(`admin.steps.${key}.link`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-brand hover:underline dark:text-brand-light"
                    >
                      🔗 {t("admin.officialSite")} ↗
                    </a>
                    {isDone && dates[key] && (
                      <span className="text-xs text-health">
                        ✅ {t("admin.completedOn")} {formatDate(dates[key])}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

export default AdminStepsScreen;
