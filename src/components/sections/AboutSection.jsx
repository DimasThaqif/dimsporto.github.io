import colorSharp from "../../assets/img/color-sharp.png";
import { PROFILE } from "../../data/profile";

export const AboutSection = () => {
  return (
    <section className="about-section text-white py-5 mb-5" id="about">
      <div className="container" data-aos="fade-up">
        <div className="row">
          <div className="col-12">
            <div className="about-bx text-center">
              <h2 className="mb-4" data-aos="zoom-in" data-aos-delay="100">
                About Me
              </h2>

              <div className="row align-items-center g-4 about-intro-row">
                <div
                  className="col-12 col-md-4 d-flex justify-content-center"
                  data-aos="zoom-in"
                  data-aos-delay="150"
                >
                  <div className="about-photo-frame">
                    <img
                      src={PROFILE.photo}
                      alt={PROFILE.fullName}
                      className="about-photo-img"
                    />
                  </div>
                </div>

                <div className="col-12 col-md-8">
                  {PROFILE.aboutParagraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className={`text-justify${
                        index === PROFILE.aboutParagraphs.length - 1
                          ? " mb-0"
                          : ""
                      }`}
                      data-aos="fade-up"
                      data-aos-delay={200 + index * 100}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <h2 className="my-5" data-aos="zoom-in-up" data-aos-delay="250">
                Education
              </h2>

              <div className="education-timeline">
                {PROFILE.education.map((edu, index) => (
                  <div
                    key={edu.institution}
                    className={`timeline-item text-start${
                      index < PROFILE.education.length - 1 ? " mb-5" : ""
                    }`}
                    data-aos="fade-right"
                    data-aos-delay={300 + index * 150}
                  >
                    <h4>
                      <strong>{edu.period}</strong>
                    </h4>
                    <h5 className="mb-1">{edu.institution}</h5>
                    <p className="mb-1">{edu.major}</p>
                    <p className="text-muted">{edu.location}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <img className="background-image-left" src={colorSharp} alt="" aria-hidden="true" />
    </section>
  );
};
