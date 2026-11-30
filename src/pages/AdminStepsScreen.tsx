import { useTranslation } from "react-i18next";
import ModuleStub from "../components/ModuleStub";

const AdminStepsScreen = () => {
  const { t } = useTranslation();
  return <ModuleStub title={t("admin.title")} subtitle={t("admin.subtitle")} emoji="📋" />;
};

export default AdminStepsScreen;
