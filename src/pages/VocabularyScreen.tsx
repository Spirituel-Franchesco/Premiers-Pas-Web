import { useTranslation } from "react-i18next";
import ModuleStub from "../components/ModuleStub";

const VocabularyScreen = () => {
  const { t } = useTranslation();
  return <ModuleStub title={t("vocabulary.title")} subtitle={t("home.modules.vocabularySub")} emoji="💬" />;
};

export default VocabularyScreen;
