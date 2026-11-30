import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

interface HeaderProps {
  title: string;
  subtitle?: string;
  emoji?: string;
  /** Affiche un lien « ← Retour » vers cette route */
  backTo?: string;
}

// En-tête commun des pages de modules (titre + sous-titre + retour).
const Header = ({ title, subtitle, emoji, backTo }: HeaderProps) => {
  const { t } = useTranslation();

  return (
    <header className="mb-8">
      {backTo && (
        <Link
          to={backTo}
          className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline dark:text-brand-light"
        >
          ← {t("common.back")}
        </Link>
      )}
      <div className="flex items-center gap-4">
        {emoji && <span className="text-4xl">{emoji}</span>}
        <div>
          <h1 className="font-display text-2xl font-bold md:text-3xl">{title}</h1>
          {subtitle && (
            <p className="mt-1 text-slate-500 dark:text-slate-400">{subtitle}</p>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
