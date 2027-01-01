import { useState, useEffect } from "react";
import { Navbar as BsNavbar, Nav, Container } from "react-bootstrap";
import { HashLink } from "react-router-hash-link";
import { PROFILE, NAV_LINKS } from "../../data/profile";

export const Navbar = () => {
  const [activeLink, setActiveLink] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (id) => {
    setActiveLink(id);
    setExpanded(false);
  };

  return (
    <BsNavbar
      expand="md"
      expanded={expanded}
      onToggle={(isOpen) => setExpanded(isOpen)}
      className={`${scrolled ? "scrolled" : ""}${expanded ? " menu-open" : ""}`}
    >
      <Container>
        <BsNavbar.Brand href="#home" onClick={() => handleNavClick("home")}>
          <strong className="brand-title">{PROFILE.brand}</strong>
        </BsNavbar.Brand>

        <BsNavbar.Toggle aria-controls="basic-navbar-nav">
          <span className="navbar-toggler-icon" />
        </BsNavbar.Toggle>

        <BsNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {NAV_LINKS.map((item) => (
              <Nav.Link
                key={item.id}
                href={item.href}
                className={
                  activeLink === item.id ? "active navbar-link" : "navbar-link"
                }
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </Nav.Link>
            ))}
          </Nav>
          <span className="navbar-text">
            <div className="social-icon">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  <img
                    src={social.icon}
                    alt={social.name}
                    className={social.isGithub ? "social-github-icon" : undefined}
                  />
                </a>
              ))}
            </div>
            <HashLink
              to="#connect"
              className="navbar-connect-link"
              onClick={() => setExpanded(false)}
            >
              <button type="button" className="vvd">
                <span>Let’s Connect</span>
              </button>
            </HashLink>
          </span>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
};
