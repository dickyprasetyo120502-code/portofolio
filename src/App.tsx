import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  BarChart2,
  Clock,
  Code2,
  Database,
  Download,
  FileCode2,
  Folder,
  GitBranch,
  Github,
  Globe,
  Layers,
  LayoutGrid,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Palette,
  Route,
  Server,
  Sun,
  Table2,
  Terminal,
  Users,
  Webhook,
  Wind,
  Zap,
} from 'lucide-react';
import { PORTFOLIO_DATA } from './data/portfolio';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const ADDITIONAL_ICONS = [Zap, Users, Clock, LayoutGrid, Folder, BarChart2];

const SKILL_ICONS: Record<string, typeof Code2> = {
  HTML: Code2,
  CSS: Palette,
  JavaScript: FileCode2,
  TypeScript: FileCode2,
  'React.js': Layers,
  'Next.js': Globe,
  'Tailwind CSS': Wind,
  'Node.js': Server,
  'Express.js': Route,
  'REST API': Webhook,
  PostgreSQL: Database,
  'Prisma ORM': Table2,
  Supabase: Zap,
  Git: GitBranch,
  GitHub: Github,
  'VS Code': Terminal,
};

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 120;
      const sections = document.querySelectorAll<HTMLElement>('section[id]');
      sections.forEach((sec) => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');
        if (id && scrollPos >= top && scrollPos < top + height) {
          setActiveSection(id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const markImgError = (key: string) => {
    setImgErrors((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <>
      {/* ================= HEADER / NAVBAR ================= */}
      <header className="navbar" id="top">
        <div className="container navbar-inner">
          <a href="#home" className="brand">
            <span className="brand-text">{PORTFOLIO_DATA.brand}</span>
            <span className="brand-divider" aria-hidden="true" />
          </a>

          <nav
            className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}
            aria-label="Main Navigation"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              className="theme-toggle"
              type="button"
              aria-label="Toggle dark mode"
              title="Toggle dark/light mode"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            <button
              className="mobile-menu-btn"
              type="button"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((o) => !o)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* ================= HERO SECTION ================= */}
        <section id="home" className="hero">
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="eyebrow">
                <span>{PORTFOLIO_DATA.hero.eyebrow}</span>
                <span className="eyebrow-line" />
              </div>

              <h1 className="hero-title">
                Building Digital
                <br />
                Experiences
                <br />
                Through <span className="accent-blue">Code.</span>
              </h1>

              <p className="hero-subtitle">{PORTFOLIO_DATA.hero.subtitle}</p>

              <div className="hero-meta">
                <span className="meta-item">
                  <MapPin size={15} />
                  {PORTFOLIO_DATA.hero.location}
                </span>
                <span className="meta-item">
                  <span className="status-dot" />
                  {PORTFOLIO_DATA.hero.status}
                </span>
              </div>

              <div className="hero-cta">
                <a href="#projects" className="btn btn-primary">
                  Explore My Work
                  <ArrowRight size={16} />
                </a>
                <a
                  href={PORTFOLIO_DATA.hero.cvUrl}
                  download
                  className="btn btn-outline"
                >
                  Download CV
                  <Download size={16} />
                </a>
              </div>

              <a href="#about" className="scroll-indicator">
                <span className="mouse-icon">
                  <span className="mouse-wheel" />
                </span>
                <span>Scroll to explore</span>
              </a>
            </div>

            <div className="hero-visual">
              <div className="hero-photo-wrapper">
                <div className="navy-backdrop" aria-hidden="true" />
                <div className="blue-square-top" aria-hidden="true" />
                <img
                  src={PORTFOLIO_DATA.hero.profileImage}
                  alt="Dicky Prasetyo"
                  className={`hero-photo ${imgErrors.profile ? 'img-fallback' : ''}`}
                  onError={() => markImgError('profile')}
                />
                <div className="hero-role-badge">
                  <span>
                    Junior
                    <br />
                    Full Stack
                    <br />
                    Developer
                  </span>
                  <span className="role-line" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= ABOUT & TECHNICAL SKILLS ================= */}
        <section id="about" className="about-skills section reveal">
          <div className="container">
            <div className="about-skills-grid">
              <div className="about-image-col">
                <div className="about-image-frame">
                  <img
                    src={PORTFOLIO_DATA.about.workspaceImage}
                    alt="Developer Workspace"
                    className={`about-image ${imgErrors.workspace ? 'img-fallback' : ''}`}
                    onError={() => markImgError('workspace')}
                  />
                  <span className="blue-square-bottom" aria-hidden="true" />
                </div>
              </div>

              <div className="about-text-col">
                <div className="eyebrow">
                  <span>ABOUT ME</span>
                  <span className="eyebrow-line" />
                </div>
                <h2 className="section-title">
                  A Little
                  <br />
                  About <span className="accent-blue">Me.</span>
                </h2>
                <div className="about-paragraphs">
                  {PORTFOLIO_DATA.about.paragraphs.map((text, idx) => (
                    <p key={idx}>{text}</p>
                  ))}
                </div>
              </div>

              <div id="skills" className="skills-col">
                <div className="eyebrow">
                  <span>TECHNICAL SKILLS</span>
                  <span className="eyebrow-line" />
                </div>

                <div className="skills-cards-grid">
                  {PORTFOLIO_DATA.technicalSkills.map((group) => (
                    <div key={group.category} className="skill-card">
                      <div className="skill-card-header">{group.category}</div>
                      <ul className="skill-list">
                        {group.items.map((item) => {
                          const SkillIcon = SKILL_ICONS[item] || Code2;
                          return (
                            <li key={item}>
                              <SkillIcon size={14} className="skill-icon" />
                              {item}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="additional-skills-bar">
              <div className="additional-label">ADDITIONAL SKILLS</div>
              <div className="additional-divider" aria-hidden="true" />
              <div className="additional-items">
                {PORTFOLIO_DATA.additionalSkills.map((skill, idx) => {
                  const Icon = ADDITIONAL_ICONS[idx] || Zap;
                  return (
                    <div key={skill} className="additional-item">
                      <Icon size={18} />
                      <span>{skill}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ================= FEATURED PROJECTS ================= */}
        <section id="projects" className="projects section reveal">
          <div className="container">
            <div className="section-header-row">
              <div className="eyebrow">
                <span>FEATURED PROJECTS</span>
                <span className="eyebrow-line" />
              </div>
              <a
                href={PORTFOLIO_DATA.allProjectsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="view-all-link"
              >
                View All Projects
                <ArrowRight size={14} />
              </a>
            </div>

            <div className="projects-grid">
              {PORTFOLIO_DATA.projects.map((project, idx) => (
                <article key={project.title} className="project-card">
                  <div className="project-thumb">
                    <img
                      src={project.image}
                      alt={project.title}
                      className={imgErrors[`proj-${idx}`] ? 'img-fallback' : ''}
                      onError={() => markImgError(`proj-${idx}`)}
                    />
                  </div>
                  <div className="project-body">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-desc">{project.description}</p>
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="project-links">
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link primary"
                      >
                        View Details
                        <ArrowRight size={13} />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        <Github size={13} />
                        GitHub
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= EXPERIENCE, EDUCATION & CONTACT ================= */}
        <section id="experience" className="experience-contact section reveal">
          <div className="container">
            <div className="exp-grid">
              <div className="exp-col">
                <div className="eyebrow">
                  <span>WORK EXPERIENCE</span>
                  <span className="eyebrow-line" />
                </div>
                <div className="timeline">
                  {PORTFOLIO_DATA.workExperience.map((item) => (
                    <div key={item.title} className="timeline-item">
                      <span className="timeline-dot" />
                      <h4>{item.title}</h4>
                      <p className="timeline-date">{item.date}</p>
                      {item.role && <p className="timeline-role">{item.role}</p>}
                    </div>
                  ))}
                </div>
              </div>

              <div className="exp-col">
                <div className="eyebrow">
                  <span>INTERNSHIP</span>
                  <span className="eyebrow-line" />
                </div>
                <div className="timeline">
                  {PORTFOLIO_DATA.internship.map((item) => (
                    <div key={item.title} className="timeline-item">
                      <span className="timeline-dot" />
                      <h4>{item.title}</h4>
                      <p className="timeline-date">{item.date}</p>
                      {item.role && <p className="timeline-role">{item.role}</p>}
                      {item.bullets && (
                        <ul className="intern-list">
                          {item.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="exp-col">
                <div className="eyebrow">
                  <span>EDUCATION</span>
                  <span className="eyebrow-line" />
                </div>
                <div className="timeline">
                  {PORTFOLIO_DATA.education.map((item) => (
                    <div key={item.title} className="timeline-item">
                      <span className="timeline-dot" />
                      <h4>{item.title}</h4>
                      {item.role && <p className="timeline-role">{item.role}</p>}
                      <p className="timeline-date">{item.date}</p>
                      {item.bullets?.map((b) => (
                        <p key={b} className="timeline-role">
                          {b}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div id="contact" className="contact-cta-col">
                <h2 className="cta-title">
                  Let's Build
                  <br />
                  Something
                  <br />
                  <span className="accent-blue">Together.</span>
                </h2>
                <p className="cta-desc">
                  Have a project, opportunity, or collaboration in mind? Feel free to get in touch.
                </p>
                <div className="cta-buttons">
                  <a
                    href={PORTFOLIO_DATA.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <MessageCircle size={16} />
                    WhatsApp
                  </a>
                  <a href={PORTFOLIO_DATA.contact.emailUrl} className="btn btn-outline">
                    <Mail size={16} />
                    Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <div className="footer-logo">{PORTFOLIO_DATA.brand}</div>
            <div className="footer-role">{PORTFOLIO_DATA.roleTitle}</div>
          </div>

          <div className="footer-socials">
            <a
              href={PORTFOLIO_DATA.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              <Github size={15} />
              GitHub
            </a>
            <a
              href={PORTFOLIO_DATA.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              <Linkedin size={15} />
              LinkedIn
            </a>
            <a
              href={PORTFOLIO_DATA.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              <MessageCircle size={15} />
              WhatsApp
            </a>
          </div>

          <div className="footer-right">
            <span className="footer-divider" aria-hidden="true" />
            <span className="copyright">© 2026 Dicky Prasetyo. All rights reserved.</span>
            <button
              className="scroll-top-btn"
              type="button"
              aria-label="Scroll to top"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
