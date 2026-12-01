import { useEffect, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import Header from "../components/Header";
import LocationStatus from "../components/LocationStatus";
import { usePreferences } from "../context/usePreferences";
import { nearbySearchUrl, useGeolocation } from "../hooks/useGeolocation";
import { getHealthData, type HealthInfo } from "../services/firestore";
import type { CityCode } from "../services/storage";

const GAP_URL = "https://www.quebec.ca/sante/trouver-une-ressource/guichet-acces-premiere-ligne";

type Status = "loading" | "ready" | "error";

const cache: Partial<Record<CityCode, HealthInfo>> = {};

const Card = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
    <h2 className="mb-4 font-display text-lg font-semibold">{title}</h2>
    {children}
  </section>
);

const HealthScreen = () => {
  const { t, i18n } = useTranslation();
  const { city: savedCity } = usePreferences();
  const city: CityCode = savedCity ?? "quebec";
  const cityName = t(`cities.${city}`);
  const { coords, state: locationState, request: requestLocation } = useGeolocation();

  const [data, setData] = useState<HealthInfo | null>(cache[city] ?? null);
  const [status, setStatus] = useState<Status>(cache[city] ? "ready" : "loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (cache[city]) return;
    let active = true;
    getHealthData(city)
      .then((info) => {
        cache[city] = info;
        if (!active) return;
        setData(info);
        setStatus("ready");
      })
      .catch((error) => {
        console.error("Erreur santé :", error);
        if (active) setStatus("error");
      });
    return () => {
      active = false;
    };
  }, [city, attempt]);

  const retry = () => {
    setStatus("loading");
    setAttempt((n) => n + 1);
  };

  const localized = (base: string) => (data ? data[`${base}_${i18n.language}`] || data[`${base}_fr`] : undefined);
  const tips = [1, 2, 3].map((n) => localized(`ramq_tip${n}`)).filter(Boolean);

  return (
    <>
      <Header title={t("health.title")} subtitle={t("health.subtitle")} emoji="🏥" backTo="/home" />

      {/* Urgence et 811 : toujours visibles, même si Firestore ne répond pas */}
      <div className="mb-6 grid gap-3 sm:grid-cols-2">
        <a
          href="tel:911"
          className="flex items-center gap-4 rounded-2xl bg-emergency p-4 text-white shadow-lg shadow-emergency/20 transition hover:opacity-95"
        >
          <span className="text-3xl">🚨</span>
          <span>
            <span className="block font-display text-lg font-bold">
              {t("health.emergencyTitle")} · 911
            </span>
            <span className="block text-sm text-white/90">{t("health.emergencyDesc")}</span>
          </span>
        </a>
        <a
          href="tel:811"
          className="flex items-center gap-4 rounded-2xl bg-health p-4 text-white shadow-lg shadow-health/20 transition hover:opacity-95"
        >
          <span className="text-3xl">📞</span>
          <span>
            <span className="block font-display text-lg font-bold">{t("health.infoSante")}</span>
            <span className="block text-sm text-white/90">{t("health.infoSanteSub")}</span>
          </span>
        </a>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Les 3 options du 811 */}
        <Card title={`☎️ ${t("health.infoSante")}`}>
          <p className="mb-3 text-sm text-slate-500 dark:text-slate-400">{t("health.options811")}</p>
          <ul className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            <li>🩺 {t("health.opt1")}</li>
            <li>🤝 {t("health.opt2")}</li>
            <li>👨‍⚕️ {t("health.opt3")}</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href="tel:811"
              className="inline-flex items-center gap-1.5 rounded-xl bg-health px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
            >
              📞 {t("health.infoSanteCall")}
            </a>
            <a
              href={GAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              🌐 {t("health.gapOnline")} ↗
            </a>
          </div>
        </Card>

        {/* CLSC et cliniques proches */}
        <Card title={`📍 ${t("health.findCare")}`}>
          <LocationStatus state={locationState} cityName={cityName} onRequest={requestLocation} />
          <div className="grid gap-2 sm:grid-cols-2">
            <a
              href={nearbySearchUrl("CLSC", coords, cityName)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 transition hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <span className="text-2xl">🏨</span>
              <span>
                <span className="block text-sm font-semibold">{t("health.clsc")}</span>
                <span className="block text-xs text-slate-500 dark:text-slate-400">{t("health.clscSub")} ↗</span>
              </span>
            </a>
            <a
              href={nearbySearchUrl("clinique sans rendez-vous", coords, cityName)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 transition hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <span className="text-2xl">👨‍⚕️</span>
              <span>
                <span className="block text-sm font-semibold">{t("health.clinic")}</span>
                <span className="block text-xs text-slate-500 dark:text-slate-400">{t("health.clinicSub")} ↗</span>
              </span>
            </a>
          </div>
        </Card>

        {/* RAMQ (Firestore) */}
        <div className="lg:col-span-2">
          {status === "loading" && (
            <div className="py-10 text-center">
              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-brand dark:border-slate-700 dark:border-t-brand-light" />
            </div>
          )}

          {status === "error" && (
            <div className="rounded-2xl border border-emergency/30 bg-emergency/5 p-6 text-center">
              <p className="text-slate-700 dark:text-slate-200">{t("health.error")}</p>
              <button
                type="button"
                onClick={retry}
                className="mt-4 rounded-xl bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-dark"
              >
                {t("health.retry")}
              </button>
            </div>
          )}

          {status === "ready" && data && (
            <Card title={`🪪 ${t("health.ramq")}`}>
              <dl className="grid gap-4 sm:grid-cols-3">
                <div>
                  <dt className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                    {t("health.ramqDelay")}
                  </dt>
                  <dd className="mt-1 font-medium">{localized("ramq_delay")}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                    {t("health.ramqPhone")}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`tel:${data.ramq_phone.replace(/[^\d+]/g, "")}`}
                      className="font-medium text-brand hover:underline dark:text-brand-light"
                    >
                      📞 {data.ramq_phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                    {t("health.ramqWebsite")}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={data.ramq_website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-brand hover:underline dark:text-brand-light"
                    >
                      🌐 ramq.gouv.qc.ca ↗
                    </a>
                  </dd>
                </div>
              </dl>
              {tips.length > 0 && (
                <>
                  <h3 className="mt-6 mb-3 font-semibold">💡 {t("health.ramqTips")}</h3>
                  <ul className="space-y-2 text-slate-700 dark:text-slate-200">
                    {tips.map((tip) => (
                      <li key={tip} className="flex gap-2">
                        <span className="text-health">✓</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </Card>
          )}
        </div>
      </div>
    </>
  );
};

export default HealthScreen;
