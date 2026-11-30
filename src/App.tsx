import Navigation from "./components/Navigation";
import { PreferencesProvider } from "./context/PreferencesProvider";

export default function App() {
  return (
    <PreferencesProvider>
      <Navigation />
    </PreferencesProvider>
  );
}
