import { useCallback, useState } from "react";

// Même clé que sur mobile (AsyncStorage "vocabulary_favorites").
const readFavorites = (key: string): string[] => {
  try {
    const raw = localStorage.getItem(key);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
};

export function useFavorites(key = "vocabulary_favorites") {
  const [favorites, setFavorites] = useState<string[]>(() => readFavorites(key));

  const toggleFavorite = useCallback(
    (id: string) => {
      setFavorites((current) => {
        const updated = current.includes(id)
          ? current.filter((f) => f !== id)
          : [...current, id];
        try {
          localStorage.setItem(key, JSON.stringify(updated));
        } catch {
          /* stockage indisponible */
        }
        return updated;
      });
    },
    [key],
  );

  return { favorites, toggleFavorite };
}
