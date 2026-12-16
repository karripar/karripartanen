"use client";

import { useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [activeSection, setActiveSection] = useState("");
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const { language, toggleLanguage } = useLanguage();
  const isEnglish = language === "en";
  const navItems = [
    { label: isEnglish ? "About" : "Minusta", href: "#about" },
    { label: isEnglish ? "Stack" : "Teknologiat", href: "#stack" },
    { label: isEnglish ? "Projects" : "Projektit", href: "#projects" },
    { label: isEnglish ? "Contact" : "Yhteystiedot", href: "#contact" },
  ];

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.35;
      const active = sections.filter((section) => section.getBoundingClientRect().top <= marker).at(-1);
      setActiveSection(active ? `#${active.id}` : "");
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 760) setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [isOpen]);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    setTheme(nextTheme);
    try { localStorage.setItem("theme", nextTheme); } catch { /* The theme still works without storage. */ }
  };

  return (
    <header
      className="site-header"
      ref={headerRef}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsOpen(false);
      }}
    >
      <div className="header-inner container">
        <a href="#top" className="wordmark" onClick={() => setIsOpen(false)}>
          Karri Partanen
        </a>
        <div className="header-actions">
          <button
            type="button"
            onClick={toggleLanguage}
            className="language-toggle"
            aria-label={isEnglish ? "EN / FI: Switch language to Finnish" : "EN / FI: Vaihda kieleksi englanti"}
          >
            <span className={isEnglish ? "active" : ""} lang="en">EN</span>
            <span className="language-divider" aria-hidden="true">/</span>
            <span className={!isEnglish ? "active" : ""} lang="fi">FI</span>
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label={theme === "dark"
              ? (isEnglish ? "Switch to light mode" : "Vaihda vaaleaan teemaan")
              : (isEnglish ? "Switch to dark mode" : "Vaihda tummaan teemaan")}
          >
            {theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button
            ref={menuRef}
            type="button"
            className="menu-toggle"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="main-navigation"
          >
            {isOpen ? (isEnglish ? "Close" : "Sulje") : (isEnglish ? "Menu" : "Valikko")}
          </button>
        </div>
        <nav
          id="main-navigation"
          className={`main-nav${isOpen ? " is-open" : ""}`}
          aria-label={isEnglish ? "Main navigation" : "Päänavigaatio"}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={activeSection === item.href ? "location" : undefined}
              onClick={() => {
                setIsOpen(false);
                // Move focus out of the collapsed disclosure to the destination.
                document.querySelector<HTMLElement>(item.href)?.focus({ preventScroll: true });
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
