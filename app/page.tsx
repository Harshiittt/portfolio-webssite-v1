import Navbar from "@/components/PortfolioSections/Navbar";
import Hero from "@/components/PortfolioSections/Hero";
import About from "@/components/PortfolioSections/About";
import Projects from "@/components/PortfolioSections/Projects";
import Contact from "@/components/Contact/Contact";
import Footer from "@/components/PortfolioSections/Footer";
import Metrics from "@/components/Metrics/Metrics";
import ProjectsAccordion from "@/components/ProjectsAccordion/ProjectsAccordion";
import Skills from "@/components/Skills/Skills";

export default function Home() {
  return (
    <div className="portfolio">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main className="portfolio-shell" id="main-content">
        <Hero />
        <About />
        <Metrics />
        <ProjectsAccordion />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
