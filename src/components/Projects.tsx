"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import ProjectCard, { ProjectProps } from "./ProjectCard";

const textContent = {
  label: { en: "Selected projects", fi: "Valitut projektit" },
  title: {
    en: "Work that solves real problems.",
    fi: "Töitä jotka ratkaisevat oikeita ongelmia.",
  },
};

export default function Projects({ projects }: { projects: ProjectProps[] }) {
  const { language } = useLanguage();
  return (
    <section className="content-section container" id="projects" aria-labelledby="projects-title" tabIndex={-1}>
      <p className="section-label">{textContent.label[language]}</p>
      <div className="section-content">
        <h2 className="section-title" id="projects-title">{textContent.title[language]}</h2>
        <div className="project-list">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
