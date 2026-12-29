import { Col } from "react-bootstrap";

export const ProjectCard = ({
  title,
  description,
  imgUrl,
  link,
  aosAnimation,
  aosDelay,
  onSelect,
  fromCV,
}) => {
  const isInteractive = typeof onSelect === "function";

  const handleKeyDown = (event) => {
    if (!isInteractive) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect();
    }
  };

  return (
    <Col
      size={12}
      sm={6}
      md={4}
      className="d-flex justify-content-center mb-4"
      data-aos={aosAnimation}
      data-aos-delay={aosDelay}
    >
      <div
        className={`project-card-wrapper hover-effect${
          isInteractive ? " project-card-clickable" : ""
        }`}
        onClick={isInteractive ? onSelect : undefined}
        onKeyDown={isInteractive ? handleKeyDown : undefined}
        role={isInteractive ? "button" : undefined}
        tabIndex={isInteractive ? 0 : undefined}
        aria-label={
          isInteractive
            ? `Lihat detail proyek ${title || description}`
            : undefined
        }
      >
        {isInteractive ? (
          <div className="proj-imgbx">
            <img src={imgUrl} alt={title || description} />
            <div className="proj-txtx">
              <span className="proj-detail-pill">Lihat Detail</span>
            </div>
          </div>
        ) : link ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none", color: "inherit", width: "100%" }}
          >
            <div className="proj-imgbx">
              <img src={imgUrl} alt={title || description} />
            </div>
          </a>
        ) : (
          <div className="proj-imgbx">
            <img src={imgUrl} alt={title || description} />
          </div>
        )}
        <div className="proj-description">
          {title && <h4>{title}</h4>}
          <p>{description}</p>
          {isInteractive && (
            <div className="proj-card-meta">
              {fromCV && <span className="proj-cv-tag">Pengalaman di CV</span>}
              <span className="proj-mobile-cta">Lihat detail →</span>
            </div>
          )}
        </div>
      </div>
    </Col>
  );
};

