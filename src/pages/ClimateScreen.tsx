import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Header from "../components/Header";
import { usePreferences } from "../context/usePreferences";
import type { CityCode } from "../services/storage";

// Mêmes coordonnées que sur mobile. Météo : Open-Meteo (gratuit, sans clé).
const CITY_COORDS: Record<CityCode, { lat: number; lon: number }> = {
  quebec: { lat: 46.8139, lon: -71.208 },
  levis: { lat: 46.7139, lon: -71.1745 },
  montreal: { lat: 45.5017, lon: -73.5673 },
};

const SEASONS = [
  { key: "winter", emoji: "❄️", months: [12, 1, 2, 3], tint: "bg-blue-50 text-blue-800 dark:bg-blue-400/10 dark:text-blue-200" },
  { key: "spring", emoji: "🌸", months: [4, 5], tint: "bg-purple-50 text-purple-800 dark:bg-purple-400/10 dark:text-purple-200" },
  { key: "summer", emoji: "☀️", months: [6, 7, 8], tint: "bg-amber-50 text-amber-800 dark:bg-amber-400/10 dark:text-amber-200" },
  { key: "fall", emoji: "🍂", months: [9, 10, 11], tint: "bg-orange-50 text-orange-800 dark:bg-orange-400/10 dark:text-orange-200" },
] as const;

type ClothingCategory = "cold" | "cool" | "mild" | "warm";

// Mêmes seuils que sur mobile
const clothingCategory = (temp: number): ClothingCategory => {
  if (temp <= -25) return "cold";
  if (temp <= 0) return "cool";
  if (temp <= 15) return "mild";
  return "warm";
};

const CLOTHING_EMOJI: Record<ClothingCategory, string> = { cold: "🧥🧤", cool: "🧥🧣", mild: "🧥", warm: "👕" };
const TEMP_COLOR: Record<ClothingCategory, string> = {
  cold: "text-brand dark:text-brand-light",
  cool: "text-brand-light",
  mild: "text-health",
  warm: "text-accent",
};

// Codes météo WMO (utilisés par Open-Meteo) → clé de traduction + emoji
const condition = (code: number, isDay = true): { key: string; emoji: string } => {
  if (code === 0) return { key: "clear", emoji: isDay ? "☀️" : "🌙" };
  if (code <= 2) return { key: "partly", emoji: isDay ? "⛅" : "☁️" };
  if (code === 3) return { key: "cloudy", emoji: "☁️" };
  if (code === 45 || code === 48) return { key: "fog", emoji: "🌫️" };
  if (code === 56 || code === 57 || code === 66 || code === 67) return { key: "freezingRain", emoji: "🧊" };
  if (code >= 51 && code <= 55) return { key: "drizzle", emoji: "🌦️" };
  if (code >= 61 && code <= 65) return { key: "rain", emoji: "🌧️" };
  if (code >= 71 && code <= 77) return { key: "snow", emoji: "🌨️" };
  if (code >= 80 && code <= 82) return { key: "showers", emoji: "🌦️" };
  if (code === 85 || code === 86) return { key: "snowShowers", emoji: "🌨️" };
  if (code >= 95) return { key: "storm", emoji: "⛈️" };
  return { key: "cloudy", emoji: "☁️" };
};

interface Weather {
  current: {
    temperature_2m: number;
    apparent_temperature: number;
    weather_code: number;
    wind_speed_10m: number;
    is_day: number;
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
}

const fetchWeather = async (city: CityCode): Promise<Weather> => {
  const { lat, lon } = CITY_COORDS[city];
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    "&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,is_day" +
    "&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=America%2FToronto";
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Open-Meteo ${response.status}`);
  return response.json();
};

type Status = "loading" | "ready" | "error";

const ClimateScreen = () => {
  const { t, i18n } = useTranslation();
  const { city: savedCity } = usePreferences();
  const city: CityCode = savedCity ?? "quebec";

  const [weather, setWeather] = useState<Weather | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    fetchWeather(city)
      .then((data) => {
        if (!active) return;
        setWeather(data);
        setStatus("ready");
      })
      .catch((error) => {
        console.error("Erreur météo :", error);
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

  const currentMonth = new Date().getMonth() + 1;
  const dayName = (isoDate: string, index: number) =>
    index === 0
      ? t("climate.today")
      : new Intl.DateTimeFormat(i18n.language, { weekday: "short" }).format(new Date(`${isoDate}T12:00:00`));

  const temp = weather ? Math.round(weather.current.temperature_2m) : null;
  const feels = weather ? Math.round(weather.current.apparent_temperature) : null;
  // Au Québec, le vent change tout : les conseils se basent sur le ressenti.
  const category = feels !== null ? clothingCategory(feels) : null;
  const now = weather ? condition(weather.current.weather_code, weather.current.is_day === 1) : null;

  return (
    <>
      <Header title={t("climate.title")} subtitle={t("climate.subtitle")} emoji="❄️" backTo="/home" />

      {status === "loading" && (
        <div className="py-16 text-center text-slate-500 dark:text-slate-400">
          <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-brand dark:border-slate-700 dark:border-t-brand-light" />
          {t("climate.loading")}
        </div>
      )}

      {status === "error" && (
        <div className="mb-8 rounded-2xl border border-emergency/30 bg-emergency/5 p-6 text-center">
          <p className="text-slate-700 dark:text-slate-200">{t("climate.error")}</p>
          <button
            type="button"
            onClick={retry}
            className="mt-4 rounded-xl bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-dark"
          >
            {t("climate.retry")}
          </button>
        </div>
      )}

      {status === "ready" && weather && temp !== null && feels !== null && category && now && (
        <div className="mb-10 grid gap-4 lg:grid-cols-2">
          {/* Météo actuelle */}
          <section className="rounded-3xl bg-linear-to-br from-brand to-brand-light p-6 text-white shadow-lg shadow-brand/20">
            <p className="text-sm text-white/80">
              {t("climate.currentTemp")} · {t(`cities.${city}`)}
            </p>
            <div className="mt-2 flex items-center gap-4">
              <span className="text-6xl">{now.emoji}</span>
              <div>
                <p className="font-display text-5xl font-bold">{temp}°C</p>
                <p className="text-white/90">{t(`climate.conditions.${now.key}`)}</p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2 text-sm">
              <span className="rounded-full bg-white/15 px-3 py-1">
                🌡️ {t("climate.feelsLike")} <strong>{feels}°C</strong>
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1">
                💨 {t("climate.wind")} <strong>{Math.round(weather.current.wind_speed_10m)} km/h</strong>
              </span>
            </div>
          </section>

          {/* Conseils vestimentaires */}
          <section className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-semibold">👔 {t("climate.tips")}</h2>
            <div className="mt-3 flex items-center gap-3">
              <span className="shrink-0 text-4xl whitespace-nowrap">{CLOTHING_EMOJI[category]}</span>
              <p className={`font-semibold ${TEMP_COLOR[category]}`}>
                {t(`climate.tempRange.${category}`)}
              </p>
            </div>
            <p className="mt-3 leading-relaxed text-slate-700 dark:text-slate-200">
              {t(`climate.clothing.${category}`)}
            </p>
            {feels !== temp && (
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                {t("climate.basedOnFeelsLike", { temp: feels })}
              </p>
            )}
          </section>

          {/* Prévisions */}
          <section className="lg:col-span-2">
            <h2 className="mb-3 px-1 font-display text-lg font-semibold">📅 {t("climate.forecast")}</h2>
            <ul className="grid grid-cols-5 gap-2 sm:gap-3">
              {weather.daily.time.map((day, i) => {
                const c = condition(weather.daily.weather_code[i]);
                return (
                  <li
                    key={day}
                    title={t(`climate.conditions.${c.key}`)}
                    className="flex flex-col items-center gap-1 rounded-2xl border border-slate-200/70 bg-white px-1 py-3 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900"
                  >
                    <span className="text-xs font-medium text-slate-500 capitalize dark:text-slate-400">
                      {dayName(day, i)}
                    </span>
                    <span className="text-2xl sm:text-3xl">{c.emoji}</span>
                    <span className="text-sm font-semibold">{Math.round(weather.daily.temperature_2m_max[i])}°</span>
                    <span className="text-xs text-slate-400">{Math.round(weather.daily.temperature_2m_min[i])}°</span>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      )}

      {/* Les 4 saisons (toujours visibles, même sans météo) */}
      <section>
        <h2 className="mb-3 px-1 font-display text-lg font-semibold">🗓️ {t("climate.seasons")}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {SEASONS.map((season) => {
            const isCurrent = (season.months as readonly number[]).includes(currentMonth);
            return (
              <article
                key={season.key}
                className={`rounded-2xl p-5 ${season.tint} ${isCurrent ? "ring-2 ring-current" : ""}`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{season.emoji}</span>
                  <h3 className="font-display text-lg font-semibold">{t(`climate.${season.key}`)}</h3>
                  {isCurrent && (
                    <span className="ml-auto rounded-full bg-white/70 px-2 py-0.5 text-xs font-semibold dark:bg-slate-900/50">
                      {t("climate.currentSeason")}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {t(`climate.${season.key}Desc`)}
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default ClimateScreen;
