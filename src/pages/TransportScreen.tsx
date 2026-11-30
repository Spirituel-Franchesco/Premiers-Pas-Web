import { useTranslation } from "react-i18next";
import ModuleStub from "../components/ModuleStub";

const TransportScreen = () => {
  const { t } = useTranslation();
  return <ModuleStub title={t("transport.title")} subtitle={t("transport.subtitle")} emoji="🚌" />;
};

export default TransportScreen;
