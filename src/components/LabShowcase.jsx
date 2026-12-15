import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import SectionWrapper, { SectionTitle } from "./SectionWrapper";
import LabCard from "./LabCard";
import { CATEGORIES, LABS } from "../lab/registry";
import { CATEGORY_ICONS } from "../lab/categoryIcons";

const LATEST_COUNT = 3;

export default function LabShowcase() {
  const { t } = useTranslation();
  const countFor = (category) => LABS.filter((lab) => lab.category === category).length;

  return (
    <SectionWrapper id="lab" className="py-20">
      <SectionTitle index="01" kicker={t("navbar.lab")} subtitle={t("home.lab.subtitle")}>
        {t("home.lab.title")}
      </SectionTitle>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((category) => {
          const Icon = CATEGORY_ICONS[category];
          const count = countFor(category);
          return (
            <Link
              key={category}
              to={count ? `/lab?category=${category}` : "/lab"}
              className="group flex gap-4 p-5 rounded-2xl border border-gray-800 bg-gray-900/50 hover:border-accent-300/60 hover:bg-gray-900 transition-colors"
            >
              <Icon className="w-8 h-8 shrink-0 text-accent-300" aria-hidden="true" />
              <div className="space-y-1">
                <h3 className="font-semibold group-hover:text-accent-200 transition-colors">
                  {t(`lab.categories.${category}`)}
                </h3>
                <p className="text-sm text-gray-400">{t(`home.lab.categories.${category}`)}</p>
                <p className="font-mono text-xs text-gray-500 pt-1">
                  {count ? t("home.lab.count", { count }) : t("home.lab.soon")}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      {LABS.length > 0 && (
        <div className="mt-14">
          <h3 className="text-xl font-semibold mb-6">{t("home.lab.latest")}</h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LABS.slice(0, LATEST_COUNT).map((lab) => (
              <LabCard key={lab.slug} lab={lab} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-10">
        <Link to="/lab" className="btn-primary">
          {t("home.lab.cta")}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </SectionWrapper>
  );
}
