import React, { lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./AppLayout";
import SplashScreen from "../pages/SplashScreen";
import OnboardingScreen from "../pages/OnboardingScreen";
import HomeScreen from "../pages/HomeScreen";
import ClimateScreen from "../pages/ClimateScreen";
const DailyLifeScreen = lazy(() => import("../pages/DailyLifeScreen"));
const TransportScreen = lazy(() => import("../pages/TransportScreen"));
const HealthScreen = lazy(() => import("../pages/HealthScreen"));
import GuidesScreen from "../pages/GuidesScreen";
import SettingsScreen from "../pages/SettingsScreen";
// Chargé à la demande : Firebase n'est téléchargé que si on ouvre Vocabulaire
const VocabularyScreen = lazy(() => import("../pages/VocabularyScreen"));
import AdminStepsScreen from "../pages/AdminStepsScreen";

export const Navigation: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Plein écran, sans barre de navigation */}
        <Route path="/" element={<SplashScreen />} />
        <Route path="/onboarding" element={<OnboardingScreen />} />

        {/* Pages avec la barre de navigation (redirige vers l'onboarding s'il n'est pas fait) */}
        <Route element={<AppLayout />}>
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/admin-steps" element={<AdminStepsScreen />} />
          <Route path="/transport" element={<TransportScreen />} />
          <Route path="/health" element={<HealthScreen />} />
          <Route path="/vocabulary" element={<VocabularyScreen />} />
          <Route path="/climate" element={<ClimateScreen />} />
          <Route path="/daily-life" element={<DailyLifeScreen />} />
          <Route path="/guides" element={<GuidesScreen />} />
          <Route path="/settings" element={<SettingsScreen />} />
        </Route>

        {/* URL inconnue : retour à l'accueil (ou à l'onboarding si pas fait) */}
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Navigation;
