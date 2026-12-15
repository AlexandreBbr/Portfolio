import { useTranslation } from "react-i18next";
import { labNamespace } from "../../src/lab/registry";

const SLUG = "_template";

export default function Experiment() {
  const { t } = useTranslation(labNamespace(SLUG));
  return (
    <div className="rounded-2xl border border-gray-800 bg-gray-900/60 p-8 text-center">
      <p>{t("hello")}</p>
    </div>
  );
}
