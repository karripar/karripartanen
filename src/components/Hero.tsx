"use client";

import { useLanguage } from "@/contexts/LanguageContext";

const textContent = {
  hello: { en: "Karri Partanen", fi: "Karri Partanen" },

  eyebrow: {
    en: "Software Developer & ICT Student",
    fi: "Ohjelmistokehittäjä & ICT-opiskelija",
  },

  available: {
    en: "Open to new opportunities",
    fi: "Avoin uusille mahdollisuuksille",
  },

  location: {
    en: "Espoo / Helsinki",
    fi: "Espoo / Helsinki",
  },

  intro: {
    en: "I build software across the stack, from user interfaces to backend systems, AI applications, and the infrastructure behind them.",
    fi: "Rakennan ohjelmistoja käyttöliittymistä backend-järjestelmiin, tekoälysovelluksiin ja niiden taustalla toimivaan infraan.",
  },

  detail: {
    en: "Currently working on a production-oriented RAG system while finishing my ICT degree at Metropolia. I'm especially interested in backend development, software architecture, AI systems, and cybersecurity.",
    fi: "Työskentelen tällä hetkellä tuotantoon vietävän RAG-järjestelmän parissa ja viimeistelen ICT-insinööriopintojani Metropoliassa. Minua kiinnostavat erityisesti backend-kehitys, ohjelmistoarkkitehtuuri, AI-järjestelmät ja tietoturva.",
  },

  viewWork: { en: "Selected projects", fi: "Projektit" },
  contact: { en: "Get in touch", fi: "Ota yhteyttä" },
  follow: { en: "Connect", fi: "Linkit" },
  scroll: { en: "Scroll to explore", fi: "Vieritä alas" },
};

export default function Hero() {
  const { language } = useLanguage();

  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="hero-topline">
          <p className="eyebrow">{textContent.eyebrow[language]}</p>
          <div className="availability">
            <span>{textContent.available[language]}</span>
            <span>{textContent.location[language]}</span>
          </div>
        </div>

        <h1 className="display-title" id="hero-title">
          {textContent.hello[language]}
        </h1>

        <p className="hero-intro">{textContent.intro[language]}</p>
        <p className="hero-detail">{textContent.detail[language]}</p>

        <div className="hero-actions">
          <a className="primary-link" href="#projects">
            {textContent.viewWork[language]}
          </a>
          <a className="text-link" href="#contact">
            {textContent.contact[language]}
          </a>
        </div>
      </div>

      <div className="hero-bottom">
        <div className="socials">
          <span>{textContent.follow[language]}</span>
          <a
            href="https://github.com/karripar"
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/karri-partanen-39768b165/"
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            LinkedIn
          </a>
        </div>

        <a className="scroll-cue text-link" href="#about">
          {textContent.scroll[language]}
        </a>
      </div>
    </section>
  );
}
