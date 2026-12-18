import SectionTitle from "./SectionTitle";

const links = [
  { label: "github", href: "https://github.com" },
  { label: "linkedin", href: "https://linkedin.com" },
  { label: "email", href: "mailto:anitagibbssuits@gmail.com" },
  { label: "resume", href: "/resume.pdf" },
];

export default function Contact() {
  return (
    <section id="contact" className="portfolio-section contact-section">
      <SectionTitle num="04" title="Get in touch" />
      <div className="contact-panel">
        <div className="contact-copy">
          <p className="contact-kicker">What&apos;s next?</p>
          <h3>Say Hello!</h3>
          <p>
            I&apos;m currently open to new opportunities. Whether you have a question,
            a project idea, or just want to say hi — my inbox is always open and
            I&apos;ll do my best to get back!
          </p>
        </div>
        <div className="contact-actions">
          <a href="mailto:anitagibbssuits@gmail.com" className="button button-primary">
            Say Hello <span aria-hidden="true">↗</span>
          </a>
          {/* <div className="social-links">
            {links.map((link) => (
              <a key={link.label} href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer">
                {link.label}<span aria-hidden="true">↗</span>
              </a>
            ))}
          </div> */}
        </div>
      </div>
    </section>
  );
}
