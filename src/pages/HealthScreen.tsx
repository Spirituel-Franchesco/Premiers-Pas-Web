import { useTranslation } from "react-i18next";
import ModuleStub from "../components/ModuleStub";

const HealthScreen = () => {
  const { t } = useTranslation();
  return <ModuleStub title={t("health.title")} subtitle={t("health.subtitle")} emoji="🏥" />;
};

export default HealthScreen;
