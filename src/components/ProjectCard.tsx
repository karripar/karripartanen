"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import Image from "next/image";

export type ProjectProps = {
  title: string;
  solo: boolean;
  description: string;
  technologies: string[];
  url: string;
  imageUrl?: string;
  highlights?: string[];
};

export default function ProjectCard({ project }: { project: ProjectProps }) {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const isLogo = project.imageUrl?.includes("logo");

  return (
    <article className="project">
      <div className="project-copy">
        <p className="project-meta">
          {project.solo ? (isEnglish ? "Solo project" : "Oma projekti") : (isEnglish ? "Team project" : "Tiimiprojekti")}
        </p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="tech-list" aria-label={isEnglish ? "Technologies" : "Teknologiat"}>
          {project.technologies.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
        <div className="project-links">
          {project.url ? (
            <a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">
              {isEnglish ? "View project" : "Avaa projekti"}
            </a>
          ) : (
            <span className="project-unavailable">{isEnglish ? "Closed source" : "Suljettu lähdekoodi"}</span>
          )}
        </div>
        {!!project.highlights?.length && (
          <details className="project-details">
            <summary>{isEnglish ? "Key contributions" : "Vastuualueet"}</summary>
            <ul>{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
          </details>
        )}
      </div>
      {project.imageUrl && (
        <div className={`project-visual${isLogo ? " project-visual--logo" : ""}`}>
          <Image
            src={`/${project.imageUrl.replace(/^\//, "")}`}
            alt={project.title}
            width={480}
            height={360}
            sizes="(max-width: 540px) 100vw, 240px"
          />
        </div>
      )}
    </article>
  );
}
