"use client";

import { useState } from "react";
import SectionTitle from "./SectionTitle";

interface Project {
  title: string;
  art: number;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
}

const projects: Project[] = [
  {
    title: "AI Repo Analyzer",
    art: 4,
    description:
      "AI-powered GitHub repository analysis that translates codebases into structured engineering insights, helping developers understand architecture, code quality, and scalability.",
    tech: ["Next.js", "TypeScript", "Groq", "GitHub API"],
    live: "/repoAnalyzer",
  },
  {
    title: "AI Product Spider",
    art: 5,
    description:
      "AI-powered product discovery across e-commerce platforms, using natural-language queries and relevance ranking to surface matching products and direct shopping links.",
    tech: ["Next.js", "TypeScript", "Groq", "Serper API", "RapidAPI"],
    live: "/productSpider",
  },
  {
    title: "Arbitrage Scanner",
    art: 6,
    description:
      "Real-time arbitrage scanner that detects price discrepancies and surfaces potential opportunities, with live WebSocket feeds, scoring logic, and an authentication gate.",
    tech: ["Next.js", "TypeScript", "WebSockets", "REST APIs"],
    live: "/arbScanner",
  },
  {
    title: "posfyi",
    art: 7,
    description:
      "A full-stack payments platform designed to let retail merchants accept UPI, NFC and card payments on Android devices without dedicated POS hardware.",
    tech: ["Next.js", "React Native", "TypeScript", "Razorpay", "Node.js"],
    live: "https://posfyi.com",
  },
   {
    title: "Tata Consultancy Services",
    art: 0,
    description:
      "Worked across 4 client applications spanning React Native, React.js, Next.js, and Flutter — delivering production features end-to-end from Figma handoff to API integration, release, and QA across Agile sprints.",
    tech: ["React Native", "React.js", "Next.js", "TypeScript", "Zustand", "REST APIs"],
    github: "https://github.com",
  },
  {
    title: "PlanIt Travel Planner",
    art: 1,
    description:
      "AI-powered product search engine that aggregates results from multiple e-commerce platforms, utilizing a custom-built web scraper and Groq LLM for natural language query understanding and relevance ranking. Currently in development with a scaffold page live.",
    tech: ["Next.js", "TypeScript", "REST APIs", "Groq", "Web Scraping", "Google Shopping API"],
    live: "https://harshitanand.in/productSpider",
  },
  {
    title: "Personal Portfolio",
    art: 2,
    description:
      "Dark-mode personal portfolio at harshitanand.in built with Next.js 14 and TypeScript, featuring dedicated sections for projects, skills, and contact with a fully responsive mobile-first layout and zero-downtime continuous deployment.",
    tech: ["Next.js 14", "TypeScript", "Tailwind CSS", "Vercel"],
    live: "https://harshitanand.in",
  },
  {
    title: "Learnerula",
    art: 3,
    description:
      "Adaptive e-learning platform with a Word Spin vocabulary game featuring user-segmentation logic that dynamically adjusts content difficulty based on learner proficiency scores. Built exclusively with native React Native components to minimise bundle size.",
    tech: ["React Native", "JavaScript", "REST APIs"],
    github: "https://github.com",
  },
];

const filters = ["All", "AI", "Mobile", "Web", "Python"] as const;
type Filter = (typeof filters)[number];

function matchesFilter(project: Project, filter: Filter) {
  if (filter === "All") return true;
  if (filter === "AI") return project.tech.includes("Groq");
  if (filter === "Mobile") return project.tech.includes("React Native");
  if (filter === "Web") return project.tech.some((tech) => tech.startsWith("Next.js") || tech === "React.js");
  return project.tech.includes("Python");
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = projects.filter((project) => matchesFilter(project, filter));

  return (
    <section id="projects" className="portfolio-section">
      <SectionTitle num="02" title="Things I've built" />
      <div className="project-filters" role="group" aria-label="Filter projects">
        {filters.map((name) => (
          <button key={name} type="button" className={filter === name ? "filter-active" : ""}
            onClick={() => setFilter(name)} aria-pressed={filter === name}>
            {name}
          </button>
        ))}
        <span className="filter-count" aria-live="polite">{visible.length} {visible.length === 1 ? "project" : "projects"}</span>
      </div>
      <div className="project-grid">
        {visible.map((project) => {
          const art = project.art;
          return (
            <article key={project.title} className="project-card">
              <div className={`project-art project-art-${art}`} aria-hidden="true">
                {art === 0 && <div className="project-visual visual-app"><i /><i /><i /><i /></div>}
                {art === 1 && <div className="project-visual visual-map"><i /><i /><i /><i /></div>}
                {art === 2 && <div className="project-visual visual-web"><i /><i /><i /></div>}
                {art === 3 && <div className="project-visual visual-wheel"><i /><i /><i /></div>}
                {art === 4 && <div className="project-visual visual-repo"><i /><i /><i /><i /></div>}
                {art === 5 && <div className="project-visual visual-spider"><i /><i /><i /><i /></div>}
                {art === 6 && <div className="project-visual visual-arb"><i /><i /><i /><i /><i /></div>}
                {art === 7 && <div className="project-visual visual-pos"><i /><i /><i /></div>}
              </div>
              <div className="project-body">
                <div className="project-title-row">
                  <h3>{project.title}</h3>
                  <div className="project-links">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on GitHub`}>GitHub <span aria-hidden="true">↗</span></a>
                    )}
                    {project.live && (
                      <a href={project.live} target={project.live.startsWith("https://") ? "_blank" : undefined} rel={project.live.startsWith("https://") ? "noopener noreferrer" : undefined} aria-label={`Visit ${project.title}`}>Live <span aria-hidden="true">↗</span></a>
                    )}
                  </div>
                </div>
                <p>{project.description}</p>
                <ul className="tag-list" aria-label="Technologies">
                  {project.tech.map((tech) => <li key={tech}>{tech}</li>)}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
      <div className="projects-more">
        <a href="/projects" className="button button-secondary">View all projects <span aria-hidden="true">→</span></a>
      </div>
    </section>
  );
}
