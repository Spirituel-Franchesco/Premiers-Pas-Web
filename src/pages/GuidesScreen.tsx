import { useTranslation } from "react-i18next";
import ModuleStub from "../components/ModuleStub";

const GuidesScreen = () => {
  const { t } = useTranslation();
  return <ModuleStub title={t("guides.title")} subtitle={t("guides.subtitle")} emoji="📚" />;
};

export default GuidesScreen;
