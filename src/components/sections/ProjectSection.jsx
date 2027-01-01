import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import colorSharp2 from "../../assets/img/color-sharp2.png";
import { ProjectCard } from "../ui/ProjectCard";
import { ProjectDetailModal } from "../ui/ProjectDetailModal";

export const ProjectSection = ({ id, title, subtitle, projects }) => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="project" id={id}>
      <Container>
        <Row>
          <Col size={12}>
            <div data-aos="fade-up">
              <h2>{title}</h2>
              {subtitle && <p>{subtitle}</p>}
              <Row>
                {projects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    {...project}
                    onSelect={() => setSelectedProject(project)}
                    aosAnimation="fade-up"
                    aosDelay={(index % 3) * 100}
                  />
                ))}
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
      <img
        className="background-image-right"
        src={colorSharp2}
        alt=""
        aria-hidden="true"
      />
      <ProjectDetailModal
        project={selectedProject}
        show={Boolean(selectedProject)}
        onHide={() => setSelectedProject(null)}
      />
    </section>
  );
};
