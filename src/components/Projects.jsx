import { useTranslation } from "react-i18next";
import SectionWrapper, { SectionTitle } from "./SectionWrapper";
import ProjectCard from "./ProjectCard";
import { PROJECTS } from "../data/profile";

const GROUPS = ["pro", "perso"];

export default function Projects() {
  const { t } = useTranslation();

  return (
    <SectionWrapper id="projects" className="py-20">
      <SectionTitle index="02" kicker={t("navbar.projects")} subtitle={t("projects.subtitle")}>
        {t("projects.title")}
      </SectionTitle>
      <div className="space-y-14">
        {GROUPS.map((group) => (
          <div key={group}>
            <h3 className="font-mono text-sm text-gray-400 mb-6 pb-2 border-b border-gray-800">
              {t(`projects.groups.${group}`)}
            </h3>
            <div className="grid gap-8 md:grid-cols-2">
              {PROJECTS.filter((project) => project.group === group).map((project, i) => (
                <ProjectCard key={project.id} proj={project} delay={(i % 2) * 0.1} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
