import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import Header from "../components/Header";
import { useFavorites } from "../hooks/useFavorites";
import { getVocabularyData, type Expression } from "../services/firestore";

const CATEGORIES = [
  { key: "all", emoji: "🔍" },
  { key: "expressions", emoji: "💬" },
  { key: "transport", emoji: "🚗" },
  { key: "nourriture", emoji: "🍽️" },
  { key: "quotidien", emoji: "🏠" },
  { key: "emotions", emoji: "😄" },
] as const;

type CategoryKey = (typeof CATEGORIES)[number]["key"];
type Lang = "fr" | "en" | "es";

// « tantôt », « tantot » et « TANTOT » trouvent la même expression.
const normalize = (text: string) =>
  text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

// Les données sont gardées en mémoire : revenir sur la page ne refait pas l'appel Firestore.
let cache: Expression[] | null = null;

type Status = "loading" | "ready" | "error";

const VocabularyScreen = () => {
  const { t, i18n } = useTranslation();
  const lang = (["fr", "en", "es"].includes(i18n.language) ? i18n.language : "fr") as Lang;

  const [expressions, setExpressions] = useState<Expression[]>(cache ?? []);
  const [status, setStatus] = useState<Status>(cache ? "ready" : "loading");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<CategoryKey>("all");
  const [showFavorites, setShowFavorites] = useState(false);
  const { favorites, toggleFavorite } = useFavorites();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (cache) return;
    let active = true; // évite de mettre à jour une page qu'on a quittée
    getVocabularyData()
      .then((data) => {
        data.sort((a, b) => a.expression.localeCompare(b.expression, "fr"));
        cache = data;
        if (!active) return;
        setExpressions(data);
        setStatus("ready");
      })
      .catch((error) => {
        console.error("Erreur vocabulaire :", error);
        if (active) setStatus("error");
      });
    return () => {
      active = false;
    };
  }, [attempt]);

  const retry = () => {
    setStatus("loading");
    setAttempt((n) => n + 1);
  };

  const definitionOf = (e: Expression) => e[`definition_${lang}`] || e.definition_fr || "";
  const exampleOf = (e: Expression) => e[`example_${lang}`] || e.example_fr || "";

  const filtered = useMemo(() => {
    const query = normalize(search);
    return expressions.filter((e) => {
      if (showFavorites && !favorites.includes(e.id)) return false;
      if (category !== "all" && e.category !== category) return false;
      if (!query) return true;
      // Recherche dans l'expression ET dans la définition (langue choisie)
      const definition = e[`definition_${lang}`] || e.definition_fr || "";
      return normalize(e.expression).includes(query) || normalize(definition).includes(query);
    });
  }, [expressions, search, category, showFavorites, favorites, lang]);

  const playAudio = (file: string) => {
    audioRef.current?.pause();
    const audio = new Audio(`/audio/${file}`);
    audioRef.current = audio;
    audio.play().catch((err) => console.error("Audio :", err));
  };

  const chipClass = (active: boolean) =>
    `flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors ${
      active
        ? "border-brand bg-brand text-white dark:border-brand-light dark:bg-brand-light dark:text-slate-950"
        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600"
    }`;

  return (
    <>
      <Header
        title={t("vocabulary.title")}
        subtitle={t("home.modules.vocabularySub")}
        emoji="💬"
        backTo="/home"
      />

      {/* Recherche */}
      <div className="relative mb-4">
        <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-slate-400">
          🔎
        </span>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t("vocabulary.search")}
          className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pr-4 pl-12 text-base outline-none placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/20 dark:border-slate-700 dark:bg-slate-900 dark:focus:border-brand-light dark:focus:ring-brand-light/20"
        />
      </div>

      {/* Favoris + catégories (défilement horizontal sur mobile) */}
      <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">
        <button
          type="button"
          aria-pressed={showFavorites}
          onClick={() => setShowFavorites((v) => !v)}
          className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors ${
            showFavorites
              ? "border-alert bg-alert/15 text-amber-700 dark:text-alert"
              : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          }`}
        >
          {showFavorites ? "⭐" : "☆"} {t("vocabulary.favorites")}
          {favorites.length > 0 && (
            <span className="rounded-full bg-slate-100 px-1.5 text-xs dark:bg-slate-800">
              {favorites.length}
            </span>
          )}
        </button>
        <span className="mx-1 w-px shrink-0 bg-slate-200 dark:bg-slate-700" aria-hidden />
        {CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            type="button"
            aria-pressed={category === cat.key}
            onClick={() => setCategory(cat.key)}
            className={chipClass(category === cat.key)}
          >
            <span>{cat.emoji}</span>
            {t(`vocabulary.categories.${cat.key}`)}
          </button>
        ))}
      </div>

      {status === "loading" && (
        <div className="py-16 text-center text-slate-500 dark:text-slate-400">
          <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-brand dark:border-slate-700 dark:border-t-brand-light" />
          {t("vocabulary.loading")}
        </div>
      )}

      {status === "error" && (
        <div className="rounded-2xl border border-emergency/30 bg-emergency/5 p-6 text-center">
          <p className="text-slate-700 dark:text-slate-200">{t("vocabulary.error")}</p>
          <button
            type="button"
            onClick={retry}
            className="mt-4 rounded-xl bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-dark"
          >
            {t("vocabulary.retry")}
          </button>
        </div>
      )}

      {status === "ready" && (
        <>
          <p className="mb-3 px-1 text-sm text-slate-500 dark:text-slate-400">
            {t("vocabulary.count", { count: filtered.length })}
          </p>

          {filtered.length === 0 ? (
            <p className="py-12 text-center text-slate-500 dark:text-slate-400">
              {showFavorites && favorites.length === 0
                ? t("vocabulary.emptyFavorites")
                : t("vocabulary.empty")}
            </p>
          ) : (
            <ul className="grid gap-3 lg:grid-cols-2">
              {filtered.map((item) => {
                const isFav = favorites.includes(item.id);
                const cat = CATEGORIES.find((c) => c.key === item.category);
                const example = exampleOf(item);
                return (
                  <li
                    key={item.id}
                    className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-start gap-2">
                      <div className="flex-1">
                        <h2 className="font-display text-xl font-bold text-brand dark:text-brand-light">
                          {item.expression}
                        </h2>
                        {cat && (
                          <span className="mt-1 inline-block text-xs text-slate-400">
                            {cat.emoji} {t(`vocabulary.categories.${cat.key}`)}
                          </span>
                        )}
                      </div>
                      {item.audio && (
                        <button
                          type="button"
                          onClick={() => playAudio(item.audio!)}
                          aria-label={t("vocabulary.listen")}
                          title={t("vocabulary.listen")}
                          className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/10 text-lg transition hover:bg-brand/20 dark:bg-brand-light/15 dark:hover:bg-brand-light/25"
                        >
                          🔊
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleFavorite(item.id)}
                        aria-pressed={isFav}
                        aria-label={isFav ? t("vocabulary.removeFavorite") : t("vocabulary.addFavorite")}
                        title={isFav ? t("vocabulary.removeFavorite") : t("vocabulary.addFavorite")}
                        className="flex h-10 w-10 items-center justify-center rounded-full text-xl transition hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        {isFav ? "⭐" : "☆"}
                      </button>
                    </div>
                    <p className="mt-3 text-slate-700 dark:text-slate-200">{definitionOf(item)}</p>
                    {example && (
                      <p className="mt-2 border-l-2 border-slate-200 pl-3 text-sm text-slate-500 italic dark:border-slate-700 dark:text-slate-400">
                        « {example} »
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}
    </>
  );
};

export default VocabularyScreen;
