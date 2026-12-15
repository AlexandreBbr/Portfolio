import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FlaskConical } from "lucide-react";
import LabCard from "../components/LabCard";
import { CATEGORIES, LABS } from "../lab/registry";
import { CATEGORY_ICONS } from "../lab/categoryIcons";
import useDocumentTitle from "../hooks/useDocumentTitle";

const ALL = "all";

export default function LabIndex() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  useDocumentTitle(t("lab.title"));

  const usedCategories = CATEGORIES.filter((category) => LABS.some((lab) => lab.category === category));
  const requested = searchParams.get("category");
  const active = usedCategories.includes(requested) ? requested : ALL;
  const visibleLabs = active === ALL ? LABS : LABS.filter((lab) => lab.category === active);

  const selectCategory = (category) =>
    setSearchParams(category === ALL ? {} : { category }, { replace: true });

  const chipClass = (category) =>
    `flex items-center gap-2 px-4 py-1.5 rounded-full text-sm border transition-colors ${
      active === category
        ? "bg-accent-300 border-accent-300 text-gray-950"
        : "border-gray-700 text-gray-300 hover:border-accent-300 hover:text-accent-200"
    }`;

  return (
    <section className="max-w-6xl mx-auto px-4 pt-28 pb-16">
      <header className="text-center mb-10 space-y-4">
        <p className="font-mono text-sm text-accent-300">{t("lab.kicker")}</p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{t("lab.title")}</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">{t("lab.subtitle")}</p>
      </header>

      {usedCategories.length > 1 && (
        <div className="flex flex-wrap justify-center gap-2 mb-10" role="group" aria-label={t("lab.filter")}>
          {[ALL, ...usedCategories].map((category) => {
            const Icon = CATEGORY_ICONS[category];
            return (
              <button
                key={category}
                onClick={() => selectCategory(category)}
                className={chipClass(category)}
                aria-pressed={active === category}
              >
                {Icon && <Icon size={14} aria-hidden="true" />}
                {t(`lab.categories.${category}`)}
              </button>
            );
          })}
        </div>
      )}

      {visibleLabs.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleLabs.map((lab) => (
            <LabCard key={lab.slug} lab={lab} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 py-20 text-gray-400">
          <FlaskConical size={40} className="text-accent-300" aria-hidden="true" />
          <p>{t("lab.empty")}</p>
        </div>
      )}
    </section>
  );
}
