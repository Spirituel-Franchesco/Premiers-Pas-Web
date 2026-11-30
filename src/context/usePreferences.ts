import { useContext } from "react";
import { PreferencesContext } from "./preferencesContext";

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences doit être utilisé dans <PreferencesProvider>");
  }
  return ctx;
}
