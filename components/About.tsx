import SectionTitle from "./SectionTitle";

const techList = [
  "React Native (Expo)",
  "React.js & Next.js",
  "TypeScript & JavaScript",
  "Zustand & Context API",
  "REST APIs & Axios",
  "Git & CI/CD",
];

export default function About() {
  return (
    <section id="about" className="portfolio-section">
      <SectionTitle num="01" title="About me" />
      <div className="about-grid">
        <div className="about-copy">
          <p>
            Hey! I&apos;m Harshit, a frontend-focused software engineer based in{" "}
            <span className="inline-highlight">Bengaluru, India</span>. I
            graduated from SRM Institute of Science and Technology with a
            B.Tech in Computer Science Engineering — CGPA 9.14/10.
          </p>
          <p>
            Currently at{" "}
            <span className="inline-highlight">Tata Consultancy Services</span>,
            I work for clients across the fmcg industry,maintaining mobile and web applications,
            building scalable component libraries, wiring REST APIs, and shipping
            pixel-perfect UIs end-to-end in Agile sprints.
          </p>
          <p>
            I care about the intersection of design and engineering — making
            things look great and perform even better. Outside work I build side
            projects like a road trip discovery app and an e-learning platform.
          </p>

        </div>
        <aside className="about-tech">
          <div className="tech-heading">
            <span className="tech-symbol" aria-hidden="true">&lt;/&gt;</span>
            <h3>Technologies I&apos;ve been working with recently:</h3>
          </div>
          <ul>
            {techList.map((tech) => (
              <li key={tech}><span aria-hidden="true">↗</span>{tech}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
