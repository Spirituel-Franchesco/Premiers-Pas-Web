import { useNavigate } from "react-router-dom";

const Footer = () => {
  // CORRECTION : Déclaré à l'intérieur du composant
  const navigate = useNavigate();

  return (
    // CORRECTION : Ajout du fond gris foncé pour bloquer la couleur
    <footer className="bg-[#262930] text-white py-4 w-full flex flex-col items-center">
      <nav className="flex justify-around w-full max-w-xl px-4">
        <button
          className="hover:text-yellow-400 transition-colors"
          onClick={() => navigate("/")}
        >
          Home
        </button>
        <button
          className="hover:text-yellow-400 transition-colors"
          onClick={() => navigate("/guides")}
        >
          Guides
        </button>
        <button
          className="hover:text-yellow-400 transition-colors"
          onClick={() => navigate("/settings")}
        >
          Settings
        </button>
      </nav>
      <p className="text-xs text-gray-400 mt-2">
        2026 Premiers Pas. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
