import colorSharp from "../../assets/img/color-sharp.png";
import { SKILL_HIGHLIGHTS, SKILL_CATEGORIES } from "../../data/skills";

export const SkillsSection = () => {
  return (
    <section className="skill text-white" id="skills">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="skill-bx" data-aos="fade-up">
              <div className="skill-header">
                <h2>Skills &amp; Expertise</h2>
                <p className="skill-intro">
                  Lulusan S1 Informatika dengan pengalaman membangun aplikasi{" "}
                  <strong>Fullstack Web</strong>,{" "}
                  <strong>Mobile Android</strong>, dan{" "}
                  <strong>UI/UX Design</strong> — berfokus pada arsitektur kode
                  yang rapi, integrasi sistem, dan pengalaman pengguna yang
                  intuitif.
                </p>
              </div>

              <div className="skill-highlights" aria-label="Ringkasan pencapaian">
                {SKILL_HIGHLIGHTS.map((item) => (
                  <div key={item.label} className="skill-highlight-item">
                    <span className="skill-highlight-value">{item.value}</span>
                    <span className="skill-highlight-label">{item.label}</span>
                  </div>
                ))}
              </div>

              <div className="skill-categories-grid">
                {SKILL_CATEGORIES.map((category, index) => (
                  <article
                    key={category.id}
                    className="skill-category-card"
                    data-aos="fade-up"
                    data-aos-delay={index * 80}
                  >
                    <div className="skill-category-top">
                      <span className="skill-category-num">
                        {category.eyebrow}
                      </span>
                      <h3>{category.title}</h3>
                    </div>
                    <p className="skill-category-summary">{category.summary}</p>
                    <ul className="skill-tags-list">
                      {category.items.map((tech) => (
                        <li key={tech} className="skill-tag">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <img
        className="background-image-left"
        src={colorSharp}
        alt=""
        aria-hidden="true"
      />
    </section>
  );
};
