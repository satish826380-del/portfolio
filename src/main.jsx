import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import profileImage from "../WhatsApp Image 2026-03-20 at 11.09.12 AM.jpeg";
import bookBazaarPreview from "../Screenshot 2026-03-20 124743.png";

const navItems = [
  { label: "Work", href: "#projects", id: "projects" },
  { label: "Stack", href: "#stack", id: "stack" },
  { label: "About", href: "#about", id: "about" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const metrics = [
  { value: "2+", label: "Projects Shipped" },
  { value: "3+", label: "AI Tools Mastered" },
  { value: "100%", label: "Vibe-coded" },
];

const stackGroups = [
  { category: "AI Agents", items: ["Claude Code", "Cursor", "Lovable", "Bolt"] },
  { category: "Frontend", items: ["React", "TailwindCSS", "Vite", "TypeScript"] },
  { category: "Backend / DB", items: ["Supabase", "PostgreSQL", "Supabase Storage"] },
  { category: "Deployment", items: ["Vercel", "Hostinger", "GitHub"] },
  { category: "Payments", items: ["Razorpay"] },
  { category: "Domain", items: ["bookbazar.store"] },
];

const projects = [
  {
    title: "BookBazaar",
    subtitle: "P2P Used Book Marketplace for Indian Students",
    description:
      "A practical marketplace focused on helping students buy and sell used books with local-first flows and Razorpay-powered transactions.",
    status: ["Live", "Full Stack"],
    stack: "React · Supabase · Razorpay · Vercel",
    primaryLink: "https://bookbazar.store",
    secondaryLink: "https://github.com/",
    accent: "cyan",
    image: bookBazaarPreview,
  },
  {
    title: "FreshDoor",
    subtitle: "Farm-to-Consumer Vegetable Delivery App",
    description:
      "An in-progress delivery product exploring realtime ordering, local routing, and crisp UX for fresh produce logistics.",
    status: ["In Progress", "Realtime"],
    stack: "React · Supabase Realtime · Leaflet.js",
    primaryLink: "#contact",
    secondaryLink: "https://github.com/",
    accent: "amber",
    image: null,
  },
];

const services = [
  {
    title: "Agentic AI Apps",
    body: "I build apps where AI does the heavy lifting with agents, automation, and intelligent workflows powered by Claude.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="6" cy="12" r="2" />
        <circle cx="12" cy="6" r="2" />
        <circle cx="18" cy="14" r="2" />
        <path d="M7.8 10.8 10.2 7.2M13.8 7.3 16.2 12.7M8 12h8" />
      </svg>
    ),
  },
  {
    title: "Rapid MVP Delivery",
    body: "From idea to deployed product using vibe coding, shipping full-stack apps in days instead of dragging them into weeks.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13 2 5 14h5l-1 8 8-12h-5l1-8Z" />
      </svg>
    ),
  },
  {
    title: "Full-Stack Products",
    body: "Auth, database, payments, storage, and deployment wired into complete products instead of surface-level frontend demos.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 7h14M5 12h14M5 17h14" />
        <rect x="4" y="5" width="16" height="4" rx="1.5" />
        <rect x="4" y="10" width="16" height="4" rx="1.5" />
        <rect x="4" y="15" width="16" height="4" rx="1.5" />
      </svg>
    ),
  },
];

const marqueeItems = [
  "React",
  "Supabase",
  "Claude Code",
  "Vercel",
  "TailwindCSS",
  "Lovable",
  "Razorpay",
  "Bolt",
  "Cursor",
  "PostgreSQL",
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.5 2.87 8.31 6.84 9.66.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .08 1.54 1.05 1.54 1.05.9 1.57 2.35 1.12 2.92.85.09-.67.35-1.12.64-1.38-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.35 9.35 0 0 1 12 6.84c.85 0 1.7.12 2.5.36 1.9-1.33 2.74-1.05 2.74-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.8 0 .27.18.59.69.49A10.25 10.25 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z" />
      </svg>
    ),
  },
  {
    label: "Fiverr",
    href: "https://www.fiverr.com/satish_8788",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.6 5.2a1.6 1.6 0 1 1 3.2 0 1.6 1.6 0 0 1-3.2 0ZM6 9h2.1v9H12V9h2.6V6.2H12V5.4c0-.8.5-1.2 1.3-1.2h1.3V1h-2.1C9.9 1 8.1 2.7 8.1 5.4v.8H6V9Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A1.97 1.97 0 1 0 5.3 6.94 1.97 1.97 0 0 0 5.25 3ZM20 12.85c0-3.04-1.62-4.45-3.78-4.45-1.74 0-2.52.96-2.95 1.63V8.5H9.9c.05 1.01 0 11.5 0 11.5h3.37v-6.42c0-.34.02-.69.12-.94.27-.69.88-1.41 1.9-1.41 1.34 0 1.88 1.03 1.88 2.53V20H20v-7.15Z" />
      </svg>
    ),
  },
];

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("projects");

  useReveal();

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const headlineLines = useMemo(
    () => [
      { text: "Building Products", accent: false },
      { text: "Powered by AI.", accent: true },
    ],
    []
  );

  const renderNavLinks = (mobile = false) =>
    navItems.map((item) => (
      <a
        key={item.id}
        href={item.href}
        className={`nav-link ${activeSection === item.id ? "active" : ""} ${mobile ? "mobile" : ""}`}
        onClick={() => setMenuOpen(false)}
      >
        {item.label}
      </a>
    ));

  return (
    <>
      <style>{styles}</style>
      <div className="app-shell">
        <div className="page-noise" aria-hidden="true" />
        <div className="page-grid" aria-hidden="true" />
        <header className="site-header">
          <nav className="nav-wrap">
            <a className="brand-mark" href="#top" aria-label="Satish home">
              <span className="brand-bracket">[</span>
              <span className="brand-letter">S</span>
              <span className="brand-bracket">]</span>
            </a>
            <div className="nav-center">{renderNavLinks()}</div>
            <div className="nav-actions">
              <div className="availability-badge">
                <span className="status-dot" />
                <span>Open to Work</span>
              </div>
              <a className="button button-primary" href="https://www.fiverr.com/satish_8788">
                Hire Me <span aria-hidden="true">→</span>
              </a>
              <button
                className="menu-toggle"
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
              >
                <span />
                <span />
              </button>
            </div>
          </nav>
          <div className={`mobile-drawer ${menuOpen ? "open" : ""}`}>
            <div className="mobile-links">{renderNavLinks(true)}</div>
            <a className="button button-primary mobile-cta" href="https://www.fiverr.com/satish_8788">
              Hire Me <span aria-hidden="true">→</span>
            </a>
          </div>
        </header>

        <main id="top">
          <section className="hero-section">
            <div className="hero-glow" aria-hidden="true" />
            <div className="hero-inner">
              <div className="eyebrow-pill hero-pill">AI-Assisted Developer</div>
              <h1 className="hero-title" aria-label="Building Products Powered by AI.">
                {headlineLines.map((item, index) => (
                  <span
                    key={item.text}
                    className={`hero-line ${item.accent ? "accent" : ""}`}
                    style={{ "--line-delay": `${500 + index * 1500}ms` }}
                  >
                    {item.text}
                  </span>
                ))}
              </h1>
              <p className="hero-copy">
                I orchestrate AI agents to ship full-stack products fast. Lovable, Cursor,
                Claude Code, and Bolt are built directly into how I work.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  View Work <span aria-hidden="true">→</span>
                </a>
                <a className="button button-ghost" href="#contact">
                  Let&apos;s Talk
                </a>
              </div>
              <div className="metrics-row">
                {metrics.map((item) => (
                  <div className="metric" key={item.label}>
                    <span className="metric-value">{item.value}</span>
                    <span className="metric-label">{item.label}</span>
                  </div>
                ))}
              </div>
              <div className="scroll-indicator" aria-hidden="true">
                <span>↓</span>
              </div>
            </div>
          </section>

          <section className="marquee-section" aria-label="Technology marquee">
            <div className="marquee-track">
              {[0, 1].map((group) => (
                <div className="marquee-group" key={group}>
                  {marqueeItems.map((item, index) => (
                    <span className="marquee-item" key={`${group}-${item}-${index}`}>
                      {item}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </section>

          <section className="section-block about-section" id="about" data-reveal>
            <div className="section-heading">
              <span className="section-rule" />
              <span className="section-label">// About</span>
            </div>
            <div className="about-grid">
              <div className="about-copy">
                <h2>I Build Fast. With AI.</h2>
                <p>
                  I&apos;m a freelance full-stack developer who treats AI as a core
                  collaborator, not just a tool. Using Claude Code, Cursor, and Lovable,
                  I can turn a product idea into a deployed, working application in days.
                  My specialty is building practical software for real Indian market
                  problems.
                </p>
                <div className="about-highlights">
                  <div className="about-highlight-card">
                    <span className="about-highlight-label">Ship Speed</span>
                    <strong>Days, not weeks</strong>
                  </div>
                  <div className="about-highlight-card">
                    <span className="about-highlight-label">Focus</span>
                    <strong>Freelance-ready AI products</strong>
                  </div>
                </div>
                <div className="pill-row">
                  <span className="tech-pill">Fast Execution</span>
                  <span className="tech-pill">AI-Native</span>
                  <span className="tech-pill">Indian Market</span>
                </div>
                <div className="social-row">
                  {socialLinks.map((item) => (
                    <a key={item.label} href={item.href} aria-label={item.label} className="social-link">
                      {item.icon}
                    </a>
                  ))}
                </div>
              </div>
              <aside className="identity-card">
                <div className="identity-photo-panel">
                  <img className="identity-photo" src={profileImage} alt="Satish portrait" />
                </div>
                <div className="identity-top">
                  <div>
                    <h3>Satish</h3>
                    <p>Agentic AI Developer</p>
                  </div>
                </div>
                <div className="availability-inline">
                  <span className="status-dot" />
                  <span>Available for Freelance</span>
                </div>
                <div className="card-divider" />
                <dl className="detail-list">
                  <div>
                    <dt>Location</dt>
                    <dd>India</dd>
                  </div>
                  <div>
                    <dt>Platform</dt>
                    <dd>Fiverr @satish_8788</dd>
                  </div>
                  <div>
                    <dt>Focus</dt>
                    <dd>Full-stack · AI Apps</dd>
                  </div>
                  <div>
                    <dt>University</dt>
                    <dd>S.N.B.P. College, Pune</dd>
                  </div>
                </dl>
              </aside>
            </div>
          </section>

          <section className="section-block stack-section" id="stack" data-reveal>
            <div className="section-heading">
              <span className="section-rule" />
              <span className="section-label">// Tools &amp; Stack</span>
            </div>
            <div className="section-intro">
              <h2>My AI-Native Toolkit</h2>
            </div>
            <p className="stack-copy">
              I use a lean stack built for speed, iteration, and shipping practical products
              without dragging the process down.
            </p>
            <div className="stack-grid">
              {stackGroups.map((group, index) => (
                <article className="stack-row" key={group.category} style={{ transitionDelay: `${index * 80}ms` }}>
                  <div className="stack-card-head">
                    <span className="stack-label">{group.category}</span>
                    <span className="stack-count">{group.items.length}</span>
                  </div>
                  <div className="stack-pills">
                    {group.items.map((item) => (
                      <span className="tech-pill" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="section-block projects-section" id="projects" data-reveal>
            <div className="section-heading">
              <span className="section-rule" />
              <span className="section-label">// Selected Work</span>
            </div>
            <div className="section-intro">
              <h2>Things I&apos;ve Shipped</h2>
            </div>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <article
                  className={`project-card ${project.accent}`}
                  key={project.title}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <a
                    className="project-visual-link"
                    href={project.primaryLink}
                    aria-label={`Open ${project.title} live site`}
                  >
                    <div className="project-visual">
                      <div className="project-orb" aria-hidden="true" />
                      {project.image ? (
                        <img className="project-image" src={project.image} alt={`${project.title} preview`} />
                      ) : (
                        <div className="project-preview">
                          <span>{project.title}</span>
                          <small>{project.subtitle}</small>
                        </div>
                      )}
                    </div>
                  </a>
                  <div className="project-body">
                    <div className="project-badges">
                      {project.status.map((badge) => (
                        <span className="eyebrow-pill" key={badge}>
                          {badge}
                        </span>
                      ))}
                    </div>
                    <h3>{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                    <p className="project-description">{project.description}</p>
                    <div className="card-divider" />
                    <p className="project-stack">{project.stack}</p>
                    <div className="project-actions">
                      <a href={project.primaryLink}>
                        {project.title === "FreshDoor" ? "Case Study" : "Live Demo"} <span aria-hidden="true">→</span>
                      </a>
                      <a href={project.secondaryLink}>
                        GitHub <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="section-block services-section" data-reveal>
            <div className="section-heading">
              <span className="section-rule" />
              <span className="section-label">// What I Build</span>
            </div>
            <div className="services-grid">
              {services.map((service, index) => (
                <article className="service-card" key={service.title} style={{ transitionDelay: `${index * 80}ms` }}>
                  <div className="service-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="contact-section" id="contact" data-reveal>
            <div className="contact-inner">
              <h2>Got a Project in Mind?</h2>
              <p>
                I&apos;m currently available for freelance work. Let&apos;s build something
                with AI, fast.
              </p>
              <div className="hero-actions contact-actions">
                <a className="button button-primary" href="https://www.fiverr.com/satish_8788">
                  Hire Me on Fiverr <span aria-hidden="true">→</span>
                </a>
                <a className="button button-secondary" href="mailto:satish@example.com">
                  Say Hello
                </a>
              </div>
              <div className="footer-divider" />
              <footer className="site-footer">
                <a className="brand-mark" href="#top" aria-label="Satish home">
                  <span className="brand-bracket">[</span>
                  <span className="brand-letter">S</span>
                  <span className="brand-bracket">]</span>
                </a>
                <p>Built with Claude + Lovable · © 2026 Satish</p>
                <div className="social-row footer-social">
                  {socialLinks.map((item) => (
                    <a key={`footer-${item.label}`} href={item.href} aria-label={item.label} className="social-link">
                      {item.icon}
                    </a>
                  ))}
                </div>
              </footer>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}

const styles = `
  :root {
    --bg-base: #04050a;
    --bg-surface: #0c0e17;
    --bg-elevated: #12141f;
    --accent-primary: #6ee7f7;
    --accent-glow: rgba(110, 231, 247, 0.12);
    --accent-warm: #f0a050;
    --text-primary: #edf2ff;
    --text-secondary: #6b7280;
    --text-dim: #374151;
    --border: #1c1f2e;
    --border-bright: #2d3148;
    --shadow-soft: 0 0 40px rgba(110, 231, 247, 0.05);
    --container: 1100px;
  }

  * {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    min-width: 320px;
    background:
      radial-gradient(circle at 18% 12%, rgba(110, 231, 247, 0.04), transparent 38%),
      radial-gradient(circle at 85% 82%, rgba(240, 160, 80, 0.03), transparent 26%),
      var(--bg-base);
    color: var(--text-primary);
    font-family: "Satoshi", sans-serif;
    line-height: 1.75;
    overflow-x: hidden;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button {
    font: inherit;
  }

  .app-shell {
    position: relative;
    isolation: isolate;
  }

  .page-noise,
  .page-grid {
    position: fixed;
    inset: 0;
    pointer-events: none;
  }

  .page-noise {
    opacity: 0.03;
    background-image:
      radial-gradient(circle at 20% 20%, rgba(255,255,255,0.8) 0.5px, transparent 0.5px),
      radial-gradient(circle at 80% 40%, rgba(255,255,255,0.5) 0.5px, transparent 0.5px);
    background-size: 24px 24px, 32px 32px;
    mix-blend-mode: soft-light;
  }

  .page-grid {
    background-image:
      linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
    background-size: 40px 40px;
    -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,0.95), rgba(0,0,0,0.35), transparent 92%);
    mask-image: linear-gradient(to bottom, rgba(0,0,0,0.95), rgba(0,0,0,0.35), transparent 92%);
    opacity: 0.75;
  }

  .site-header {
    position: sticky;
    top: 0;
    z-index: 30;
    width: 100%;
    backdrop-filter: blur(20px);
    background: rgba(4, 5, 10, 0.7);
    border-bottom: 1px solid var(--border);
    animation: fadeUp 0.2s ease-out forwards;
  }

  .nav-wrap {
    width: min(calc(100% - 32px), var(--container));
    height: 56px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  .brand-mark {
    display: inline-flex;
    align-items: center;
    gap: 1px;
    font-family: "Clash Display", sans-serif;
    font-size: 1.4rem;
    font-weight: 600;
    letter-spacing: -0.03em;
  }

  .brand-bracket {
    color: var(--accent-primary);
    text-shadow: 0 0 16px rgba(110, 231, 247, 0.4);
  }

  .nav-center,
  .nav-actions,
  .hero-actions,
  .social-row,
  .project-actions,
  .stack-pills,
  .pill-row {
    display: flex;
    align-items: center;
  }

  .nav-center {
    gap: 28px;
  }

  .nav-link {
    color: var(--text-secondary);
    font-size: 14px;
    transition: color 0.2s ease;
  }

  .nav-link:hover,
  .nav-link.active {
    color: var(--accent-primary);
  }

  .nav-actions {
    gap: 12px;
  }

  .availability-badge,
  .availability-inline {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    color: var(--text-secondary);
    font-family: "Geist Mono", monospace;
    font-size: 11px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #22c55e;
    position: relative;
    flex: 0 0 auto;
  }

  .status-dot::after {
    content: "";
    position: absolute;
    inset: -6px;
    border-radius: 999px;
    border: 1px solid rgba(34, 197, 94, 0.2);
    animation: pulseRing 2s ease-out infinite;
  }

  .button {
    border-radius: 8px;
    border: 1px solid transparent;
    padding: 10px 24px;
    transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    display: inline-flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
  }

  .button:focus-visible,
  .social-link:focus-visible,
  .nav-link:focus-visible,
  .project-actions a:focus-visible {
    outline: 2px solid var(--accent-primary);
    outline-offset: 3px;
  }

  .button-primary {
    background: transparent;
    border-color: var(--accent-primary);
    color: var(--accent-primary);
    box-shadow: inset 0 0 0 1px transparent;
  }

  .button-primary:hover {
    background: var(--accent-glow);
    box-shadow: 0 0 24px rgba(110, 231, 247, 0.16);
  }

  .button-secondary {
    background: var(--bg-elevated);
    border-color: var(--border);
    color: var(--text-secondary);
  }

  .button-secondary:hover {
    border-color: var(--border-bright);
    color: var(--text-primary);
  }

  .button-ghost {
    padding-inline: 0;
    color: var(--text-primary);
    position: relative;
  }

  .button-ghost::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: 6px;
    width: 100%;
    height: 1px;
    background: currentColor;
    transform: scaleX(0.35);
    transform-origin: left;
    transition: transform 0.2s ease;
  }

  .button-ghost:hover::after {
    transform: scaleX(1);
  }

  .menu-toggle,
  .mobile-drawer {
    display: none;
  }

  .hero-section {
    position: relative;
    padding: 160px 16px 120px;
  }

  .hero-inner,
  .section-block,
  .contact-inner {
    width: min(calc(100% - 32px), var(--container));
    margin: 0 auto;
  }

  .hero-inner {
    max-width: 860px;
    text-align: center;
    position: relative;
  }

  .hero-glow {
    position: absolute;
    inset: 90px auto auto 50%;
    transform: translateX(-50%);
    width: min(700px, 90vw);
    height: min(700px, 90vw);
    border-radius: 50%;
    background: radial-gradient(circle, rgba(110, 231, 247, 0.06), transparent 65%);
    pointer-events: none;
  }

  .eyebrow-pill,
  .tech-pill {
    display: inline-flex;
    align-items: center;
    border-radius: 999px;
    border: 1px solid rgba(110, 231, 247, 0.15);
    background: rgba(110, 231, 247, 0.06);
    color: var(--accent-primary);
    font-family: "Geist Mono", monospace;
    font-size: 11px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  .hero-pill {
    padding: 8px 14px;
    opacity: 0;
    transform: translateY(-12px);
    animation: fadeUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards;
  }

  .hero-title {
    margin: 28px 0 24px;
    display: grid;
    justify-items: center;
    gap: 6px;
    font-family: "Clash Display", sans-serif;
    font-size: clamp(40px, 8vw, 72px);
    font-weight: 600;
    letter-spacing: -0.03em;
    line-height: 0.98;
  }

  .hero-line {
    display: inline-block;
    position: relative;
    width: 0;
    max-width: 100%;
    overflow: hidden;
    white-space: nowrap;
    opacity: 0;
    animation: typing 2.2s steps(22, end) var(--line-delay) forwards;
  }

  .hero-line:last-child {
    animation: typing 2s steps(18, end) var(--line-delay) forwards;
  }

  .hero-line::after {
    content: "";
    position: absolute;
    top: 0.08em;
    right: 0;
    width: 2px;
    height: 0.82em;
    background: rgba(110, 231, 247, 0.8);
    animation:
      caret 0.9s step-end var(--line-delay) 8 forwards,
      caretHide 0.01s linear calc(var(--line-delay) + 2.25s) forwards;
  }

  .hero-line:last-child::after {
    animation:
      caret 0.9s step-end var(--line-delay) 10 forwards,
      caretHide 0.01s linear calc(var(--line-delay) + 2.05s) forwards;
  }

  .hero-line.accent {
    color: var(--accent-primary);
  }

  .hero-copy,
  .hero-actions,
  .metrics-row {
    opacity: 0;
    transform: translateY(20px);
    animation: fadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  .hero-copy {
    max-width: 540px;
    margin: 0 auto;
    color: var(--text-secondary);
    font-size: 18px;
    font-weight: 300;
    animation-delay: 0.6s;
  }

  .hero-actions {
    justify-content: center;
    gap: 20px;
    margin-top: 36px;
    animation-delay: 0.8s;
  }

  .metrics-row {
    width: min(100%, 480px);
    margin: 52px auto 0;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    border: 1px solid var(--border);
    border-radius: 12px;
    background: rgba(12, 14, 23, 0.55);
    animation-delay: 0.9s;
  }

  .metric {
    padding: 22px 18px;
    position: relative;
  }

  .metric:not(:last-child)::after {
    content: "";
    position: absolute;
    top: 18px;
    right: 0;
    width: 1px;
    height: calc(100% - 36px);
    background: var(--border);
  }

  .metric-value,
  .section-intro h2,
  .about-copy h2,
  .project-body h3,
  .contact-inner h2,
  .identity-top h3,
  .service-card h3 {
    font-family: "Clash Display", sans-serif;
    letter-spacing: -0.03em;
  }

  .metric-value {
    display: block;
    font-size: 36px;
    font-weight: 600;
    line-height: 1;
  }

  .metric-label {
    display: block;
    margin-top: 8px;
    color: var(--text-secondary);
    font-size: 12px;
  }

  .scroll-indicator {
    margin-top: 56px;
    color: var(--text-dim);
    font-size: 26px;
    animation: bounce 1.8s ease-in-out infinite;
  }

  .marquee-section {
    overflow: hidden;
    background: var(--bg-surface);
    border-block: 1px solid var(--border);
    height: 40px;
    display: flex;
    align-items: center;
  }

  .marquee-track {
    display: flex;
    width: max-content;
    animation: marquee 40s linear infinite;
  }

  .marquee-section:hover .marquee-track {
    animation-play-state: paused;
  }

  .marquee-group {
    display: flex;
    align-items: center;
  }

  .marquee-item {
    padding-inline: 20px;
    color: var(--text-dim);
    font-family: "Geist Mono", monospace;
    font-size: 11px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    white-space: nowrap;
  }

  .marquee-item::after {
    content: "·";
    margin-left: 20px;
  }

  .section-block {
    padding: 120px 0;
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.5s ease-out, transform 0.5s ease-out;
  }

  .section-block.is-visible,
  .contact-section.is-visible {
    opacity: 1;
    transform: translateY(0);
  }

  .section-heading {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 28px;
  }

  .section-rule {
    width: 24px;
    height: 1px;
    background: var(--border);
  }

  .section-label,
  .stack-label,
  .site-footer p,
  .project-stack {
    color: var(--text-secondary);
    font-family: "Geist Mono", monospace;
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .section-intro h2,
  .about-copy h2,
  .contact-inner h2 {
    margin: 0;
    font-size: clamp(34px, 5vw, 56px);
    font-weight: 500;
  }

  .stack-copy {
    max-width: 620px;
    margin: 16px 0 0;
    color: var(--text-secondary);
    font-size: 16px;
    font-weight: 300;
  }

  .about-grid,
  .projects-grid,
  .services-grid,
  .site-footer {
    display: grid;
  }

  .about-grid {
    grid-template-columns: minmax(0, 1.05fr) minmax(360px, 0.95fr);
    gap: 48px;
    align-items: center;
  }

  .about-copy {
    max-width: 680px;
    min-height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 12px 0;
  }

  .about-highlights {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    margin-top: 28px;
  }

  .about-highlight-card {
    display: grid;
    gap: 8px;
    padding: 18px 18px 16px;
    border-radius: 14px;
    border: 1px solid rgba(28, 31, 46, 0.9);
    background:
      linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0)),
      rgba(12, 14, 23, 0.55);
  }

  .about-highlight-label {
    color: var(--text-secondary);
    font-family: "Geist Mono", monospace;
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .about-highlight-card strong {
    font-size: 18px;
    font-weight: 500;
    line-height: 1.4;
  }

  .about-copy p,
  .service-card p,
  .contact-inner p,
  .project-subtitle,
  .project-description,
  .identity-top p {
    color: var(--text-secondary);
    font-size: 16px;
    font-weight: 300;
  }

  .pill-row,
  .social-row {
    flex-wrap: wrap;
    gap: 12px;
  }

  .pill-row {
    margin-top: 32px;
  }

  .tech-pill {
    padding: 7px 12px;
    transition: all 0.2s ease;
  }

  .tech-pill:hover {
    background: rgba(110, 231, 247, 0.14);
    border-color: rgba(110, 231, 247, 0.3);
    transform: scale(1.02);
  }

  .social-row {
    margin-top: 28px;
  }

  .social-link {
    width: 42px;
    height: 42px;
    display: inline-grid;
    place-items: center;
    border-radius: 50%;
    border: 1px solid var(--border);
    color: var(--text-secondary);
    transition: all 0.2s ease;
  }

  .social-link:hover {
    color: var(--text-primary);
    border-color: var(--border-bright);
    background: rgba(255,255,255,0.02);
  }

  .social-link svg,
  .service-icon svg {
    width: 20px;
    height: 20px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .social-link svg path:nth-of-type(1) {
    fill: currentColor;
    stroke: none;
  }

  .identity-card,
  .project-card,
  .service-card {
    border-radius: 16px;
    border: 1px solid var(--border);
    background: rgba(12, 14, 23, 0.8);
    backdrop-filter: blur(12px);
    padding: 28px;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .identity-card:hover,
  .project-card:hover,
  .service-card:hover {
    transform: translateY(-2px);
    border-color: var(--border-bright);
    box-shadow: var(--shadow-soft);
  }

  .identity-card {
    position: sticky;
    top: 88px;
    align-self: start;
    padding: 22px;
    max-width: 560px;
    justify-self: end;
  }

  .identity-top {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .identity-photo-panel {
    width: 100%;
    min-height: 360px;
    padding: 1px;
    margin-bottom: 22px;
    border-radius: 20px;
    background: linear-gradient(135deg, var(--accent-primary), var(--accent-warm));
    overflow: hidden;
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.28);
  }

  .identity-photo {
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: center bottom;
    border-radius: 19px;
    background: #d5a56b;
    display: block;
  }

  .identity-top h3,
  .service-card h3,
  .project-body h3 {
    margin: 0;
    font-size: 22px;
    font-weight: 500;
  }

  .identity-top p {
    margin: 4px 0 0;
    font-size: 14px;
  }

  .availability-inline {
    margin-top: 22px;
  }

  .card-divider,
  .footer-divider {
    width: 100%;
    height: 1px;
    background: var(--border);
  }

  .card-divider {
    margin: 20px 0;
  }

  .detail-list {
    display: grid;
    gap: 16px;
  }

  .detail-list div {
    display: flex;
    justify-content: space-between;
    gap: 12px;
  }

  .detail-list dt {
    color: var(--text-secondary);
  }

  .detail-list dd {
    margin: 0;
    text-align: right;
  }

  .stack-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;
    margin-top: 32px;
  }

  .stack-row {
    display: grid;
    gap: 18px;
    padding: 24px;
    border: 1px solid rgba(28, 31, 46, 0.9);
    border-radius: 16px;
    background:
      linear-gradient(180deg, rgba(255,255,255,0.015), rgba(255,255,255,0)),
      rgba(12, 14, 23, 0.82);
    min-height: 100%;
  }

  .stack-row:hover {
    transform: translateY(-3px);
    border-color: var(--border-bright);
    box-shadow: 0 14px 34px rgba(110, 231, 247, 0.05);
  }

  .stack-card-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .stack-count {
    min-width: 28px;
    height: 28px;
    display: inline-grid;
    place-items: center;
    border-radius: 999px;
    border: 1px solid rgba(110, 231, 247, 0.16);
    background: rgba(110, 231, 247, 0.06);
    color: var(--accent-primary);
    font-family: "Geist Mono", monospace;
    font-size: 11px;
  }

  .projects-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px;
    margin-top: 32px;
  }

  .project-card {
    overflow: hidden;
    padding: 0;
    background: linear-gradient(180deg, rgba(12,14,23,0.95), rgba(12,14,23,0.88));
  }

  .project-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 40px rgba(110, 231, 247, 0.07);
  }

  .project-visual {
    position: relative;
    height: 200px;
    overflow: hidden;
    background:
      linear-gradient(180deg, transparent, rgba(4, 5, 10, 0.75)),
      linear-gradient(135deg, rgba(110, 231, 247, 0.14), rgba(240, 160, 80, 0.08));
  }

  .project-card.amber .project-visual {
    background:
      linear-gradient(180deg, transparent, rgba(4, 5, 10, 0.75)),
      linear-gradient(135deg, rgba(240, 160, 80, 0.18), rgba(110, 231, 247, 0.05));
  }

  .project-visual-link {
    display: block;
  }

  .project-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    display: block;
    transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .project-orb {
    position: absolute;
    inset: 20% auto auto 50%;
    width: 240px;
    height: 240px;
    transform: translateX(-50%);
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255,255,255,0.18), transparent 58%);
    filter: blur(10px);
    transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .project-card:hover .project-orb {
    transform: translateX(-50%) scale(1.03);
  }

  .project-card:hover .project-image {
    transform: scale(1.03);
  }

  .project-preview {
    position: absolute;
    inset: auto 24px 24px;
    padding: 18px;
    border-radius: 14px;
    border: 1px solid rgba(255,255,255,0.08);
    background: rgba(255,255,255,0.04);
    backdrop-filter: blur(8px);
    display: grid;
    gap: 6px;
  }

  .project-preview span {
    font-family: "Clash Display", sans-serif;
    font-size: 20px;
    letter-spacing: -0.03em;
  }

  .project-preview small {
    color: rgba(237, 242, 255, 0.72);
    font-size: 12px;
  }

  .project-body {
    padding: 28px;
  }

  .project-badges {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 18px;
  }

  .project-subtitle,
  .project-description {
    margin: 8px 0 0;
  }

  .project-description {
    font-size: 15px;
  }

  .project-stack {
    margin: 0;
    color: var(--text-dim);
  }

  .project-actions {
    gap: 20px;
    margin-top: 20px;
  }

  .project-actions a {
    color: var(--text-primary);
    transition: color 0.2s ease;
  }

  .project-actions a:hover {
    color: var(--accent-primary);
  }

  .services-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
    margin-top: 32px;
  }

  .service-icon {
    width: 52px;
    height: 52px;
    display: grid;
    place-items: center;
    border-radius: 8px;
    border: 1px solid var(--border);
    color: var(--accent-primary);
    margin-bottom: 20px;
  }

  .contact-section {
    padding: 120px 0 56px;
    background: var(--bg-surface);
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.5s ease-out, transform 0.5s ease-out;
  }

  .contact-inner {
    max-width: 640px;
    text-align: center;
  }

  .contact-inner p {
    margin: 18px auto 0;
  }

  .contact-actions {
    justify-content: center;
    margin-top: 32px;
    opacity: 1;
    transform: none;
    animation: none;
  }

  .footer-divider {
    margin: 80px 0 32px;
  }

  .site-footer {
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: 20px;
  }

  .site-footer p {
    margin: 0;
    text-align: center;
    color: var(--text-dim);
  }

  .footer-social {
    margin: 0;
    justify-content: flex-end;
  }

  [data-reveal].is-visible .stack-row,
  [data-reveal].is-visible .project-card,
  [data-reveal].is-visible .service-card {
    opacity: 1;
    transform: translateY(0);
  }

  .stack-row,
  .project-card,
  .service-card {
    opacity: 0;
    transform: translateY(24px);
    transition:
      opacity 0.5s ease-out,
      transform 0.5s ease-out,
      border-color 0.3s cubic-bezier(0.16, 1, 0.3, 1),
      box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }

  @keyframes fadeUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes typing {
    from {
      width: 0;
      opacity: 1;
    }
    to {
      opacity: 1;
      width: 100%;
    }
  }

  @keyframes caret {
    0%, 49% {
      opacity: 1;
    }
    50%, 100% {
      opacity: 0;
    }
  }

  @keyframes caretHide {
    to {
      opacity: 0;
    }
  }

  @keyframes pulseRing {
    0% {
      transform: scale(0.8);
      opacity: 0.9;
    }
    100% {
      transform: scale(1.4);
      opacity: 0;
    }
  }

  @keyframes bounce {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(8px);
    }
  }

  @keyframes marquee {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-50%);
    }
  }

  @media (max-width: 1024px) {
    .nav-center {
      display: none;
    }

    .about-grid,
    .projects-grid,
    .services-grid,
    .site-footer {
      grid-template-columns: 1fr;
    }

    .identity-card {
      position: static;
      top: auto;
      max-width: none;
      justify-self: stretch;
    }

    .about-copy {
      max-width: none;
      padding: 0;
    }

    .stack-grid {
      grid-template-columns: 1fr;
    }

    .contact-inner {
      max-width: 760px;
    }

    .site-footer,
    .site-footer p,
    .footer-social {
      justify-items: center;
      text-align: center;
    }
  }

  @media (max-width: 640px) {
    .site-header {
      position: fixed;
      left: 0;
      right: 0;
    }

    .nav-wrap {
      width: calc(100% - 24px);
    }

    .availability-badge,
    .nav-actions > .button {
      display: none;
    }

    .menu-toggle {
      width: 42px;
      height: 42px;
      display: inline-flex;
      flex-direction: column;
      justify-content: center;
      gap: 6px;
      padding: 0 10px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg-surface);
      color: var(--text-primary);
    }

    .menu-toggle span {
      width: 100%;
      height: 1px;
      background: currentColor;
    }

    .mobile-drawer {
      display: block;
      position: absolute;
      top: 56px;
      left: 12px;
      right: 12px;
      padding: 18px;
      border-radius: 16px;
      border: 1px solid var(--border);
      background: rgba(12, 14, 23, 0.96);
      backdrop-filter: blur(18px);
      opacity: 0;
      pointer-events: none;
      transform: translateY(-10px);
      transition: all 0.2s ease;
    }

    .mobile-drawer.open {
      opacity: 1;
      pointer-events: auto;
      transform: translateY(0);
    }

    .mobile-links {
      display: grid;
      gap: 10px;
    }

    .nav-link.mobile {
      padding: 10px 0;
      border-bottom: 1px solid rgba(28, 31, 46, 0.8);
    }

    .mobile-cta {
      width: 100%;
      justify-content: center;
      margin-top: 18px;
    }

    .hero-section {
      padding-top: 120px;
    }

    .hero-title {
      justify-items: start;
      text-align: left;
    }

    .hero-line {
      white-space: nowrap;
      max-width: 100%;
    }

    .hero-copy {
      font-size: 16px;
    }

    .about-grid,
    .about-highlights {
      grid-template-columns: 1fr;
    }

    .about-copy h2 {
      font-size: 40px;
    }

    .about-highlight-card {
      padding: 16px;
    }

    .hero-actions,
    .contact-actions {
      flex-direction: column;
      width: 100%;
    }

    .hero-actions .button,
    .contact-actions .button {
      width: 100%;
      justify-content: center;
    }

    .metrics-row {
      grid-template-columns: 1fr;
    }

    .metric:not(:last-child)::after {
      top: auto;
      right: 18px;
      left: 18px;
      bottom: 0;
      width: auto;
      height: 1px;
    }

    .section-block,
    .contact-section {
      padding: 96px 0;
    }

    .identity-photo-panel {
      min-height: 320px;
    }

    .project-body {
      padding: 22px;
    }

    .project-actions {
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
    }

    .detail-list div {
      flex-direction: column;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
      animation: none !important;
      transition: none !important;
    }

    .hero-pill,
    .hero-line,
    .hero-copy,
    .hero-actions,
    .metrics-row,
    .section-block,
    .contact-section,
    .stack-row,
    .project-card,
    .service-card {
      opacity: 1 !important;
      transform: none !important;
      width: auto !important;
      border-right: 0 !important;
    }
  }
`;

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
