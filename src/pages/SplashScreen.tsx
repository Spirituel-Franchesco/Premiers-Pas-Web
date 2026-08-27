import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import img from "../assets/logo.png";

interface SplashScreenProps {
  message?: string;
  redirectTo: string;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  message = "Bienvenu au Québec",
  redirectTo,
}) => {
  const navigate = useNavigate();
  const [fadeStyle, setFadeStyle] = useState("opacity-100");

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeStyle("opacity-0 pointer-events-none");

      const redirectTimer = setTimeout(() => {
        navigate(redirectTo, { replace: true });
      }, 1500);

      return () => clearTimeout(redirectTimer);
    }, 1500);

    return () => clearTimeout(timer);
  }, [navigate, redirectTo]);

  return (
    <div
      className="min-h-screen min-w-full bg-blue-300 flex flex-col items-center justify-center transition-opacity duration-1000"
      style={{ opacity: fadeStyle === "opacity-100" ? 1 : 0 }}
    >
      <img src={img} alt="Logo" className="w-xl h-xl mb-4" />
      <h1 className="text-2xl font-bold tracking-wide animate-pulse">
        {message}
      </h1>
    </div>
  );
};

export default SplashScreen;
