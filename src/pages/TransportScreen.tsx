import { useEffect, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import Header from "../components/Header";
import LocationStatus from "../components/LocationStatus";
import { TRANSIT_NAMES } from "../constants";
import { usePreferences } from "../context/usePreferences";
import { nearbySearchUrl, useGeolocation } from "../hooks/useGeolocation";
import { getTransportData, type TransportInfo } from "../services/firestore";
import type { CityCode } from "../services/storage";

// Mêmes recherches que sur mobile (les sites officiels n'acceptent pas de coordonnées GPS).
const STOP_QUERIES: Record<CityCode, string> = {
  quebec: "arrêts RTC",
  levis: "arrêts de bus STLévis",
  montreal: "stations STM métro",
};

const ITINERARY_URL = "https://www.google.com/maps/dir/?api=1&travelmode=transit";

type Status = "loading" | "ready" | "error";

// Les tarifs sont saisis en texte dans Firestore ("4.00$", "3,85 $"...).
// On en extrait le montant pour l'afficher au format de la langue choisie
// (fr : 3,85 $ · en : $3.85). Pas de montant (ex. "—") → ligne masquée.
const formatFare = (value: string | undefined, lang: string): string | null => {
  const match = value?.replace(/\s/g, "").match(/\d+(?:[.,]\d{1,2})?/);
  if (!match) return null;
  const amount = Number(match[0].replace(",", "."));
  return new Intl.NumberFormat(`${lang}-CA`, { style: "currency", currency: "CAD", currencyDisplay: "narrowSymbol" }).format(amount);
};

const cache: Partial<Record<CityCode, TransportInfo>> = {};

const Card = ({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) => (
  <section
    className={`rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 ${className}`}
  >
    <h2 className="mb-4 font-display text-lg font-semibold">{title}</h2>
    {children}
  </section>
);

const TransportScreen = () => {
  const { t, i18n } = useTranslation();
  const { city: savedCity } = usePreferences();
  const city: CityCode = savedCity ?? "quebec";
  const cityName = t(`cities.${city}`);
  const { coords, state: locationState, request: requestLocation } = useGeolocation();

  const [data, setData] = useState<TransportInfo | null>(cache[city] ?? null);
  const [status, setStatus] = useState<Status>(cache[city] ? "ready" : "loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (cache[city]) return;
    let active = true;
    getTransportData(city)
      .then((info) => {
        cache[city] = info;
        if (!active) return;
        setData(info);
        setStatus("ready");
      })
      .catch((error) => {
        console.error("Erreur transport :", error);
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

  const tips = data
    ? [1, 2, 3].map((n) => data[`tip_${i18n.language}_${n}`] || data[`tip_fr_${n}`]).filter(Boolean)
    : [];

  return (
    <>
      <Header
        title={t("transport.title")}
        subtitle={`${TRANSIT_NAMES[city]} · ${t("transport.subtitle")}`}
        emoji="🚌"
        backTo="/home"
      />

      {status === "loading" && (
        <div className="py-16 text-center text-slate-500 dark:text-slate-400">
          <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-brand dark:border-slate-700 dark:border-t-brand-light" />
          {t("transport.loading")}
        </div>
      )}

      {status === "error" && (
        <div className="rounded-2xl border border-emergency/30 bg-emergency/5 p-6 text-center">
          <p className="text-slate-700 dark:text-slate-200">{t("transport.error")}</p>
          <button
            type="button"
            onClick={retry}
            className="mt-4 rounded-xl bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-dark"
          >
            {t("transport.retry")}
          </button>
        </div>
      )}

      {status === "ready" && data && (
        <div className="grid gap-4 lg:grid-cols-2">
          {/* Tarifs */}
          <Card title={`💳 ${t("transport.fares")}`}>
            <dl className="divide-y divide-slate-100 dark:divide-slate-800">
              {[
                { emoji: "🧑", label: t("transport.fare_adult"), value: formatFare(data.fare_adult, i18n.language) },
                { emoji: "🎓", label: t("transport.fare_reduced"), value: formatFare(data.fare_reduced, i18n.language) },
                { emoji: "📅", label: t("transport.fare_monthly"), value: formatFare(data.fare_monthly, i18n.language) },
                {
                  emoji: "🎟️",
                  label: t("transport.fare_monthly_reduced"),
                  value: formatFare(data.fare_monthly_reduced, i18n.language),
                },
              ]
                .filter((row) => row.value)
                .map((row) => (
                <div key={row.label} className="flex items-center justify-between py-3">
                  <dt className="text-slate-600 dark:text-slate-300">
                    {row.emoji} {row.label}
                  </dt>
                  <dd className="font-display text-lg font-bold text-brand dark:text-brand-light">{row.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {t("transport.faresNote")}{" "}
              <a href={data.website} target="_blank" rel="noopener noreferrer" className="font-medium text-brand hover:underline dark:text-brand-light">
                {TRANSIT_NAMES[city]} ↗
              </a>
            </p>
          </Card>

          {/* Conseils + contact */}
          <Card title={`📖 ${t("transport.tips")}`}>
            <ul className="space-y-3">
              {tips.map((tip) => (
                <li key={tip} className="flex gap-3 text-slate-700 dark:text-slate-200">
                  <span>💡</span>
                  <span className="leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={data.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
              >
                🌐 {data.network}
              </a>
              <a
                href={`tel:${data.phone.replace(/[^\d+]/g, "")}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                📞 {data.phone}
              </a>
            </div>
          </Card>

          {/* Itinéraire */}
          <Card title={`🗺️ ${t("transport.itinerary.title")}`}>
            <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {t("transport.itinerary.desc")}
            </p>
            <a
              href={ITINERARY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-health px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
            >
              🗺️ {t("transport.itinerary.open")} ↗
            </a>
          </Card>

          {/* Arrêts proches */}
          <Card title={`🚏 ${t("transport.stations.title")}`}>
            <LocationStatus state={locationState} cityName={cityName} onRequest={requestLocation} />
            <a
              href={nearbySearchUrl(STOP_QUERIES[city], coords, cityName)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-sunset px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
            >
              🚏 {t("transport.stations.open")} ↗
            </a>
          </Card>
        </div>
      )}
    </>
  );
};

export default TransportScreen;
