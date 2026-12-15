import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, FlaskConical } from "lucide-react";
import { CATEGORIES } from "../lab/registry";

export default function Hero() {
  const { t } = useTranslation();
  const scrollToProjects = () => document.getElementById("projects")?.scrollIntoView();

  return (
    <section id="hero" className="max-w-6xl mx-auto px-4 pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] items-center">
        <div className="space-y-6">
          <p className="font-mono text-sm text-accent-300">{t("hero.kicker")}</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05]">
            {t("hero.titleStart")} <span className="text-accent-300">{t("hero.titleHighlight")}</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl">{t("hero.subtitle")}</p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link to="/lab" className="btn-primary">
              <FlaskConical size={18} aria-hidden="true" />
              {t("hero.labBtn")}
            </Link>
            <button onClick={scrollToProjects} className="btn-secondary">
              {t("hero.projectsBtn")}
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-800 bg-gray-950/80 shadow-2xl shadow-accent-950/40 font-mono text-sm overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800">
            <span className="w-3 h-3 rounded-full bg-gray-700" />
            <span className="w-3 h-3 rounded-full bg-gray-700" />
            <span className="w-3 h-3 rounded-full bg-gray-700" />
            <span className="ml-2 text-xs text-gray-500">~/lab</span>
          </div>
          <div className="p-5 space-y-3">
            <p>
              <span className="text-accent-300">alex@lab</span>
              <span className="text-gray-500">:~$</span> ls
            </p>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <Link to={`/lab?category=${category}`} className="text-sky-300 hover:text-accent-200 hover:underline">
                    {category}/
                  </Link>
                </li>
              ))}
            </ul>
            <p>
              <span className="text-accent-300">alex@lab</span>
              <span className="text-gray-500">:~$</span> {t("hero.terminalCommand")}
            </p>
            <p className="text-gray-400">{t("hero.terminalOutput")}</p>
            <p>
              <span className="text-accent-300">alex@lab</span>
              <span className="text-gray-500">:~$</span>{" "}
              <span className="inline-block w-2 h-4 align-middle bg-accent-300 animate-blink motion-reduce:animate-none" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
