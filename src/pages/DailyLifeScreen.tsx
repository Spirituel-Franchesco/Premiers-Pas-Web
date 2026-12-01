import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Header from "../components/Header";
import { PLACE_PHOTOS } from "../data/placePhotos";
import { usePreferences } from "../context/usePreferences";
import { getPlacesData, type Place } from "../services/firestore";
import type { CityCode } from "../services/storage";

// Même liste que sur mobile (requêtes Google Maps en français, adaptées au Québec).
const SERVICES = [
  { key: "grocery", emoji: "🛒", query: "épicerie supermarché" },
  { key: "pharmacy", emoji: "💊", query: "pharmacie" },
  { key: "bank", emoji: "🏦", query: "banque" },
  { key: "restaurant", emoji: "🍽️", query: "restaurant" },
  { key: "leisure", emoji: "🎭", query: "loisirs parc" },
] as const;

type Lang = "fr" | "en" | "es";
type Coords = { lat: number; lng: number };
type LocationState = "idle" | "locating" | "ready" | "denied" | "error";
type Status = "loading" | "ready" | "error";

// Lieux gardés en mémoire par ville : revenir sur la page ne refait pas l'appel.
// (La ville ne change que dans Réglages, donc la page est remontée à chaque changement.)
const cache: Partial<Record<CityCode, Place[]>> = {};

const mapsSearchUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const DailyLifeScreen = () => {
  const { t, i18n } = useTranslation();
  const lang = (["fr", "en", "es"].includes(i18n.language) ? i18n.language : "fr") as Lang;
  const { city: savedCity } = usePreferences();
  const city: CityCode = savedCity ?? "quebec";
  const cityName = t(`cities.${city}`);

  const [places, setPlaces] = useState<Place[]>(cache[city] ?? []);
  const [status, setStatus] = useState<Status>(cache[city] ? "ready" : "loading");
  const [attempt, setAttempt] = useState(0);
  const [coords, setCoords] = useState<Coords | null>(null);
  const [locationState, setLocationState] = useState<LocationState>("idle");

  useEffect(() => {
    if (cache[city]) return;
    let active = true; // évite de mettre à jour une page qu'on a quittée
    getPlacesData(city)
      .then((data) => {
        cache[city] = data;
        if (!active) return;
        setPlaces(data);
        setStatus("ready");
      })
      .catch((error) => {
        console.error("Erreur lieux :", error);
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

  // La position n'est demandée que si l'utilisateur clique (pas au chargement).
  const requestLocation = () => {
    if (!navigator.geolocation) {
      setLocationState("error");
      return;
    }
    setLocationState("locating");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocationState("ready");
      },
      // Code 1 = permission refusée (navigateur ou réglages du téléphone)
      (err) => setLocationState(err.code === err.PERMISSION_DENIED ? "denied" : "error"),
      { enableHighAccuracy: false, timeout: 20000, maximumAge: 5 * 60 * 1000 },
    );
  };

  // Avec la position : recherche centrée sur l'utilisateur (comme sur mobile).
  // Sans : recherche dans la ville choisie, pour que les boutons marchent toujours.
  const serviceUrl = (query: string) =>
    coords
      ? `https://www.google.com/maps/search/${encodeURIComponent(query)}/@${coords.lat},${coords.lng},15z`
      : mapsSearchUrl(`${query} ${cityName}`);

  const nameOf = (p: Place) => p[`name_${lang}`] || p.name_fr;
  const descriptionOf = (p: Place) => p[`description_${lang}`] || p.description_fr || "";

  return (
    <>
      <Header
        title={t("daily.title")}
        emoji="🏪"
        backTo="/home"
      />

      {/* Services à proximité */}
      <section className="mb-10">
        <div className="mb-1 flex flex-wrap items-center justify-between gap-2 px-1">
          <h2 className="font-display text-lg font-semibold">{t("daily.services")}</h2>
          {locationState !== "ready" && (
            <button
              type="button"
              onClick={requestLocation}
              disabled={locationState === "locating"}
              className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1.5 text-sm font-medium text-brand transition hover:bg-brand/20 disabled:opacity-60 dark:bg-brand-light/15 dark:text-brand-light"
            >
              📍 {locationState === "locating" ? t("daily.locating") : t("daily.useLocation")}
            </button>
          )}
        </div>
        <p className="mb-4 px-1 text-sm text-slate-500 dark:text-slate-400">
          {locationState === "ready"
            ? `📍 ${t("daily.nearMe")}`
            : locationState === "denied"
              ? t("daily.locationDenied", { city: cityName })
              : locationState === "error"
                ? t("daily.locationError", { city: cityName })
              : t("daily.nearCity", { city: cityName })}
        </p>

        <div className="grid grid-cols-5 gap-2 sm:gap-3">
          {SERVICES.map((service) => (
            <a
              key={service.key}
              href={serviceUrl(service.query)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1.5 rounded-2xl border border-slate-200/70 bg-white px-1 py-3 text-center sm:gap-2 sm:px-2 sm:py-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="text-2xl sm:text-3xl">{service.emoji}</span>
              <span className="text-[11px] leading-tight font-medium sm:text-sm">{t(`daily.${service.key}`)}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Lieux à découvrir (Firestore, selon la ville) */}
      <section>
        <h2 className="mb-4 px-1 font-display text-lg font-semibold">
          {t("daily.historical")} · {cityName}
        </h2>

        {status === "loading" && (
          <div className="py-16 text-center">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-brand dark:border-slate-700 dark:border-t-brand-light" />
          </div>
        )}

        {status === "error" && (
          <div className="rounded-2xl border border-emergency/30 bg-emergency/5 p-6 text-center">
            <p className="text-slate-700 dark:text-slate-200">{t("daily.placesError")}</p>
            <button
              type="button"
              onClick={retry}
              className="mt-4 rounded-xl bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-dark"
            >
              {t("daily.retry")}
            </button>
          </div>
        )}

        {status === "ready" && (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {places.map((place) => {
              const photo = place.image ? PLACE_PHOTOS[place.image] : undefined;
              return (
                <li
                  key={place.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                >
                  <a
                    href={mapsSearchUrl(place.maps_query)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-1 flex-col"
                  >
                    <div className="aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
                      {photo ? (
                        <img
                          src={photo.src}
                          alt={nameOf(place)}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      ) : (
                        // Pas encore de photo libre : on affiche l'emoji du lieu
                        <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-brand/15 to-brand-light/25 text-6xl">
                          {place.emoji}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="font-display text-base font-semibold text-brand dark:text-brand-light">
                        {place.emoji} {nameOf(place)}
                      </h3>
                      <p className="mt-1 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {descriptionOf(place)}
                      </p>
                      <span className="mt-3 text-sm font-medium text-brand group-hover:underline dark:text-brand-light">
                        📍 {t("daily.openMaps")} ↗
                      </span>
                    </div>
                  </a>
                  {photo && (
                    // Crédit exigé par les licences Creative Commons
                    <p className="border-t border-slate-100 px-4 py-2 text-[11px] text-slate-400 dark:border-slate-800 dark:text-slate-500">
                      📷{" "}
                      <a
                        href={photo.page}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {photo.author} · {photo.license} · Wikimedia Commons
                      </a>
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
};

export default DailyLifeScreen;
