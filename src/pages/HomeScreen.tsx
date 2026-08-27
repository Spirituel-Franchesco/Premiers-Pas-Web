import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

const HomeScreen = () => {
  const navigate = useNavigate();

  return (
    // 1. LE CONTENEUR PARENT (Fixe la hauteur de l'écran et applique la couleur jaune)
    <div className="flex flex-col h-screen overflow-hidden bg-[#FFF9C4]">
      {/* 2. LA ZONE DE CONTENU PRINCIPALE (Prend tout l'espace et gère le scroll du jaune) */}
      {/* h-screen : Force l'application à mesurer exactement la hauteur de l'écran de l'utilisateur (pas un pixel de plus, pas un pixel de moins).
        overflow-hidden : Interdit à la page globale de scroller. L'écran devient une boîte fixe. */}
      <main className="flex-1 overflow-y-auto flex flex-col items-center justify-center p-8">
        {/* Le titre doit être en dehors du conteneur des boutons pour rester bien centré en haut */}
        {/* Toujours sur ce parent, nous avons activé Flexbox en mode colonne. 
        Imaginez que l'écran est divisé en deux blocs superposés :Le bloc <main> (la partie jaune) en haut.
        Le bloc <footer> (la partie grise) en bas. */}
        <h1 className="text-2xl font-bold text-yellow-500 my-5">Home Screen</h1>

        {/* 3. LE CONTENEUR DES BOUTONS */}
        <div className="flex flex-wrap justify-between gap-4 items-center w-full max-w-xs md:max-w-md">
          <button
            className="bg-blue-600 text-white py-2 px-4 rounded shadow hover:bg-blue-700 transition-colors duration-300 w-[45%]"
            onClick={() => navigate("/admin-steps")}
          >
            admin-steps
          </button>
          <button
            className="bg-blue-600 text-white py-2 px-4 rounded shadow hover:bg-blue-700 transition-colors duration-300 w-[45%]"
            onClick={() => navigate("/transport")}
          >
            transport
          </button>
          <button
            className="bg-blue-600 text-white py-2 px-4 rounded shadow hover:bg-blue-700 transition-colors duration-300 w-[45%]"
            onClick={() => navigate("/health")}
          >
            health
          </button>
          <button
            className="bg-blue-600 text-white py-2 px-4 rounded shadow hover:bg-blue-700 transition-colors duration-300 w-[45%]"
            onClick={() => navigate("/vocabulary")}
          >
            vocabulary
          </button>
          <button
            className="bg-blue-600 text-white py-2 px-4 rounded shadow hover:bg-blue-700 transition-colors duration-300 w-[45%]"
            onClick={() => navigate("/climate")}
          >
            climate
          </button>
          <button
            className="bg-blue-600 text-white py-2 px-4 rounded shadow hover:bg-blue-700 transition-colors duration-300 w-[45%]"
            onClick={() => navigate("/daily-life")}
          >
            daily-life
          </button>
        </div>
      </main>

      {/* 4. LE FOOTER (Placé directement à la racine du parent pour rester collé en bas) */}
      <Footer />
    </div>
  );
};

export default HomeScreen;
