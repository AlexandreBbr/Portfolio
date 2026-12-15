import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CATEGORY_ICONS } from "../lab/categoryIcons";
import { localized } from "../lab/registry";

export default function LabCard({ lab }) {
  const { t, i18n } = useTranslation();
  const lng = i18n.resolvedLanguage;
  const Icon = CATEGORY_ICONS[lab.category] || CATEGORY_ICONS.misc;

  return (
    <Link
      to={`/lab/${lab.slug}`}
      className="group flex flex-col rounded-2xl overflow-hidden bg-gray-900/70 border border-gray-800 hover:border-accent-400/60 transition-colors"
    >
      <div className="relative aspect-video bg-gradient-to-br from-accent-950 via-gray-900 to-gray-950 overflow-hidden">
        {lab.thumbnail ? (
          <img
            src={lab.thumbnail}
            alt=""
            loading="lazy"
            decoding="async"
            width="640"
            height="360"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 motion-reduce:transition-none"
          />
        ) : (
          <Icon className="absolute inset-0 m-auto w-12 h-12 text-accent-300/60" aria-hidden="true" />
        )}
        {lab.status === "draft" && (
          <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-amber-500 text-gray-950 text-xs font-semibold">
            draft
          </span>
        )}
      </div>
      <div className="flex flex-col gap-3 p-5 flex-1">
        <span className="flex items-center gap-2 text-xs uppercase tracking-wider text-accent-200">
          <Icon size={14} aria-hidden="true" />
          {t(`lab.categories.${lab.category}`)}
        </span>
        <h3 className="text-lg font-semibold group-hover:text-accent-200 transition-colors">
          {localized(lab.title, lng)}
        </h3>
        <p className="text-sm text-gray-400 flex-1">{localized(lab.tagline, lng)}</p>
        {lab.techs?.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label={t("lab.techs")}>
            {lab.techs.map((tech) => (
              <li key={tech} className="px-2 py-0.5 rounded-md bg-gray-800 text-xs text-gray-300">
                {tech}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  );
}
