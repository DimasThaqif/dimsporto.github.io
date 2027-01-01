import { Container, Row, Col } from "react-bootstrap";
import { PROFILE, NAV_LINKS } from "../../data/profile";

export const Footer = () => {
  return (
    <footer className="footer bg-dark text-light py-5">
      <Container>
        <Row className="mb-4">
          <Col md={4} className="mb-3">
            <div className="d-flex align-items-center mb-2">
              <span className="h5 mb-0">{PROFILE.brand}</span>
            </div>
            <p className="mb-1">Email: {PROFILE.email}</p>
            <p>{PROFILE.address}</p>
          </Col>

          <Col md={2} className="mb-3">
            <h6 className="text-uppercase fw-bold mb-3">Skills</h6>
            <ul className="list-unstyled text-light">
              <li className="mb-2">Fullstack Developer</li>
              <li className="mb-2">UI/UX Designer</li>
            </ul>
          </Col>

          <Col md={2} className="mb-3">
            <h6 className="text-uppercase fw-bold mb-3">Links</h6>
            <ul className="list-unstyled text-light">
              {NAV_LINKS.map((item) => (
                <li key={item.id} className="mb-2 link-hover">
                  <a
                    href={item.href}
                    className="text-light text-decoration-none"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="mb-2 link-hover">
                <a href="#connect" className="text-light text-decoration-none">
                  Contact
                </a>
              </li>
            </ul>
          </Col>

          <Col md={4} className="mb-3">
            <h6 className="text-uppercase fw-bold mb-3">Lokasi</h6>
            <div className="ratio ratio-4x3">
              <iframe
                title={PROFILE.mapTitle}
                src={PROFILE.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Col>
        </Row>

        <hr className="border-secondary" />

        <Row className="align-items-center">
          <Col sm={6}>
            <p className="mb-0 text-muted">
              © {new Date().getFullYear()} {PROFILE.fullName}. All rights
              reserved.
            </p>
          </Col>
          <Col sm={6} className="text-sm-end mt-3 mt-sm-0">
            <div className="social-icon footer-social-icon d-flex justify-content-start justify-content-sm-end gap-2">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  <img
                    src={social.icon}
                    alt={social.name}
                    className={social.isGithub ? "social-github-icon" : undefined}
                  />
                </a>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};
