"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Projects from "@/components/Projects";
import rawProjects from "../../data/projects.json";
import TechStack from "@/components/TechStack";
import Navigation from "@/components/Navigation";
import AboutMe from "@/components/AboutMe";
import Hero from "@/components/Hero";
import { ProjectProps } from "@/components/ProjectCard";
import { useLanguage } from "@/contexts/LanguageContext";

const email = "karri.t.partanen@gmail.com";
type MultiLangText = { en?: string; fi?: string };
type MultiLangList = { en?: string[]; fi?: string[] };
type RawProject = {
  title: string | MultiLangText;
  solo: boolean;
  description?: string | MultiLangText;
  technologies?: string[];
  url?: string;
  imageUrl?: string;
  highlights?: string[] | MultiLangList;
  features?: string[] | MultiLangList;
};

const getLocalizedText = (value: string | MultiLangText | undefined, language: "en" | "fi"): string => {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value[language] ?? value.en ?? value.fi ?? "";
};
const getLocalizedList = (value: string[] | MultiLangList | undefined, language: "en" | "fi"): string[] => {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return value[language] ?? value.en ?? value.fi ?? [];
};

export default function Home() {
  const { language } = useLanguage();
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isEnglish = language === "en";
  useEffect(() => () => { if (copyTimer.current) clearTimeout(copyTimer.current); }, []);

  const normalizedProjects: ProjectProps[] = useMemo(() =>
    (rawProjects as RawProject[]).map((project) => ({
      title: getLocalizedText(project.title, language),
      solo: project.solo,
      description: getLocalizedText(project.description, language),
      technologies: project.technologies ?? [],
      url: project.url ?? "",
      imageUrl: project.imageUrl,
      highlights: getLocalizedList(project.highlights ?? project.features, language),
    })), [language]);

  const copyEmail = async () => {
    if (copyTimer.current) clearTimeout(copyTimer.current);
    try {
      await navigator.clipboard.writeText(email);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
    copyTimer.current = setTimeout(() => setCopyState("idle"), 3000);
  };

  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#main-content">{isEnglish ? "Skip to content" : "Siirry sisältöön"}</a>
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <AboutMe />
        <TechStack />
        <Projects projects={normalizedProjects} />
        <section className="content-section container" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
          <p className="section-label">{isEnglish ? "Contact" : "Yhteydenotto"}</p>
          <div className="section-content">
            <h2 className="section-title" id="contact-title">{isEnglish ? "Let's work together" : "Tehdään yhteistyötä"}</h2>
            <p className="section-description">
              {isEnglish
                ? "Open to internship and full-time roles after Fall. Best reach: email."
                : "Avoin harjoittelu- ja kokopäivärooleille syksyn jälkeen. Nopein yhteydenottotapa: sähköposti."}
            </p>
            <a className="contact-email" href={`mailto:${email}`}>{email}</a>
            <div className="contact-actions">
              <a className="primary-link" href={`mailto:${email}`}>{isEnglish ? "Send email" : "Lähetä sähköposti"}</a>
              <button type="button" className="text-link copy-button" onClick={copyEmail}>
                {copyState === "copied" ? (isEnglish ? "Copied!" : "Kopioitu!") : (isEnglish ? "Copy email" : "Kopioi sähköposti")}
              </button>
            </div>
            <p className="copy-status" role="status" aria-live="polite" aria-atomic="true">
              {copyState === "copied" && (isEnglish ? "Email address copied to clipboard." : "Sähköpostiosoite kopioitu leikepöydälle.")}
              {copyState === "error" && (isEnglish ? "Please select and copy the email address above." : "Valitse ja kopioi yllä oleva sähköpostiosoite.")}
            </p>
          </div>
        </section>
      </main>
      <footer className="site-footer container">
        <span>Karri Partanen · Espoo / Helsinki</span>
        <a href="#top" className="text-link">{isEnglish ? "Back to top" : "Takaisin alkuun"}</a>
      </footer>
    </div>
  );
}
