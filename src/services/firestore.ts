// Équivalent web de firebaseService.js (mobile). Les autres fonctions
// (transport, santé...) seront ajoutées avec leurs modules.
import { collection, doc, getDocFromServer, getDocsFromServer } from "firebase/firestore";
import type { CityCode } from "./storage";
import { db } from "./firebase";

export interface Expression {
  id: string;
  expression: string;
  category: string;
  audio?: string;
  definition_fr?: string;
  definition_en?: string;
  definition_es?: string;
  example_fr?: string;
  example_en?: string;
  example_es?: string;
}

export interface Place {
  id: string;
  name_fr: string;
  name_en?: string;
  name_es?: string;
  description_fr?: string;
  description_en?: string;
  description_es?: string;
  emoji?: string;
  image?: string;
  maps_query: string;
  category?: string;
}

// Protège contre les petites erreurs de saisie dans la console Firebase :
// espaces ou retours à la ligne en trop dans les noms de champs ("category  ")
// ou dans les valeurs ("Boutte\n").
const cleanFields = (data: Record<string, unknown>) =>
  Object.fromEntries(
    Object.entries(data).map(([key, value]) => [
      key.trim(),
      typeof value === "string" ? value.trim() : value,
    ]),
  );

// getDocsFromServer (et non getDocs) : si Firestore est injoignable ou refuse
// l'accès, getDocs renvoie un cache local VIDE sans erreur. Ici on veut l'erreur
// pour afficher « Réessayer » au lieu d'une liste vide.
const fetchCollection = async <T,>(path: string, ...segments: string[]): Promise<T[]> => {
  const snapshot = await getDocsFromServer(collection(db, path, ...segments));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...cleanFields(doc.data()) }) as T);
};

export const getVocabularyData = () =>
  fetchCollection<Expression>("vocabulary", "expressions", "items");

export const getPlacesData = (city: CityCode) =>
  fetchCollection<Place>("cities", city, "places");

// cities/{ville}/transport/info : tarifs, contacts et conseils (tip_{langue}_{1..3})
export type TransportInfo = Record<string, string | undefined> & {
  network: string;
  website: string;
  phone: string;
  fare_adult: string;
  fare_reduced: string;
  fare_monthly: string;
  fare_monthly_reduced?: string;
};

// cities/{ville}/health/info : RAMQ (délai, téléphone, site, conseils ramq_tip{1..3}_{langue})
export type HealthInfo = Record<string, string | undefined> & {
  ramq_phone: string;
  ramq_website: string;
};

export const getHealthData = async (city: CityCode): Promise<HealthInfo> => {
  const snapshot = await getDocFromServer(doc(db, "cities", city, "health", "info"));
  if (!snapshot.exists()) throw new Error(`Aucune donnée santé pour ${city}`);
  return cleanFields(snapshot.data()) as HealthInfo;
};

export const getTransportData = async (city: CityCode): Promise<TransportInfo> => {
  const snapshot = await getDocFromServer(doc(db, "cities", city, "transport", "info"));
  if (!snapshot.exists()) throw new Error(`Aucune donnée transport pour ${city}`);
  return cleanFields(snapshot.data()) as TransportInfo;
};
