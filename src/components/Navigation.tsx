import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SplashScreen from "../pages/SplashScreen";
import OnboardingScreen from "../pages/OnboardingScreen";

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
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Navigation;
