import { useTranslation } from "react-i18next";

// La navigation (Accueil / Guides / Réglages) vit maintenant dans AppLayout ;
// le footer garde seulement la mention de droits.
const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="px-2 text-center text-xs text-slate-400 md:text-left dark:text-slate-500">
      © 2026 Premiers Pas. {t("common.rights")}
    </footer>
  );
};

export default Footer;
