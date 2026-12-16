"use client";

import { useLanguage } from "@/contexts/LanguageContext";

const textContent = {
  label: { en: "About", fi: "Minusta" },

  title: {
    en: "Software developer who likes to understand the whole system.",
    fi: "Ohjelmistokehittäjä, joka haluaa ymmärtää koko järjestelmän.",
  },

  body: {
    en: "I'm an ICT student and software developer with a background in web development. My work has taken me deeper into backend development, AI systems, infrastructure, and cybersecurity — the parts of software development where understanding how everything fits together matters.",
    fi: "Olen ICT-opiskelija ja ohjelmistokehittäjä, jonka tausta on web-kehityksessä. Työni on vienyt minua yhä syvemmälle backend-kehitykseen, AI-järjestelmiin, infraan ja tietoturvaan – ohjelmistokehityksen alueille, joissa kokonaisuuksien ymmärtämisellä on merkitystä.",
  },

  aside: {
    en: "I enjoy problems that make me ask: why does this actually work this way?",
    fi: "Pidän ongelmista, jotka pakottavat kysymään: miksi tämä oikeastaan toimii näin?",
  },
};

export default function AboutMe() {
  const { language } = useLanguage();

  return (
    <section className="content-section container" id="about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="section-label">{textContent.label[language]}</div>
      <div className="section-content">
        <h2 className="section-title" id="about-title">
          {textContent.title[language]}
        </h2>
        <div className="about-copy">
          <p>
            {textContent.body[language]}
          </p>
          <blockquote>
            {textContent.aside[language]}
          </blockquote>
        </div>
      </div>
    </section>
  );
}
