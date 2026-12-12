import React, { useEffect, useRef, useState } from "react";
import {
  profile,
  navigation,
  projects,
  experience,
  education,
  skills,
} from "./data";

function Icon({ type }) {
  const paths = {
    email: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </>
    ),
    github: (
      <>
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </>
    ),
    linkedin: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
    code: (
      <>
        <path d="m16 18 6-6-6-6" />
        <path d="m8 6-6 6 6 6" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    arrow: (
      <>
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
      </>
    ),
    up: (
      <>
        <path d="m5 12 7-7 7 7" />
        <path d="M12 19V5" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m6.34 17.66-1.41 1.41" />
        <path d="m19.07 4.93-1.41 1.41" />
      </>
    ),
    moon: <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />,
  };
  return (
    <svg
      className={`icon icon-${type}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[type]}
    </svg>
  );
}

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-inner">
        <div className="avatar" aria-label="Profile image placeholder">
          {profile.initials}
        </div>
        <h1>{profile.name}</h1>
        <p className="role">{profile.role}</p>
        <p className="location">
          <Icon type="location" /> {profile.location}
        </p>
        <p className="bio-short">{profile.shortBio}</p>
        <div className="socials">
          <a
            className="social-btn"
            href={`mailto:${profile.email}`}
            aria-label="Email"
          >
            <Icon type="email" />
          </a>
          <a
            className="social-btn"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Icon type="github" />
          </a>
          <a
            className="social-btn"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Icon type="linkedin" />
          </a>
          <a
            className="social-btn"
            href={profile.codeforces}
            target="_blank"
            rel="noreferrer"
            aria-label="Competitive programming"
          >
            <Icon type="code" />
          </a>
        </div>
        <a
          className="button button-primary contact-link"
          href={`mailto:${profile.email}`}
        >
          Get in touch
        </a>
      </div>
    </aside>
  );
}

function SectionHeading({ children, subtitle }) {
  return (
    <div className="section-heading">
      <h2>{children}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

function About() {
  return (
    <>
      <SectionHeading>About Me</SectionHeading>
      <p className="lead">
        I am a Computer Science and Engineering graduate with an interest in
        software development, backend engineering, databases, and IT
        infrastructure. I enjoy solving practical problems and developing
        dependable, user-focused applications.
      </p>
      <h3>My Path</h3>
      <p>
        My academic background in Computer Science and Engineering helped me
        build a foundation in programming, algorithms, databases, networking,
        and software engineering. I have worked on backend applications and REST
        APIs using Python-based frameworks, relational databases, and modern
        development tools.
      </p>
      <p>
        I continuously work on improving my technical skills through personal
        projects, competitive programming, research, and hands-on learning.
      </p>
      <h3>Current Focus</h3>
      <p>
        I am currently focused on backend development, API design, database
        management, Linux environments, and practical IT operations. I am also
        interested in networking, infrastructure support, system administration,
        and application troubleshooting.
      </p>
      <h3>Research & Interests</h3>
      <p>
        Backend Engineering, Software Development, Database Systems, Machine
        Learning, Computer Networks, Linux Administration, and IT Operations.
      </p>
      <div className="note">
        I am always open to meaningful collaboration, learning opportunities,
        and interesting technical challenges. Feel free to get in touch.
      </div>
    </>
  );
}

function CV() {
  return (
    <>
      <SectionHeading subtitle="Academic and professional history.">
        Curriculum Vitae
      </SectionHeading>
      <h3 className="timeline-title">Professional Experience</h3>
      <div className="timeline">
        {experience.map((item) => (
          <article className="timeline-item" key={item.title}>
            <div className="timeline-top">
              <h4>{item.title}</h4>
              <span className="period">{item.period}</span>
            </div>
            <div className="organization">{item.organization}</div>
            <p>{item.details}</p>
          </article>
        ))}
      </div>
      <h3 className="timeline-title education-title">Education</h3>
      <div className="timeline">
        {education.map((item) => (
          <article className="timeline-item" key={item.title}>
            <div className="timeline-top">
              <h4>{item.title}</h4>
              <span className="period">{item.period}</span>
            </div>
            <div className="organization">{item.organization}</div>
            <p>{item.details}</p>
          </article>
        ))}
      </div>
      <h3 className="timeline-title education-title">Technical Skills</h3>
      <div className="skill-list">
        {skills.map((skill) => (
          <span className="tag" key={skill}>
            {skill}
          </span>
        ))}
      </div>
      <a
        className="button button-primary cv-button"
        href={`mailto:${profile.email}`}
      >
        Request full CV <Icon type="arrow" />
      </a>
    </>
  );
}

function Publications() {
  return (
    <>
      <SectionHeading subtitle="Research, academic writing, and technical publications.">
        Publications
      </SectionHeading>
      <article className="content-card">
        <span className="badge">Research project</span>
        <h3>
          A Comparative Analysis of Machine Learning Algorithms for Student
          Mental Health Risk Prediction
        </h3>
        <p>
          A research project comparing machine learning approaches for
          classifying student mental-health risk levels.
        </p>
        <p className="muted">
          Add publication status, co-authors, conference/journal, year, and
          paper link here.
        </p>
      </article>
      <p className="empty-hint">More publications will be added here.</p>
    </>
  );
}

function Talks() {
  return (
    <>
      <SectionHeading subtitle="Presentations, workshops, and speaking engagements.">
        Talks
      </SectionHeading>
      <div className="empty-state">
        <h3>Talks & Presentations</h3>
        <p>
          Add your seminar, workshop, conference, or technical presentation
          details here.
        </p>
      </div>
    </>
  );
}

function Teaching() {
  return (
    <>
      <SectionHeading subtitle="Teaching activities and knowledge sharing.">
        Teaching
      </SectionHeading>
      <h3>Areas I Can Help With</h3>
      <div className="simple-grid">
        {[
          "Python Programming",
          "Data Structures & Algorithms",
          "Database Fundamentals",
          "Web API Development",
        ].map((x) => (
          <div className="content-card" key={x}>
            <h4>{x}</h4>
            <p>Learning resources, practical examples, and guided exercises.</p>
          </div>
        ))}
      </div>
    </>
  );
}

function StackList({ stack }) {
  return (
    <div className="chip-list">
      {stack
        .split("·")
        .map((item) => item.trim())
        .filter(Boolean)
        .map((item) => (
          <span className="chip" key={item}>
            {item}
          </span>
        ))}
    </div>
  );
}

function Code() {
  return (
    <>
      <SectionHeading subtitle="Selected software, research, and engineering projects.">
        Code & Projects
      </SectionHeading>
      <div className="project-list">
        {projects.map((project) => (
          <article className="content-card project-card" key={project.title}>
            <span className="badge">{project.type}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <StackList stack={project.stack} />
            <a
              className="text-link"
              href={project.link}
              target="_blank"
              rel="noreferrer"
            >
              View project <Icon type="arrow" />
            </a>
          </article>
        ))}
      </div>
    </>
  );
}

function Blog() {
  return (
    <>
      <SectionHeading subtitle="Notes, tutorials, and things I learn along the way.">
        Blog
      </SectionHeading>
      <div className="empty-state">
        <h3>Writing in progress</h3>
        <p>Technical articles and learning notes will appear here.</p>
      </div>
    </>
  );
}

function Tags() {
  return (
    <>
      <SectionHeading subtitle="Browse topics related to my work and interests.">
        Tags
      </SectionHeading>
      <div className="tag-cloud">
        {[
          "Python",
          "Backend Development",
          "React",
          "Django",
          "FastAPI",
          "REST API",
          "SQL",
          "PostgreSQL",
          "Linux",
          "Networking",
          "Machine Learning",
          "IT Support",
        ].map((tag) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </>
  );
}

const sectionComponents = {
  About,
  Publications,
  Talks,
  Teaching,
  Code,
  Blog,
  Tags,
  CV,
};

export default function App() {
  const [active, setActive] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [theme, setTheme] = useState(() =>
    document.documentElement.getAttribute("data-theme") === "light"
      ? "light"
      : "dark",
  );
  const ActiveSection = sectionComponents[active];
  const previousSection = useRef(active);

  // On small screens, jump to the top of the new section after choosing from the menu
  useEffect(() => {
    if (previousSection.current === active) return;
    previousSection.current = active;
    if (window.matchMedia("(max-width: 900px)").matches) {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      document.querySelector(".content-area")?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
    }
  }, [active]);

  // Show the back-to-top button once the page has been scrolled down a bit
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 200);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Apply and remember the chosen theme
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "light" ? "#ffffff" : "#0b0c0f");
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {
      /* storage can be blocked; the theme still works for this visit */
    }
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  const scrollToTop = () => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  const selectSection = (item) => {
    setActive(item);
    setMenuOpen(false);
  };

  // Close the mobile menu with Escape or when clicking outside the navbar
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const onClick = (e) => {
      if (!e.target.closest(".navbar")) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [menuOpen]);

  return (
    <main className="site-layout">
      <Sidebar />
      <section className="main-content">
        {menuOpen && <div className="nav-backdrop" aria-hidden="true" />}
        <nav className="navbar" aria-label="Main navigation">
          <span className="nav-brand">{profile.name}</span>
          <div id="nav-menu" className={`nav-menu ${menuOpen ? "open" : ""}`}>
            {navigation.map((item) => (
              <button
                key={item}
                className={`nav-link ${active === item ? "active" : ""}`}
                aria-current={active === item ? "page" : undefined}
                onClick={() => selectSection(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
          <div className="nav-actions">
            <button
              className="theme-toggle"
              type="button"
              aria-label={
                theme === "dark"
                  ? "Switch to light theme"
                  : "Switch to dark theme"
              }
              title={theme === "dark" ? "Light theme" : "Dark theme"}
              onClick={toggleTheme}
            >
              <Icon type={theme === "dark" ? "sun" : "moon"} />
            </button>
            <button
              className={`nav-toggle ${menuOpen ? "open" : ""}`}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="nav-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="bars" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>
          </div>
        </nav>
        <div className="content-area" key={active}>
          <ActiveSection />
        </div>
        <footer className="site-footer">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>Built with React and Vite</span>
        </footer>
      </section>
      <button
        className={`back-to-top ${showTop ? "visible" : ""}`}
        type="button"
        aria-label="Back to top"
        onClick={scrollToTop}
      >
        <Icon type="up" />
      </button>
    </main>
  );
}
