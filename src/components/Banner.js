import { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import headerImg from "../assets/img/header-img.svg";
import { Download, ArrowRight } from "react-bootstrap-icons";

const TO_ROTATE = [
  "Fullstack Developer",
  "Frontend Engineer",
  "Android Developer",
  "UI/UX Designer",
];

const CORE_STACK = [
  "Next.js",
  "TypeScript",
  "Java",
  "Laravel",
  "Vue",
  "React",
  "Kotlin",
  "Figma",
];

export const Banner = () => {
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState("Fullstack Developer");
  const [delta, setDelta] = useState(1400);
  const period = 2000;

  useEffect(() => {
    const tick = () => {
      const i = loopNum % TO_ROTATE.length;
      const fullText = TO_ROTATE[i];
      const updatedText = isDeleting
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1);

      setText(updatedText);

      if (isDeleting) {
        setDelta(55);
      } else {
        setDelta(95);
      }

      if (!isDeleting && updatedText === fullText) {
        setIsDeleting(true);
        setDelta(period);
      } else if (isDeleting && updatedText === "") {
        setIsDeleting(false);
        setLoopNum((prevLoop) => prevLoop + 1);
        setDelta(280);
      }
    };

    const ticker = setInterval(() => {
      tick();
    }, delta);

    return () => {
      clearInterval(ticker);
    };
  }, [text, delta, isDeleting, loopNum]);

  return (
    <section className="banner" id="home">
      <Container>
        <Row className="align-items-center g-4">
          <Col xs={12} md={7} xl={7}>
            <div className="hero-content">
              <p className="hero-eyebrow">
                Jakarta, Indonesia &nbsp;·&nbsp; Fullstack Developer &amp; UI/UX
                Designer
              </p>

              <h1 className="hero-title">
                <span className="hero-name">Dimas Thaqif Attaulah</span>
                <span className="hero-role" aria-live="polite">
                  <span className="wrap">{text}</span>
                </span>
              </h1>

              <p className="hero-description">
                Fullstack Developer &amp; UI/UX Designer yang berpengalaman
                membangun dashboard web berskala besar dengan{" "}
                <strong>Next.js, Java, Laravel, Vue, dan React</strong>, serta
                aplikasi Android Kotlin yang terintegrasi dengan REST API.
              </p>

              <div className="hero-visual hero-visual-mobile d-md-none">
                <img src={headerImg} alt="Ilustrasi portofolio Dimas Thaqif" />
              </div>

              <div className="hero-cta-group">
                <a
                  href="/CV_Dimas.pdf"
                  download="CV_Dimas_Thaqif.pdf"
                  className="hero-btn-primary"
                >
                  <Download size={17} aria-hidden="true" />
                  <span>Download CV</span>
                </a>
                <a href="#projects" className="hero-btn-secondary">
                  <span>Lihat Proyek</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>

              <div className="hero-stack" aria-label="Teknologi utama">
                {CORE_STACK.map((tech, idx) => (
                  <span key={tech} className="hero-stack-item">
                    {tech}
                    {idx < CORE_STACK.length - 1 && (
                      <span className="hero-stack-sep" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </Col>

          <Col xs={12} md={5} xl={5} className="d-none d-md-block">
            <div className="hero-visual">
              <img src={headerImg} alt="Ilustrasi portofolio Dimas Thaqif" />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
