import { Container, Row, Col } from "react-bootstrap";
import navIcon1 from "../assets/img/nav-icon1.svg";
import navIcon2 from "../assets/img/nav-icon2.svg";
import navIcon3 from "../assets/img/nav-icon3.svg";
import navIcon4 from "../assets/img/github.png";

export const Footer = () => {
  return (
    <footer className="footer bg-dark text-light py-5 animate__animated animate__fadeInUp">

      <Container>
        <Row className="mb-4">
          <Col md={4} className="mb-3">
            <div className="d-flex align-items-center mb-2">
              <span className="h5 mb-0">PortoDims</span>
            </div>
            <p className="mb-1">Email: dimasthaqif10@gmail.com</p>
            <p>Jl. Palmerah Utara No.82 1, RT.1/RW.6, Palmerah, Kec. Palmerah, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11480</p>
          </Col>

          <Col md={2} className="mb-3">
            <h6 className="text-uppercase fw-bold mb-3">Skills</h6>
            <ul className="list-unstyled text-light">
              <li className="mb-2">UI/UX Designer</li>
              <li className="mb-2">Web Development</li>
            </ul>
          </Col>

          <Col md={2} className="mb-3">
            <h6 className="text-uppercase fw-bold mb-3">Links</h6>
            <ul className="list-unstyled text-light">
              <li className="mb-2 link-hover"><a href="#home" className="text-light text-decoration-none">Home</a></li>
              <li className="mb-2 link-hover"><a href="#skills" className="text-light text-decoration-none">Skills</a></li>
              <li className="mb-2 link-hover"><a href="#projects" className="text-light text-decoration-none">Projects</a></li>
              <li className="mb-2 link-hover"><a href="#connect" className="text-light text-decoration-none">Contact</a></li>
            </ul>
          </Col>

          <Col md={4} className="mb-3">
            <h6 className="text-uppercase fw-bold mb-3">Lokasi</h6>
            <div className="ratio ratio-4x3">
              <iframe
                title="Google Map Palmerah Jakarta Barat"
                src="https://maps.google.com/maps?q=Jl.%20Palmerah%20Utara%20No.82%2C%20RT.1%2FRW.6%2C%20Palmerah%2C%20Kec.%20Palmerah%2C%20Kota%20Jakarta%20Barat%2C%20DKI%20Jakarta%2011480&t=&z=16&ie=UTF8&iwloc=&output=embed"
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
            <p className="mb-0 text-muted">© 2025 Dimas. All rights reserved.</p>
          </Col>
          <Col sm={6} className="text-sm-end mt-3 mt-sm-0">
            <div className="social-icon footer-social-icon d-flex justify-content-start justify-content-sm-end gap-2">
              <a href="https://www.linkedin.com/in/dimasthaqifattaulah/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><img src={navIcon1} alt="LinkedIn" /></a>
              <a href="https://www.facebook.com/dimas.attaulah" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><img src={navIcon2} alt="Facebook" /></a>
              <a href="https://www.instagram.com/dimasthaqiff_/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><img src={navIcon3} alt="Instagram" /></a>
              <a href="https://github.com/DimasThaqif" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><img src={navIcon4} alt="GitHub" className="social-github-icon" /></a>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Tambahan CSS langsung */}
      <style jsx>{`
        .skill-link,
        .link-hover a {
          transition: all 0.3s ease;
        }

        .skill-link:hover,
        .link-hover a:hover {
          color: #00aaff;
          transform: translateX(5px);
          font-weight: 600;
        }
      `}</style>
    </footer>
  );
};
