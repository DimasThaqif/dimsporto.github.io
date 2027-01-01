import { useEffect } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import AOS from "aos";

import "bootstrap/dist/css/bootstrap.min.css";
import "aos/dist/aos.css";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/sections.css";
import "./styles/modals.css";

import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { HeroSection } from "./components/sections/HeroSection";
import { AboutSection } from "./components/sections/AboutSection";
import { SkillsSection } from "./components/sections/SkillsSection";
import { ProjectSection } from "./components/sections/ProjectSection";
import { CertificatesSection } from "./components/sections/CertificatesSection";
import { TechStackSection } from "./components/sections/TechStackSection";
import { ContactSection } from "./components/sections/ContactSection";
import { uiuxProjects, programmingProjects } from "./data/projects";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectSection
            id="projects"
            title="Projects UI/UX Design"
            subtitle="Klik salah satu proyek untuk melihat detail desain, peran, dan cakupan fitur."
            projects={uiuxProjects}
          />
          <ProjectSection
            id="projects-programming"
            title="Projects Programming"
            subtitle="Klik salah satu proyek untuk melihat detail kontribusi, teknologi, dan informasi yang sesuai dengan CV."
            projects={programmingProjects}
          />
          <CertificatesSection />
          <TechStackSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
