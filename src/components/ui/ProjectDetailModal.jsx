import { useState, useEffect } from "react";
import { Modal } from "react-bootstrap";

export const ProjectDetailModal = ({ project, show, onHide }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project?.id, show]);

  if (!project) return null;

  const slides =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ src: project.imgUrl, caption: project.title }];

  const currentSlide = slides[activeIndex] || slides[0];
  const hasMultiple = slides.length > 1;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <Modal
      show={show}
      onHide={onHide}
      size="lg"
      centered
      scrollable
      className="project-detail-modal"
      dialogClassName="project-detail-dialog"
      contentClassName="project-detail-content"
      backdropClassName="project-detail-backdrop"
      aria-labelledby="project-detail-title"
    >
      <div className="project-modal-header">
        <div className="project-modal-badges">
          <span className="project-badge project-badge-category">
            {project.category}
          </span>
          {project.fromCV && (
            <span className="project-badge project-badge-cv">
              <svg
                width="13"
                height="13"
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
              </svg>
              Sesuai CV
            </span>
          )}
        </div>
        <button
          type="button"
          className="project-modal-close"
          onClick={onHide}
          aria-label="Tutup detail proyek"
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
        <div className="project-gallery">
          <div className="project-modal-preview">
            <img
              src={currentSlide.src}
              alt={currentSlide.caption || project.title}
            />
            {hasMultiple && (
              <>
                <button
                  type="button"
                  className="gallery-nav-btn gallery-nav-prev"
                  onClick={handlePrev}
                  aria-label="Gambar sebelumnya"
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="gallery-nav-btn gallery-nav-next"
                  onClick={handleNext}
                  aria-label="Gambar berikutnya"
                >
                  ›
                </button>
                <span className="gallery-counter">
                  {activeIndex + 1} / {slides.length}
                </span>
              </>
            )}
          </div>

          {currentSlide.caption && hasMultiple && (
            <p className="gallery-caption">{currentSlide.caption}</p>
          )}

          {hasMultiple && (
            <div className="gallery-thumbs" role="tablist" aria-label="Galeri tangkapan layar proyek">
              {slides.map((slide, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Tampilkan gambar ${idx + 1}: ${slide.caption || project.title}`}
                  className={`gallery-thumb-btn${
                    idx === activeIndex ? " active" : ""
                  }`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <img src={slide.src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="project-modal-heading">
          <h3 id="project-detail-title">{project.title}</h3>
          <p className="project-modal-client">{project.client}</p>
        </div>

        <div className="project-meta-grid">
          <div className="project-meta-item">
            <span className="project-meta-label">Peran</span>
            <span className="project-meta-value">{project.role}</span>
          </div>
          <div className="project-meta-item">
            <span className="project-meta-label">Periode / Tipe</span>
            <span className="project-meta-value">{project.period}</span>
          </div>
        </div>

        <div className="project-detail-section">
          <h4>Ringkasan Proyek</h4>
          <p className="project-summary-text">{project.summary}</p>
        </div>

        {project.highlights && project.highlights.length > 0 && (
          <div className="project-detail-section">
            <h4>
              {project.fromCV
                ? "Tanggung Jawab & Kontribusi (Sesuai CV)"
                : "Fitur & Cakupan Desain"}
            </h4>
            <ul className="project-highlights-list">
              {project.highlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {project.tools && project.tools.length > 0 && (
          <div className="project-detail-section">
            <h4>Teknologi &amp; Tools</h4>
            <div className="project-tools-list">
              {project.tools.map((tool, idx) => (
                <span key={idx} className="project-tool-tag">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        )}
      </Modal.Body>

      <div className="project-modal-footer">
        <button
          type="button"
          className="project-btn-secondary"
          onClick={onHide}
        >
          Tutup
        </button>
        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-btn-primary"
          >
            <span>{project.linkLabel || "Buka Proyek"}</span>
            <svg
              width="15"
              height="15"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5z"
              />
              <path
                fillRule="evenodd"
                d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0v-5z"
              />
            </svg>
          </a>
        ) : (
          <span className="project-no-link-note">
            Tautan eksternal belum tersedia
          </span>
        )}
      </div>
    </Modal>
  );
};
