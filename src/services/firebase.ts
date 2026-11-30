// Équivalent web de firebaseConfig.js (mobile).
// Les valeurs viennent des variables d'environnement VITE_FIREBASE_* :
// - en local : fichier .env.local (ignoré par git, voir .env.example)
// - sur Netlify : Project configuration > Environment variables
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

if (!firebaseConfig.projectId) {
  console.error(
    "[Premiers Pas] Config Firebase manquante : ajoute les variables VITE_FIREBASE_* (.env.local ou Netlify).",
  );
}

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export default app;
