import { useTranslation } from "react-i18next";

export default function PageLoader({ label }) {
  const { t } = useTranslation();
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-gray-400" role="status">
      <span className="w-8 h-8 rounded-full border-2 border-indigo-400 border-t-transparent animate-spin motion-reduce:animate-none" />
      <span className="text-sm">{label || t("common.loading")}</span>
    </div>
  );
}
