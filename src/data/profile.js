import linkedInIcon from "../assets/img/nav-icon1.svg";
import facebookIcon from "../assets/img/nav-icon2.svg";
import instagramIcon from "../assets/img/nav-icon3.svg";
import githubIcon from "../assets/img/github.png";
import profilePhoto from "../assets/img/dimas-profile.jpg";

export const PROFILE = {
  brand: "PortoDims",
  fullName: "Dimas Thaqif Attaulah",
  locationShort: "Jakarta, Indonesia",
  eyebrow: "Jakarta, Indonesia · Fullstack Developer & UI/UX Designer",
  roles: [
    "Fullstack Developer",
    "Frontend Engineer",
    "Android Developer",
    "UI/UX Designer",
  ],
  coreStack: [
    "Next.js",
    "TypeScript",
    "Java",
    "Laravel",
    "Vue",
    "React",
    "Kotlin",
    "Figma",
  ],
  cvUrl: "/CV_Dimas.pdf",
  cvDownloadName: "CV_Dimas_Thaqif.pdf",
  email: "dimasthaqif10@gmail.com",
  address:
    "Jl. Palmerah Utara No.82 1, RT.1/RW.6, Palmerah, Kec. Palmerah, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11480",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Jl.%20Palmerah%20Utara%20No.82%2C%20RT.1%2FRW.6%2C%20Palmerah%2C%20Kec.%20Palmerah%2C%20Kota%20Jakarta%20Barat%2C%20DKI%20Jakarta%2011480&t=&z=16&ie=UTF8&iwloc=&output=embed",
  mapTitle: "Google Map Palmerah Jakarta Barat",
  photo: profilePhoto,
  aboutParagraphs: [
    "Saya lulusan baru Studi Informatika di Universitas Ahmad Dahlan. Saya memiliki pengalaman dalam front-end, UI Design dan UX Research. Saya sangat antusias dalam mengembangkan keterampilan di bidang Web Development dan UI/UX Design. Saya memiliki kemampuan komunikasi yang baik dan mampu bekerja secara kolaboratif maupun mandiri. Selain itu, saya juga terbiasa memecahkan masalah secara kreatif dan analitis. Saya senang mengeksplorasi ide-ide baru melalui proyek pribadi untuk memperdalam pemahaman saya di bidang ini. Dengan semangat belajar yang tinggi, saya berkomitmen untuk terus mengembangkan kemampuan saya dan tumbuh sebagai seorang profesional di bidang UI/UX dan Web Development.",
    "Dalam setiap proyek, saya selalu berusaha untuk menyelaraskan kebutuhan pengguna dan tujuan bisnis melalui pendekatan yang berbasis riset. Saya juga senang mengeksplorasi ide-ide baru melalui proyek pribadi untuk memperdalam pemahaman dan kemampuan teknis saya. Dengan semangat belajar yang tinggi dan dedikasi yang kuat, saya berkomitmen untuk terus tumbuh sebagai seorang profesional yang adaptif, inovatif, dan siap menghadapi tantangan industri digital.",
  ],
  education: [
    {
      period: "2021 - 2025",
      institution: "Universitas Ahmad Dahlan",
      major: "Informatika",
      location: "Yogyakarta, Indonesia",
    },
    {
      period: "2018 - 2021",
      institution: "SMA Negeri 1 Karimun",
      major: "IPA",
      location: "Tanjung Balai Karimun, Kepulauan Riau",
    },
  ],
  socials: [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/dimasthaqifattaulah/",
      icon: linkedInIcon,
      isGithub: false,
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/dimas.attaulah",
      icon: facebookIcon,
      isGithub: false,
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/dimasthaqiff_/",
      icon: instagramIcon,
      isGithub: false,
    },
    {
      name: "GitHub",
      href: "https://github.com/DimasThaqif",
      icon: githubIcon,
      isGithub: true,
    },
  ],
};

export const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
];
