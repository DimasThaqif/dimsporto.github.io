import htmlLogo from "../assets/img/html.png";
import cssLogo from "../assets/img/css.png";
import jsLogo from "../assets/img/JavaScript.png";
import reactLogo from "../assets/img/react.svg";
import kotlinLogo from "../assets/img/kotlin.png";
import tailwindLogo from "../assets/img/tailwind.png";
import pythonLogo from "../assets/img/python.png";
import nodeLogo from "../assets/img/nodejs.png";
import vueLogo from "../assets/img/vue.png";

export const SKILL_HIGHLIGHTS = [
  { value: "Fullstack & Mobile", label: "Web, Android & UI/UX" },
  { value: "11+ Proyek", label: "Produksi, Akademik & Freelance" },
  { value: "14 Sertifikasi", label: "BNSP, Bangkit, Dicoding & TBI" },
  { value: "IPK 3.69 / 4.00", label: "S1 Informatika UAD" },
];

export const SKILL_CATEGORIES = [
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

export const TECH_STACK_LOGOS = [
  { name: "HTML", img: htmlLogo },
  { name: "CSS", img: cssLogo },
  { name: "JavaScript", img: jsLogo },
  { name: "React JS", img: reactLogo },
  { name: "Kotlin", img: kotlinLogo },
  { name: "Tailwind", img: tailwindLogo },
  { name: "Python", img: pythonLogo },
  { name: "Node JS", img: nodeLogo },
  { name: "Vue JS", img: vueLogo },
];
