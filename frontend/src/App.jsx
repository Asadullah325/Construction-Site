
import { useState } from 'react'
import {
  FaArrowRight,
  FaBars,
  FaBuilding,
  FaChevronRight,
  FaHardHat,
  FaPlay,
  FaRulerCombined,
  FaShieldAlt,
  FaTimes,
} from 'react-icons/fa'

const projects = [
  {
    title: 'Riverside Residences',
    type: 'Residential',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'The Meridian Offices',
    type: 'Commercial',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Northbridge Plaza',
    type: 'Mixed Use',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85',
  },
]

const services = [
  {
    icon: FaBuilding,
    number: '01',
    title: 'Commercial Construction',
    text: 'Purpose-built workplaces and commercial facilities delivered with precision and care.',
  },
  {
    icon: FaHardHat,
    number: '02',
    title: 'Residential Development',
    text: 'High-quality homes and residential communities designed around the way people live.',
  },
  {
    icon: FaRulerCombined,
    number: '03',
    title: 'Renovation & Restoration',
    text: 'Thoughtful upgrades that improve performance while respecting original character.',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Asim Building home">
          <span className="brand-mark"><span /></span>
          <span>
            <strong>ASIM</strong>
            <small>BUILDING</small>
          </span>
        </a>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>

        <a className="header-cta" href="#contact">
          Start a project <FaArrowRight />
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-image" role="img" aria-label="Modern construction project">
            <div className="hero-shade" />
            <div className="hero-content">
              <p className="eyebrow"><span /> Building with purpose</p>
              <h1>We build spaces<br />that <em>last.</em></h1>
              <p className="hero-copy">
                From first sketch to final handover, we bring expertise,
                integrity and lasting craftsmanship to every project.
              </p>
              <div className="hero-actions">
                <a className="primary-button" href="#projects">
                  Explore our work <FaArrowRight />
                </a>
                <a className="play-link" href="#about">
                  <span><FaPlay /></span>
                  About our company
                </a>
              </div>
            </div>
            <div className="project-stamp">
              <strong>25+</strong>
              <span>Years of<br />experience</span>
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Company highlights">
          <div><strong>250+</strong><span>Projects completed</span></div>
          <div><strong>98%</strong><span>On-time delivery</span></div>
          <div><strong>40+</strong><span>Expert professionals</span></div>
          <div><strong>12</strong><span>Industry awards</span></div>
        </section>

        <section className="about section" id="about">
          <div className="about-heading">
            <p className="section-label">About us</p>
            <h2>Building trust,<br /><em>one project at a time.</em></h2>
          </div>
          <div className="about-copy">
            <p>
              ASIM Building is a full-service construction company committed
              to quality, transparency and dependable delivery.
            </p>
            <p>
              We work closely with clients, architects and partners to create
              spaces that perform beautifully for generations.
            </p>
            <a className="text-link" href="#contact">More about us <FaChevronRight /></a>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-heading">
            <div>
              <p className="section-label">What we do</p>
              <h2>Expertise across every <em>stage.</em></h2>
            </div>
            <a className="text-link" href="#contact">View all services <FaChevronRight /></a>
          </div>
          <div className="service-grid">
            {services.map(({ icon: Icon, number, title, text }) => (
              <article className="service-card" key={title}>
                <div className="service-top">
                  <Icon />
                  <span>{number}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <a href="#contact" aria-label={`Learn about ${title}`}>
                  <FaArrowRight />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-heading">
            <div>
              <p className="section-label">Selected work</p>
              <h2>Projects that speak <em>for themselves.</em></h2>
            </div>
            <a className="text-link" href="#contact">View all projects <FaChevronRight /></a>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div>
                    <span>{project.type}</span>
                    <h3>{project.title}</h3>
                  </div>
                  <a href="#contact" aria-label={`View ${project.title}`}>
                    <FaArrowRight />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact">
          <div>
            <p className="section-label">Start a conversation</p>
            <h2>Have a project<br />in <em>mind?</em></h2>
          </div>
          <div className="contact-action">
            <p>Let’s discuss how we can bring it to life.</p>
            <a className="primary-button" href="mailto:hello@asimbuilding.com">
              Talk to our team <FaArrowRight />
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark"><span /></span>
          <span><strong>ASIM</strong><small>BUILDING</small></span>
        </a>
        <p>© 2026 ASIM Building. Built to last.</p>
        <div className="footer-security"><FaShieldAlt /> Licensed & insured</div>
      </footer>
    </div>
  )
}

export default App