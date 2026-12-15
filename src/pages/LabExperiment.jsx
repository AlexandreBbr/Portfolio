import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, Github, TriangleAlert } from "lucide-react";
import PageLoader from "../components/PageLoader";
import LabErrorBoundary from "../components/LabErrorBoundary";
import NotFound from "./NotFound";
import { findLab, loadLabEntry, loadLabLocales, localized } from "../lab/registry";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function LabExperiment() {
  const { slug } = useParams();
  const lab = findLab(slug);
  if (!lab) return <NotFound />;
  return <ExperimentShell key={slug} lab={lab} />;
}

function ExperimentShell({ lab }) {
  const { t, i18n } = useTranslation();
  const lng = i18n.resolvedLanguage;
  const [localesReady, setLocalesReady] = useState(false);
  const Experiment = useMemo(() => lazy(() => loadLabEntry(lab.slug)), [lab.slug]);
  useDocumentTitle(localized(lab.title, lng));

  useEffect(() => {
    let cancelled = false;
    loadLabLocales(lab.slug, i18n).finally(() => !cancelled && setLocalesReady(true));
    return () => {
      cancelled = true;
    };
  }, [lab.slug, i18n]);

  const errorFallback = (
    <div className="flex flex-col items-center gap-3 py-20 text-gray-300" role="alert">
      <TriangleAlert size={36} className="text-amber-400" aria-hidden="true" />
      <p>{t("lab.error")}</p>
    </div>
  );

  return (
    <section className="max-w-6xl mx-auto px-4 pt-24 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <Link to="/lab" className="flex items-center gap-2 text-sm text-gray-400 hover:text-accent-200 transition">
          <ArrowLeft size={16} aria-hidden="true" />
          {t("lab.back")}
        </Link>
        {lab.source && (
          <a
            href={lab.source}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-accent-200 transition"
          >
            <Github size={16} aria-hidden="true" />
            {t("lab.source")}
          </a>
        )}
      </div>

      <header className="mb-8 space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{localized(lab.title, lng)}</h1>
        <p className="text-gray-400">{localized(lab.tagline, lng)}</p>
      </header>

      <LabErrorBoundary fallback={errorFallback}>
        <Suspense fallback={<PageLoader label={t("lab.loading")} />}>
          {localesReady ? <Experiment /> : <PageLoader label={t("lab.loading")} />}
        </Suspense>
      </LabErrorBoundary>

      {lab.showcase && (
        <aside className="mt-10 rounded-2xl border border-gray-800 bg-gray-900/60 p-6">
          <h2 className="text-sm uppercase tracking-wider text-accent-200 mb-2">{t("lab.showcase")}</h2>
          <p className="text-gray-300">{localized(lab.showcase, lng)}</p>
        </aside>
      )}
    </section>
  );
}
