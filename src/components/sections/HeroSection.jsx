import { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Download, ArrowRight } from "react-bootstrap-icons";
import headerImg from "../../assets/img/header-img.svg";
import { PROFILE } from "../../data/profile";

const TYPING_PERIOD_MS = 2000;

export const HeroSection = () => {
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState(PROFILE.roles[0]);
  const [delta, setDelta] = useState(1400);

  useEffect(() => {
    const tick = () => {
      const i = loopNum % PROFILE.roles.length;
      const fullText = PROFILE.roles[i];
      const updatedText = isDeleting
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1);

      setText(updatedText);
      setDelta(isDeleting ? 55 : 95);

      if (!isDeleting && updatedText === fullText) {
        setIsDeleting(true);
        setDelta(TYPING_PERIOD_MS);
      } else if (isDeleting && updatedText === "") {
        setIsDeleting(false);
        setLoopNum((prev) => prev + 1);
        setDelta(280);
      }
    };

    const ticker = setInterval(tick, delta);
    return () => clearInterval(ticker);
  }, [text, delta, isDeleting, loopNum]);

  return (
    <section className="banner" id="home">
      <Container>
        <Row className="align-items-center g-4">
          <Col xs={12} md={7} xl={7}>
            <div className="hero-content">
              <p className="hero-eyebrow">{PROFILE.eyebrow}</p>

              <h1 className="hero-title">
                <span className="hero-name">{PROFILE.fullName}</span>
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
                <img src={headerImg} alt={`Ilustrasi portofolio ${PROFILE.fullName}`} />
              </div>

              <div className="hero-cta-group">
                <a
                  href={PROFILE.cvUrl}
                  download={PROFILE.cvDownloadName}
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
                {PROFILE.coreStack.map((tech, idx) => (
                  <span key={tech} className="hero-stack-item">
                    {tech}
                    {idx < PROFILE.coreStack.length - 1 && (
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
              <img src={headerImg} alt={`Ilustrasi portofolio ${PROFILE.fullName}`} />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
