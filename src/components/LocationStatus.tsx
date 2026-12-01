import { useTranslation } from "react-i18next";
import type { GeoState } from "../hooks/useGeolocation";

interface LocationStatusProps {
  state: GeoState;
  cityName: string;
  onRequest: () => void;
}

// Bouton « Utiliser ma position » + phrase qui dit où l'on cherche.
const LocationStatus = ({ state, cityName, onRequest }: LocationStatusProps) => {
  const { t } = useTranslation();

  return (
    <div className="mb-4 px-1">
      {state !== "ready" && (
        <button
          type="button"
          onClick={onRequest}
          disabled={state === "locating"}
          className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1.5 text-sm font-medium text-brand transition hover:bg-brand/20 disabled:opacity-60 dark:bg-brand-light/15 dark:text-brand-light"
        >
          📍 {state === "locating" ? t("daily.locating") : t("daily.useLocation")}
        </button>
      )}
      <p className="text-sm text-slate-500 dark:text-slate-400">
        {state === "ready"
          ? `📍 ${t("daily.nearMe")}`
          : state === "denied"
            ? t("daily.locationDenied", { city: cityName })
            : state === "error"
              ? t("daily.locationError", { city: cityName })
              : t("daily.nearCity", { city: cityName })}
      </p>
    </div>
  );
};

export default LocationStatus;
