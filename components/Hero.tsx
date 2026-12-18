export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <p className="hero-intro"><span aria-hidden="true" />Hi, my name is</p>
        <h1 id="hero-heading">Harshit<span>.</span></h1>
        <h2>I build things for<br className="hero-line-break" /> the web &amp; mobile.</h2>
        <p className="hero-description">
          I&apos;m a software engineer at{" "}
          <span className="inline-highlight">Tata Consultancy Services</span>{" "}
          specializing in frontend development — shipping production mobile and web
          experiences with React Native, Next.js, and TypeScript.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="button button-primary">
            Check out my work <span aria-hidden="true">↗</span>
          </a>
          <a href="#contact" className="button button-secondary">Get in touch <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="art-grid" />
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-orbit orbit-three" />
        <div className="art-glow" />
        <div className="art-monogram">H<span>.</span></div>
        <span className="art-corner corner-tl" />
        <span className="art-corner corner-tr" />
        <span className="art-corner corner-bl" />
        <span className="art-corner corner-br" />
        <div className="art-horizontal" />
        <div className="art-vertical" />
        <div className="art-node node-one" />
        <div className="art-node node-two" />
      </div>
      <a className="hero-scroll" href="#about" aria-label="Scroll to About me"><span aria-hidden="true">↓</span> About me</a>
    </section>
  );
}
