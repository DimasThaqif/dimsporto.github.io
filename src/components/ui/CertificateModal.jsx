import { Modal } from "react-bootstrap";

export const CertificateModal = ({ certificate, show, onHide }) => {
  if (!certificate) return null;

  return (
    <Modal
      show={show}
      onHide={onHide}
      size="lg"
      centered
      className="project-detail-modal"
      dialogClassName="project-detail-dialog"
      contentClassName="project-detail-content"
      backdropClassName="project-detail-backdrop"
      aria-labelledby="cert-modal-title"
    >
      <div className="project-modal-header">
        <div className="cert-modal-heading">
          <h4 id="cert-modal-title">{certificate.title}</h4>
          <span>{certificate.issuer}</span>
        </div>
        <button
          type="button"
          className="project-modal-close"
          onClick={onHide}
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
          <img src={certificate.imgUrl} alt={certificate.title} />
        </div>
      </Modal.Body>
    </Modal>
  );
};
