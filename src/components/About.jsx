import { useTranslation } from "react-i18next";
import { Github, Linkedin } from "lucide-react";
import SectionWrapper, { SectionTitle } from "./SectionWrapper";
import TechIcon from "./TechIcon";
import { LINKS, STACK } from "../data/profile";

export default function About() {
  const { t } = useTranslation();

  return (
    <SectionWrapper id="about" className="py-20">
      <SectionTitle index="03" kicker={t("navbar.about")}>
        {t("about.title")}
      </SectionTitle>
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
          <p>{t("about.p1")}</p>
          <p>{t("about.p2")}</p>
          <p className="text-gray-400">{t("about.contact")}</p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <Linkedin size={18} aria-hidden="true" />
              LinkedIn
            </a>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <Github size={18} aria-hidden="true" />
              GitHub
            </a>
          </div>
        </div>
        <div className="space-y-6">
          {STACK.map(({ key, items }) => (
            <div key={key}>
              <h3 className="font-mono text-sm text-gray-400 mb-3">{t(`about.stack.${key}`)}</h3>
              <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 px-3 py-1 text-sm rounded-full bg-gray-900/80 text-gray-200 border border-gray-800"
                  >
                    <TechIcon name={item} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
