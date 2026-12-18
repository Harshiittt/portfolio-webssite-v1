import SectionTitle from "./SectionTitle";

const skillGroups = [
  {
    category: "// languages",
    skills: ["TypeScript", "JavaScript (ES6+)", "Python", "SQL", "C++"],
  },
  {
    category: "// frameworks",
    skills: ["React Native (Expo)", "React.js", "Next.js", "Flutter"],
  },
  {
    category: "// state & apis",
    skills: ["Zustand", "Context API", "REST APIs", "Axios", "SSR"],
  },
  {
    category: "// tools & platforms",
    skills: ["Git", "GitHub", "Jira", "Xcode", "Android Studio", "Vercel", "CI/CD"],
  },
];

const symbols = ["{ }", "◫", "⇄", "⌘"];

export default function Skills() {
  return (
    <section id="skills" className="portfolio-section">
      <SectionTitle num="03" title="Skills & tools" />
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <div key={group.category} className="skill-card">
            <span className="skill-symbol" aria-hidden="true">{symbols[index]}</span>
            <h3>{group.category.replace("// ", "")}</h3>
            <ul className="tag-list">
              {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
