import { Container, Row, Col } from "react-bootstrap";
import { TECH_STACK_LOGOS } from "../../data/skills";

export const TechStackSection = () => {
  return (
    <section id="programming-skills" className="tech-stack-section">
      <Container>
        <h2 className="mb-5 text-center text-light">Programming Skills</h2>
        <Row className="justify-content-center">
          {TECH_STACK_LOGOS.map((skill) => (
            <Col xs={6} md={2} key={skill.name} className="text-center mb-4">
              <img
                src={skill.img}
                alt={skill.name}
                className="tech-stack-logo"
              />
              <p className="mt-2 text-light">{skill.name}</p>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};
