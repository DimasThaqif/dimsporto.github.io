import { Container, Row, Col, Modal } from "react-bootstrap";
import bangkitCert from "../assets/img/Bangkit.png";
import bnspCert from "../assets/img/certs/bnsp-jwd.png";
import tbiCert from "../assets/img/TBI.png";
import intermediateCert from "../assets/img/Intermediate.png";
import jetpackCert from "../assets/img/Jetpack.png";
import aiCert from "../assets/img/certs/dicoding-ai.png";
import androidFundCert from "../assets/img/certs/dicoding-android-fundamental.png";
import androidPemulaCert from "../assets/img/certs/dicoding-android-pemula.png";
import solidCert from "../assets/img/certs/dicoding-solid.png";
import kotlinCert from "../assets/img/certs/dicoding-kotlin.png";
import javaCert from "../assets/img/certs/dicoding-java.png";
import gitCert from "../assets/img/certs/dicoding-git.png";
import logicCert from "../assets/img/certs/dicoding-logic.png";
import softwareDevCert from "../assets/img/certs/dicoding-software-dev.png";
import colorSharp2 from "../assets/img/color-sharp2.png";
import "animate.css";
import TrackVisibility from "react-on-screen";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";

const CERTIFICATES = [
  {
    id: "cert-bangkit",
    title: "Bangkit Academy — Mobile Development",
    issuer: "Google, GoTo & Traveloka • Jan 2024",
    imgUrl: bangkitCert,
  },
  {
    id: "cert-bnsp",
    title: "Sertifikat Kompetensi Junior Web Developer",
    issuer: "BNSP — LSP Teknologi Digital • Jul 2024",
    imgUrl: bnspCert,
  },
  {
    id: "cert-tbi",
    title: "English for Business Communication",
    issuer: "The British Institute (TBI) • Jan 2024",
    imgUrl: tbiCert,
  },
  {
    id: "cert-android-intermediate",
    title: "Belajar Pengembangan Aplikasi Android Intermediate",
    issuer: "Dicoding Indonesia • Nov 2023",
    imgUrl: intermediateCert,
  },
  {
    id: "cert-jetpack",
    title: "Belajar Membuat Aplikasi Android dengan Jetpack Compose",
    issuer: "Dicoding Indonesia • Nov 2023",
    imgUrl: jetpackCert,
  },
  {
    id: "cert-ai",
    title: "Belajar Dasar AI",
    issuer: "Dicoding Indonesia • Des 2024",
    imgUrl: aiCert,
  },
  {
    id: "cert-android-fundamental",
    title: "Belajar Fundamental Aplikasi Android",
    issuer: "Dicoding Indonesia • Okt 2023",
    imgUrl: androidFundCert,
  },
  {
    id: "cert-android-pemula",
    title: "Belajar Membuat Aplikasi Android untuk Pemula",
    issuer: "Dicoding Indonesia • Sep 2023",
    imgUrl: androidPemulaCert,
  },
  {
    id: "cert-solid",
    title: "Belajar Prinsip Pemrograman SOLID",
    issuer: "Dicoding Indonesia • Okt 2023",
    imgUrl: solidCert,
  },
  {
    id: "cert-kotlin",
    title: "Memulai Pemrograman Dengan Kotlin",
    issuer: "Dicoding Indonesia • Agu 2023",
    imgUrl: kotlinCert,
  },
  {
    id: "cert-java",
    title: "Memulai Pemrograman Dengan Java",
    issuer: "Dicoding Indonesia • Agu 2023",
    imgUrl: javaCert,
  },
  {
    id: "cert-git",
    title: "Belajar Dasar Git dengan GitHub",
    issuer: "Dicoding Indonesia • Agu 2023",
    imgUrl: gitCert,
  },
  {
    id: "cert-logic",
    title: "Pengenalan ke Logika Pemrograman (Programming Logic 101)",
    issuer: "Dicoding Indonesia • Agu 2023",
    imgUrl: logicCert,
  },
  {
    id: "cert-software-dev",
    title: "Memulai Dasar Pemrograman untuk Menjadi Pengembang Software",
    issuer: "Dicoding Indonesia • Agu 2023",
    imgUrl: softwareDevCert,
  },
];

const INITIAL_VISIBLE = 6;

export const Serti = () => {
  const [showAll, setShowAll] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
    });
  }, []);

  const visibleCertificates = showAll
    ? CERTIFICATES
    : CERTIFICATES.slice(0, INITIAL_VISIBLE);

  return (
    <section className="project" id="certificates">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility>
              {({ isVisible }) => (
                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                  <h2>Certificate</h2>
                  <p>
                    Sertifikasi kompetensi dan pelatihan yang telah diselesaikan. Klik sertifikat untuk melihat pratinjau penuh.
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
                            <img src={cert.imgUrl} alt={cert.title} loading="lazy" />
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
              )}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img className="background-image-right" src={colorSharp2} alt="bg" />

      <Modal
        show={Boolean(selectedCert)}
        onHide={() => setSelectedCert(null)}
        size="lg"
        centered
        className="project-detail-modal"
        dialogClassName="project-detail-dialog"
        contentClassName="project-detail-content"
        backdropClassName="project-detail-backdrop"
        aria-labelledby="cert-modal-title"
      >
        {selectedCert && (
          <>
            <div className="project-modal-header">
              <div className="cert-modal-heading">
                <h4 id="cert-modal-title">{selectedCert.title}</h4>
                <span>{selectedCert.issuer}</span>
              </div>
              <button
                type="button"
                className="project-modal-close"
                onClick={() => setSelectedCert(null)}
                aria-label="Tutup pratinjau sertifikat"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z" />
                </svg>
              </button>
            </div>
            <Modal.Body className="project-modal-body">
              <div className="cert-modal-preview">
                <img src={selectedCert.imgUrl} alt={selectedCert.title} />
              </div>
            </Modal.Body>
          </>
        )}
      </Modal>
    </section>
  );
};
