# PortoDims — Personal Portfolio

Personal portfolio website for **Dimas Thaqif Attaulah** (Fullstack Developer & UI/UX Designer), built with React and deployed on Vercel.

Live site: [https://portodims.vercel.app](https://portodims.vercel.app)

## Features

- **Hero Section**: Value proposition, dynamic role typing effect, direct CV download, and core tech stack overview.
- **About & Education**: Personal profile, bio, and education timeline.
- **Skills & Expertise**: Categorized technical competencies (Frontend, Backend & Database, Mobile & Architecture, UI/UX & Workflow) aligned with real-world experience.
- **Interactive Project Showcases**: Separate UI/UX Design and Programming sections with detail modals highlighting role, timeline, CV-aligned contributions, tech stack, and external links.
- **Certificates Gallery**: 14 verified certificates (BNSP, Bangkit Academy, The British Institute, Dicoding) with expandable view and full-size preview modal.
- **Contact & Location**: EmailJS-powered contact form and embedded Google Maps location.

## Project Structure

```text
src/
├── assets/
│   ├── font/                 # Custom Centra font files
│   └── img/                  # Active project, profile, skill, and certificate images
├── components/
│   ├── layout/               # Navbar, Footer
│   ├── sections/             # Hero, About, Skills, ProjectSection, Certificates, TechStack, Contact
│   └── ui/                   # ProjectCard, ProjectDetailModal, CertificateModal
├── data/                     # Centralized content modules (profile, skills, projects, certificates)
├── styles/                   # Modular CSS (base, layout, sections, modals)
├── App.js                    # Root Router, single AOS initialization, page composition
└── index.js
```

## Tech Stack

- **Framework**: React 18 (Create React App)
- **UI & Styling**: React Bootstrap, Bootstrap 5, modular custom CSS, AOS animations
- **Routing & Contact**: React Router DOM, React Router Hash Link, EmailJS
- **Deployment**: Vercel

## Local Development

```bash
npm install
npm start
```

### Production Build

```bash
npm run build
```
