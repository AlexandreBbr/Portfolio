import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const current = i18n.resolvedLanguage || "en";
  const next = current === "fr" ? "en" : "fr";

  return (
    <button
      onClick={() => i18n.changeLanguage(next)}
      className="px-3 py-1 font-mono text-xs border border-gray-700 rounded-full text-gray-400 hover:border-accent-300 hover:text-accent-200 transition-colors"
      aria-label={t("a11y.switchLang")}
      lang={next}
    >
      {next.toUpperCase()}
    </button>
  );
}
