import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, FlaskConical } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { LABS } from "../lab/registry";

export default function LabTeaser() {
  const { t } = useTranslation();

  return (
    <SectionWrapper id="lab" className="px-4 py-16">
      <div className="rounded-3xl border border-indigo-500/30 bg-gradient-to-br from-indigo-950/60 via-gray-900/60 to-gray-950 p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
        <FlaskConical className="w-16 h-16 text-indigo-400 shrink-0" aria-hidden="true" />
        <div className="flex-1 text-center md:text-left space-y-3">
          <h2 className="text-3xl font-semibold">{t("lab.teaser.title")}</h2>
          <p className="text-gray-400">{t("lab.teaser.text")}</p>
          {LABS.length > 0 && (
            <p className="text-sm text-indigo-300">{t("lab.teaser.count", { count: LABS.length })}</p>
          )}
        </div>
        <Link
          to="/lab"
          className="flex items-center gap-2 px-6 py-2 bg-indigo-500 text-white rounded-full hover:bg-indigo-600 transition font-medium shrink-0"
        >
          {t("lab.teaser.cta")}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </SectionWrapper>
  );
}
