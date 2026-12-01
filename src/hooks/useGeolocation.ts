import { useCallback, useState } from "react";

export type Coords = { lat: number; lng: number };
export type GeoState = "idle" | "locating" | "ready" | "denied" | "error";

// Position de l'utilisateur, demandée seulement au clic (jamais au chargement).
// Partagé par Vie quotidienne et Transport.
export function useGeolocation() {
  const [coords, setCoords] = useState<Coords | null>(null);
  const [state, setState] = useState<GeoState>("idle");

  const request = useCallback(() => {
    if (!navigator.geolocation) {
      setState("error");
      return;
    }
    setState("locating");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setState("ready");
      },
      // Code 1 = permission refusée (navigateur ou réglages du téléphone)
      (err) => setState(err.code === err.PERMISSION_DENIED ? "denied" : "error"),
      { enableHighAccuracy: false, timeout: 20000, maximumAge: 5 * 60 * 1000 },
    );
  }, []);

  return { coords, state, request };
}

export const mapsSearchUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

// Avec la position : recherche centrée sur l'utilisateur.
// Sans : recherche dans la ville choisie, pour que les liens marchent toujours.
export const nearbySearchUrl = (query: string, coords: Coords | null, cityName: string) =>
  coords
    ? `https://www.google.com/maps/search/${encodeURIComponent(query)}/@${coords.lat},${coords.lng},15z`
    : mapsSearchUrl(`${query} ${cityName}`);
