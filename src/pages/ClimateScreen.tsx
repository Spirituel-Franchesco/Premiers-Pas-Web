import { useTranslation } from "react-i18next";
import ModuleStub from "../components/ModuleStub";

const ClimateScreen = () => {
  const { t } = useTranslation();
  return <ModuleStub title={t("climate.title")} subtitle={t("climate.subtitle")} emoji="❄️" />;
};

export default ClimateScreen;
