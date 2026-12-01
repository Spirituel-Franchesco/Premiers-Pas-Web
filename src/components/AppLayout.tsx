import { Suspense, useEffect } from "react";
import { Link, Navigate, Outlet, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import logo from "../assets/logo-mark.png";
import { MODULES } from "../constants";
import { usePreferences } from "../context/usePreferences";
import Footer from "./Footer";

const NAV_ITEMS = [
  { to: "/home", key: "home", emoji: "🏠" },
  { to: "/guides", key: "guides", emoji: "📚" },
  { to: "/settings", key: "settings", emoji: "⚙️" },
] as const;

const MODULE_PATHS = MODULES.map((m) => m.path);

// Les pages de modules restent « dans » l'accueil pour la navigation.
const isNavActive = (to: string, pathname: string) =>
  to === "/home"
    ? pathname === "/home" || MODULE_PATHS.includes(pathname)
    : pathname === to;

/**
 * Coquille commune à toutes les pages après l'onboarding :
 * barre latérale sur ordinateur, barre du bas sur mobile (comme l'app).
 */
const AppLayout = () => {
  const { t } = useTranslation();
  const { onboardingDone, city } = usePreferences();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Nouvel utilisateur (peu importe l'adresse) : on passe par le splash, qui mène à l'onboarding
  if (!onboardingDone) return <Navigate to="/" replace />;

  return (
    <div className="min-h-dvh md:flex">
      {/* Barre latérale (ordinateur) */}
      <aside className="hidden border-r border-slate-200 bg-white px-4 py-6 md:fixed md:inset-y-0 md:flex md:w-64 md:flex-col dark:border-slate-800 dark:bg-slate-900">
        <Link to="/home" className="mb-8 flex items-center gap-3 px-2">
          <img src={logo} alt="" className="h-11 w-11 object-contain" />
          <span className="font-display text-lg font-bold text-brand dark:text-brand-light">
            Premiers Pas
          </span>
        </Link>

        <nav className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.to, pathname);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 font-medium transition-colors ${
                  active
                    ? "bg-brand/10 text-brand dark:bg-brand-light/15 dark:text-brand-light"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                <span className="text-lg">{item.emoji}</span>
                {t(`nav.${item.key}`)}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-4">
          {city && (
            <Link
              to="/settings"
              className="flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-sm text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              📍 <span className="font-medium">{t(`cities.${city}`)}</span>
            </Link>
          )}
          <Footer />
        </div>
      </aside>

      {/* Contenu */}
      <div className="flex-1 md:pl-64">
        <main className="mx-auto w-full max-w-5xl px-4 pt-6 pb-28 md:px-10 md:pt-10 md:pb-12">
          <Suspense
            fallback={
              <div className="py-20 text-center">
                <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-brand dark:border-slate-700 dark:border-t-brand-light" />
              </div>
            }
          >
            <Outlet />
          </Suspense>
          <div className="mt-10 md:hidden">
            <Footer />
          </div>
        </main>
      </div>

      {/* Barre du bas (mobile) */}
      <nav className="fixed inset-x-0 bottom-0 z-10 flex border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden dark:border-slate-800 dark:bg-slate-900/95">
        {NAV_ITEMS.map((item) => {
          const active = isNavActive(item.to, pathname);
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-current={active ? "page" : undefined}
              className="flex flex-1 flex-col items-center gap-0.5 py-3"
            >
              <span className="text-xl">{item.emoji}</span>
              <span
                className={`text-xs ${
                  active
                    ? "font-bold text-brand dark:text-brand-light"
                    : "font-medium text-slate-500 dark:text-slate-400"
                }`}
              >
                {t(`nav.${item.key}`)}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default AppLayout;
