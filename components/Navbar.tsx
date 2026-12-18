"use client";

import { useEffect, useRef, useState } from "react";

const navLinks = [
  { label: "about", href: "#about" },
  { label: "projects", href: "#projects" },
  { label: "skills", href: "#skills" },
  { label: "contact", href: "#contact" },
];

const toolLinks = [
  { label: "AI Repo Analyzer", href: "/repoAnalyzer" },
  { label: "AI Product Spider", href: "/productSpider" },
  { label: "Arbitrage Scanner", href: "/arbScanner" },
];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const toolsRef = useRef<HTMLDivElement>(null);
  const toolsButtonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  const closeNavigation = () => {
    setToolsOpen(false);
    setMenuOpen(false);
  };

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(100, Math.max(0, window.scrollY / height * 100)) : 0);
      const current = [...navLinks].reverse().find(({ href }) => {
        const section = document.getElementById(href.slice(1));
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.38;
      });
      setActive(current?.href ?? "");
    };
    const requestUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    const observer = new ResizeObserver(requestUpdate);
    const main = document.getElementById("main-content");
    if (main) observer.observe(main);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen && !toolsOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (toolsOpen) {
        setToolsOpen(false);
        toolsButtonRef.current?.focus();
      } else {
        setMenuOpen(false);
        document.getElementById("portfolio-menu-toggle")?.focus();
      }
    };
    const closeOnOutside = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (!toolsRef.current?.contains(event.target)) setToolsOpen(false);
      if (!navRef.current?.contains(event.target)) setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutside);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutside);
    };
  }, [menuOpen, toolsOpen]);

  return (
    <header className="portfolio-header">
      <nav className="nav-inner" aria-label="Main navigation" ref={navRef}>
        <a href="/" className="brand" onClick={closeNavigation}>
          <span className="brand-mark" aria-hidden="true">H<span>.</span></span>
          <span>harshitanand.in</span>
        </a>
        <button
          className="menu-toggle"
          id="portfolio-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-controls="portfolio-nav-links"
          aria-expanded={menuOpen}
          onClick={() => {
            setToolsOpen(false);
            setMenuOpen((open) => !open);
          }}
        >
          <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
        </button>
        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`} id="portfolio-nav-links">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={`/${link.href}`}
              className={active === link.href ? "nav-active" : ""}
              aria-current={active === link.href ? "location" : undefined}
              onClick={closeNavigation}
            >
              {link.label}
            </a>
          ))}
          <div className="nav-tools" ref={toolsRef}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setToolsOpen(false);
            }}>
            <button type="button" className="nav-tool-toggle" ref={toolsButtonRef}
              aria-expanded={toolsOpen} aria-controls="portfolio-tools-links"
              onClick={() => setToolsOpen((open) => !open)}>
              Tools <span className="tool-chevron" aria-hidden="true">⌄</span>
            </button>
            <div className="nav-tool-panel" id="portfolio-tools-links" hidden={!toolsOpen}>
              {toolLinks.map((link) => (
                <a href={link.href} key={link.href} onClick={closeNavigation}>
                  {link.label}<span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
          <a href="https://posfyi.com" target="_blank" rel="noopener noreferrer"
            className="nav-posfyi" onClick={closeNavigation}>posfyi <span aria-hidden="true">↗</span></a>
          {/* <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="nav-resume">
            resume <span aria-hidden="true">↗</span>
          </a> */}
        </div>
      </nav>
      <div className="scroll-progress" style={{ width: `${progress}%` }} aria-hidden="true" />
    </header>
  );
}
