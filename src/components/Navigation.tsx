import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SplashScreen from "../pages/SplashScreen";
import OnboardingScreen from "../pages/OnboardingScreen";
import HomeScreen from "../pages/HomeScreen";
import ClimateScreen from "../pages/ClimateScreen";
import DailyLifeScreen from "../pages/DailyLifeScreen";
import TransportScreen from "../pages/TransportScreen";
import HealthScreen from "../pages/HealthScreen";
import GuidesScreen from "../pages/GuidesScreen";
import SettingsScreen from "../pages/SettingsScreen";
import VocabularyScreen from "../pages/VocabularyScreen";
import AdminStepsScreen from "../pages/AdminStepsScreen";

export const Navigation: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <SplashScreen redirectTo="/onboarding" message="Premiers Pas" />
          }
        />
        <Route path="/onboarding" element={<OnboardingScreen />} />
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/climate" element={<ClimateScreen />} />
        <Route path="/onboarding" element={<OnboardingScreen />} />
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/climate" element={<ClimateScreen />} />
        <Route path="/daily-life" element={<DailyLifeScreen />} />
        <Route path="/transport" element={<TransportScreen />} />
        <Route path="/vocabulary" element={<VocabularyScreen />} />
        <Route path="/settings" element={<SettingsScreen />} />
        <Route path="/guides" element={<GuidesScreen />} />
        <Route path="/health" element={<HealthScreen />} />
        <Route path="/admin-steps" element={<AdminStepsScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Navigation;
