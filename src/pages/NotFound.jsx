import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function NotFound() {
  const { t } = useTranslation();
  useDocumentTitle(t("notFound.title"));

  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center gap-6 px-4 text-center">
      <p className="text-7xl font-bold text-indigo-400">404</p>
      <h1 className="text-2xl font-semibold">{t("notFound.title")}</h1>
      <p className="text-gray-400 max-w-md">{t("notFound.text")}</p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link to="/" className="px-6 py-2 bg-indigo-500 text-white rounded-full hover:bg-indigo-600 transition font-medium">
          {t("notFound.home")}
        </Link>
        <Link
          to="/lab"
          className="px-6 py-2 border border-indigo-500 text-indigo-300 rounded-full hover:bg-indigo-500 hover:text-white transition font-medium"
        >
          {t("notFound.lab")}
        </Link>
      </div>
    </section>
  );
}
