// Équivalent web de firebaseService.js (mobile). Les autres fonctions
// (transport, santé, lieux...) seront ajoutées avec leurs modules.
import { collection, getDocsFromServer } from "firebase/firestore";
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

// getDocsFromServer (et non getDocs) : si Firestore est injoignable ou refuse
// l'accès, getDocs renvoie un cache local VIDE sans erreur. Ici on veut l'erreur
// pour afficher « Réessayer » au lieu de « Aucune expression trouvée ».
export const getVocabularyData = async (): Promise<Expression[]> => {
  const snapshot = await getDocsFromServer(
    collection(db, "vocabulary", "expressions", "items"),
  );
  return snapshot.docs.map((doc) => ({ id: doc.id, ...cleanFields(doc.data()) }) as Expression);
};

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
