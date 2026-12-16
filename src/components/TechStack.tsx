"use client";

import { useLanguage } from "@/contexts/LanguageContext";

const groups = [
  { en: "Languages", fi: "Kielet", tools: ["TypeScript", "JavaScript", "Python"] },
  { en: "Frameworks", fi: "Ohjelmistokehykset", tools: ["React", "Next.js", "Node.js", "Tailwind CSS"] },
  { en: "Databases", fi: "Tietokannat", tools: ["PostgreSQL", "MongoDB", "MySQL"] },
  { en: "Tools", fi: "Työkalut", tools: ["Git", "Docker", "Linux", "Blender"] },
];

const translations = {
  en: {
    label: "Stack",
    title: "Tech Stack",
    description: "Core tools I use regularly in production and personal projects.",
  },
  fi: {
    label: "Teknologiat",
    title: "Teknologiat",
    description: "Päätyökalut, joita käytän säännöllisesti tuotanto- ja omissa projekteissa.",
  },
};

export default function TechStack() {
  const { language } = useLanguage();
  const text = translations[language];
  return (
    <section className="content-section container" id="stack" aria-labelledby="stack-title" tabIndex={-1}>
      <p className="section-label">{text.label}</p>
      <div className="section-content">
        <h2 className="section-title" id="stack-title">{text.title}</h2>
        <p className="section-description">{text.description}</p>
        <div className="stack-groups">
          {groups.map((group) => (
            <div className="stack-group" key={group.en}>
              <h3>{group[language]}</h3>
              <ul>{group.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
