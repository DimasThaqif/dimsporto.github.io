import { useEffect } from "react";
import colorSharp from "../assets/img/color-sharp.png";
import AOS from "aos";
import "aos/dist/aos.css";

const SKILL_HIGHLIGHTS = [
  { value: "Fullstack & Mobile", label: "Web, Android & UI/UX" },
  { value: "11+ Proyek", label: "Produksi, Akademik & Freelance" },
  { value: "14 Sertifikasi", label: "BNSP, Bangkit, Dicoding & TBI" },
  { value: "IPK 3.69 / 4.00", label: "S1 Informatika UAD" },
];

const SKILL_CATEGORIES = [
  {
    id: "frontend",
    eyebrow: "01",
    title: "Frontend Development",
    summary:
      "Membangun antarmuka web modern yang responsif, modular, dan mudah dipelihara untuk dashboard maupun produk publik.",
    items: [
      "Next.js (App Router)",
      "TypeScript",
      "React.js",
      "Vue.js",
      "Inertia.js",
      "TanStack Query",
      "Tailwind CSS",
      "Bootstrap",
      "HTML5 & CSS3",
    ],
  },
  {
    id: "backend",
    eyebrow: "02",
    title: "Backend & Database",
    summary:
      "Merancang arsitektur server, manajemen data berskala besar, autentikasi berbasis peran (RBAC), serta integrasi API.",
    items: [
      "Java",
      "Laravel",
      "PHP Native",
      "REST API",
      "MySQL",
      "RBAC & Auth (Cookie/CSRF)",
      "Node.js",
      "Laravel Excel (CSV/XLSX)",
    ],
  },
  {
    id: "mobile",
    eyebrow: "03",
    title: "Mobile & Architecture",
    summary:
      "Mengembangkan aplikasi Android terstruktur dengan pola arsitektur bersih dan sinkronisasi data secara real-time.",
    items: [
      "Kotlin",
      "Android",
      "Jetpack Compose",
      "MVVM",
      "Clean Architecture",
      "Firebase",
      "i18n Localization",
    ],
  },
  {
    id: "uiux",
    eyebrow: "04",
    title: "UI/UX Design & Workflow",
    summary:
      "Menyelaraskan kebutuhan pengguna dan tujuan bisnis dari riset, wireframing, hingga prototipe interaktif dan kolaborasi tim.",
    items: [
      "Figma",
      "UX Research",
      "Wireframing",
      "Interactive Prototyping",
      "Design System",
      "Git & GitHub",
      "Clean Code",
    ],
  },
];

export const Skills = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
    });
  }, []);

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
        alt="Background"
      />
    </section>
  );
};
