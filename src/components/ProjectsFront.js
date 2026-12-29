import { Container, Row, Col, Tab } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import { ProjectDetailModal } from "./ProjectDetailModal";
import { programmingProjects } from "../data/projectsData";
import colorSharp2 from "../assets/img/color-sharp2.png";
import 'animate.css';
import TrackVisibility from 'react-on-screen';
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";

export const ProjectsFront = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false, // agar tetap animasi saat scroll
    });
  }, []);

  return (
    <section className="project" id="projects-programming">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility>
              {({ isVisible }) =>
                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                  <h2>Projects Programming</h2>
                  <p>Klik salah satu proyek untuk melihat detail kontribusi, teknologi, dan informasi yang sesuai dengan CV.</p>
                  <Tab.Container id="projects-programming-tabs" defaultActiveKey="first">
                    <Tab.Content id="slideInUp-programming" className={isVisible ? "animate__animated animate__slideInUp" : ""}>
                      <Tab.Pane eventKey="first">
                        <Row>
                          {programmingProjects.map((project, index) => (
                            <ProjectCard
                              key={project.id}
                              {...project}
                              onSelect={() => setSelectedProject(project)}
                              aosAnimation="fade-up"
                              aosDelay={index * 100}
                            />
                          ))}
                        </Row>
                      </Tab.Pane>
                    </Tab.Content>
                  </Tab.Container>
                </div>
              }
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img className="background-image-right" src={colorSharp2} alt="bg" />
      <ProjectDetailModal
        project={selectedProject}
        show={Boolean(selectedProject)}
        onHide={() => setSelectedProject(null)}
      />
    </section>
  );
};

