import { useTranslation } from "react-i18next";
import Header from "./Header";

interface ModuleStubProps {
  title: string;
  subtitle?: string;
  emoji: string;
}

// Page temporaire pour les modules pas encore portés sur le web.
const ModuleStub = ({ title, subtitle, emoji }: ModuleStubProps) => {
  const { t } = useTranslation();

  return (
    <>
      <Header title={title} subtitle={subtitle} emoji={emoji} backTo="/home" />
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
        <p className="text-4xl">🚧</p>
        <h2 className="mt-3 font-display text-lg font-semibold">
          {t("common.comingSoon")}
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
          {t("common.comingSoonText")}
        </p>
      </div>
    </>
  );
};

export default ModuleStub;
