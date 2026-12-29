import { useState, useEffect } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import navIcon1 from '../assets/img/nav-icon1.svg';
import navIcon2 from '../assets/img/nav-icon2.svg';
import navIcon3 from '../assets/img/nav-icon3.svg';
import navIcon4 from '../assets/img/github.png';
import { HashLink } from 'react-router-hash-link';
import {
  BrowserRouter as Router
} from "react-router-dom";

export const NavBar = () => {

  const [activeLink, setActiveLink] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    }

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onUpdateActiveLink = (value) => {
    setActiveLink(value);
    setExpanded(false);
  }

  return (
    <Router>
      <Navbar
        expand="md"
        expanded={expanded}
        onToggle={(isOpen) => setExpanded(isOpen)}
        className={`${scrolled ? "scrolled" : ""}${expanded ? " menu-open" : ""}`}
      >
        <Container>
          {/* Logo Kiri: Tulisan PortoDims */}
          <Navbar.Brand href="#home" onClick={() => onUpdateActiveLink('home')}>
            <strong className="brand-title">PortoDims</strong>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav">
            <span className="navbar-toggler-icon"></span>
          </Navbar.Toggle>

          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#home" className={activeLink === 'home' ? 'active navbar-link' : 'navbar-link'} onClick={() => onUpdateActiveLink('home')}>Home</Nav.Link>
              <Nav.Link href="#about" className={activeLink === 'about' ? 'active navbar-link' : 'navbar-link'} onClick={() => onUpdateActiveLink('about')}>About</Nav.Link>
              <Nav.Link href="#skills" className={activeLink === 'skills' ? 'active navbar-link' : 'navbar-link'} onClick={() => onUpdateActiveLink('skills')}>Skills</Nav.Link>
              <Nav.Link href="#projects" className={activeLink === 'projects' ? 'active navbar-link' : 'navbar-link'} onClick={() => onUpdateActiveLink('projects')}>Projects</Nav.Link>
            </Nav>
            <span className="navbar-text">
              <div className="social-icon">
                <a href="https://www.linkedin.com/in/dimasthaqifattaulah/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><img src={navIcon1} alt="LinkedIn" /></a>
                <a href="https://www.facebook.com/dimas.attaulah" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><img src={navIcon2} alt="Facebook" /></a>
                <a href="https://www.instagram.com/dimasthaqiff_/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><img src={navIcon3} alt="Instagram" /></a>
                <a href="https://github.com/DimasThaqif" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><img src={navIcon4} alt="GitHub" className="social-github-icon" /></a>
              </div>
              <HashLink to='#connect' className="navbar-connect-link" onClick={() => setExpanded(false)}>
                <button className="vvd"><span>Let’s Connect</span></button>
              </HashLink>
            </span>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </Router>
  )
}
