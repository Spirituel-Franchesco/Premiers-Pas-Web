import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "../components/Header";

// Même ordre et mêmes emojis que sur mobile. `path` : lien vers le module concerné.
const GUIDES = [
  { key: "welcome", emoji: "👋" },
  { key: "navigation", emoji: "🗺️" },
  { key: "admin", emoji: "📋", path: "/admin-steps" },
  { key: "transport", emoji: "🚌", path: "/transport" },
  { key: "climate", emoji: "❄️", path: "/climate" },
  { key: "health", emoji: "🏥", path: "/health" },
  { key: "vocabulary", emoji: "💬", path: "/vocabulary" },
  { key: "daily", emoji: "🏪", path: "/daily-life" },
  { key: "settings", emoji: "⚙️", path: "/settings" },
] as const;

const GuidesScreen = () => {
  const { t } = useTranslation();

  return (
    <div className="max-w-3xl">
      <Header title={t("guides.title")} subtitle={t("guides.subtitle")} emoji="📚" />

      <div className="space-y-3">
        {GUIDES.map((guide, index) => (
          // <details> : accordéon natif (clavier et lecteurs d'écran inclus)
          <details
            key={guide.key}
            open={index === 0}
            className="group rounded-2xl border border-slate-200/70 bg-white shadow-sm open:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <summary className="flex cursor-pointer list-none items-center gap-4 p-5 [&::-webkit-details-marker]:hidden">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-2xl dark:bg-brand-light/15">
                {guide.emoji}
              </span>
              <span className="flex-1 font-display text-base font-semibold md:text-lg">
                {t(`guides.${guide.key}.title`)}
              </span>
              <span className="text-slate-400 transition-transform group-open:rotate-180" aria-hidden>
                ▾
              </span>
            </summary>

            <div className="border-t border-slate-100 px-5 pt-4 pb-5 dark:border-slate-800">
              <p className="text-slate-600 dark:text-slate-300">{t(`guides.${guide.key}.description`)}</p>
              <ul className="mt-4 space-y-2">
                {[1, 2, 3, 4].map((n) => (
                  <li key={n} className="flex gap-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    <span className="mt-0.5 text-brand dark:text-brand-light">●</span>
                    <span>{t(`guides.${guide.key}.point${n}`)}</span>
                  </li>
                ))}
              </ul>
              {"path" in guide && (
                <Link
                  to={guide.path}
                  className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
                >
                  {t("guides.openModule")} →
                </Link>
              )}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
};

export default GuidesScreen;
