import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import img from "../assets/logo-mark.png";
import { usePreferences } from "../context/usePreferences";

interface SplashScreenProps {
  message?: string;
  /** Si absent : /home quand l'onboarding est fait, sinon /onboarding (comme sur mobile) */
  redirectTo?: string;
}

const VISIBLE_MS = 1400;
const FADE_MS = 600;

export const SplashScreen: React.FC<SplashScreenProps> = ({ message, redirectTo }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { onboardingDone } = usePreferences();
  const [visible, setVisible] = useState(true);

  const target = redirectTo ?? (onboardingDone ? "/home" : "/onboarding");

  useEffect(() => {
    const fadeTimer = setTimeout(() => setVisible(false), VISIBLE_MS);
    const redirectTimer = setTimeout(
      () => navigate(target, { replace: true }),
      VISIBLE_MS + FADE_MS,
    );
    // On nettoie les deux timers (le 2e n'était pas nettoyé avant)
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(redirectTimer);
    };
  }, [navigate, target]);

  return (
    <div
      className="flex min-h-dvh flex-col items-center justify-center bg-linear-to-br from-brand to-brand-light px-6 text-white transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <img src={img} alt="Premiers Pas" className="mb-6 w-36 drop-shadow-lg md:w-44" />
      <h1 className="animate-pulse text-center font-display text-2xl font-bold tracking-wide md:text-3xl">
        {message ?? t("splash.tagline")}
      </h1>
    </div>
  );
};

export default SplashScreen;
