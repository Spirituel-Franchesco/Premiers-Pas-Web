import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MODULES, TRANSIT_NAMES } from "../constants";
import { usePreferences } from "../context/usePreferences";

const HomeScreen = () => {
  const { t } = useTranslation();
  const { city } = usePreferences();
  const cityCode = city ?? "quebec";

  return (
    <>
      {/* Bandeau d'accueil : ville choisie */}
      <section className="relative mb-8 overflow-hidden rounded-3xl bg-linear-to-br from-brand to-brand-light px-6 py-8 text-white shadow-lg shadow-brand/20 md:px-10 md:py-12">
        <p className="text-white/80">{t("home.welcome")}</p>
        <h1 className="mt-1 font-display text-4xl font-bold tracking-tight md:text-5xl">
          {t(`cities.${cityCode}`)}
        </h1>
        <Link
          to="/settings"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-white/25"
        >
          📍 {t("home.changeCity")}
        </Link>
        <span
          aria-hidden
          className="pointer-events-none absolute -right-4 -bottom-12 text-[9rem] opacity-15 select-none md:text-[12rem]"
        >
          ⚜️
        </span>
      </section>

      {/* Grille des modules */}
      <div className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-3">
        {MODULES.map((module) => (
          <Link
            key={module.key}
            to={module.path}
            className="group rounded-2xl border border-slate-200/70 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md md:p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <div
              className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-2xl md:h-14 md:w-14 md:text-3xl ${module.tint}`}
            >
              {module.emoji}
            </div>
            <h2 className="font-display text-base font-semibold group-hover:text-brand md:text-lg dark:group-hover:text-brand-light">
              {t(`home.modules.${module.key}`)}
            </h2>
            <p className="mt-1 text-xs leading-snug text-slate-500 md:text-sm dark:text-slate-400">
              {module.key === "transport"
                ? `${TRANSIT_NAMES[cityCode]}, ${t("home.modules.transportSub")}`
                : t(`home.modules.${module.key}Sub`)}
            </p>
          </Link>
        ))}
      </div>
    </>
  );
};

export default HomeScreen;
