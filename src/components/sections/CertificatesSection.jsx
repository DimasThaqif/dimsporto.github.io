import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import colorSharp2 from "../../assets/img/color-sharp2.png";
import { CERTIFICATES } from "../../data/certificates";
import { CertificateModal } from "../ui/CertificateModal";

const INITIAL_VISIBLE = 6;

export const CertificatesSection = () => {
  const [showAll, setShowAll] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);

  const visibleCertificates = showAll
    ? CERTIFICATES
    : CERTIFICATES.slice(0, INITIAL_VISIBLE);

  return (
    <section className="project" id="certificates">
      <Container>
        <Row>
          <Col size={12}>
            <div data-aos="fade-up">
              <h2>Certificate</h2>
              <p>
                Sertifikasi kompetensi dan pelatihan yang telah diselesaikan.
                Klik sertifikat untuk melihat pratinjau penuh.
              </p>

              <Row>
                {visibleCertificates.map((cert, index) => (
                  <Col
                    key={cert.id}
                    size={12}
                    sm={6}
                    md={4}
                    className="d-flex justify-content-center mb-4"
                    data-aos="fade-up"
                    data-aos-delay={(index % 3) * 100}
                  >
                    <div
                      className="cert-card-wrapper"
                      onClick={() => setSelectedCert(cert)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedCert(cert);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Lihat sertifikat ${cert.title}`}
                    >
                      <div className="cert-imgbx">
                        <img
                          src={cert.imgUrl}
                          alt={cert.title}
                          loading="lazy"
                        />
                      </div>
                      <div className="cert-info">
                        <h4>{cert.title}</h4>
                        <p>{cert.issuer}</p>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>

              {CERTIFICATES.length > INITIAL_VISIBLE && (
                <div className="text-center mt-2">
                  <button
                    type="button"
                    className="cert-toggle-btn"
                    onClick={() => setShowAll((prev) => !prev)}
                  >
                    {showAll
                      ? "Tampilkan Lebih Sedikit"
                      : `Lihat Semua Sertifikat (${CERTIFICATES.length})`}
                  </button>
                </div>
              )}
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
      <CertificateModal
        certificate={selectedCert}
        show={Boolean(selectedCert)}
        onHide={() => setSelectedCert(null)}
      />
    </section>
  );
};
