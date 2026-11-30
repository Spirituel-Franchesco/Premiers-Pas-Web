import { useTranslation } from "react-i18next";
import ModuleStub from "../components/ModuleStub";

const DailyLifeScreen = () => {
  const { t } = useTranslation();
  return <ModuleStub title={t("daily.title")} subtitle={t("home.modules.dailySub")} emoji="🏪" />;
};

export default DailyLifeScreen;
