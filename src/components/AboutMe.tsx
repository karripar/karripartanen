"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const textContent = {
  label: { en: "01 / About", fi: "01 / Minusta" },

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
    <section className="about section-pad" id="about">
      <div className="section-label">{textContent.label[language]}</div>
      <div className="about-grid">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
        >
          {textContent.title[language]}
        </motion.h2>
        <div className="about-copy">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.24, ease: "easeOut", delay: 0.05 }}
          >
            {textContent.body[language]}
          </motion.p>
          <motion.blockquote
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.24, ease: "easeOut", delay: 0.1 }}
          >
            {textContent.aside[language]}
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
}
