
import React, { useEffect, useState } from "react";
import "./App.css";

const PROFILE = {
  github: "https://github.com/ksnehith07",
  linkedin: "https://in.linkedin.com/in/karampudi-snehith-753b55420",
  instagram: "https://www.instagram.com/karampudi.snehith/",
  email: "contact@snehith.in",
};

const agentLogo =
  "https://uploads.onecompiler.io/447mtbg8d/1796383652907/20546.jpg";

const skills = [
  "Vibe Coding",
  "AI Tools",
  "AI Prompting",
  "React.js Projects",
  "Website Editing",
  "Video Editing",
  "CapCut",
  "Alight Motion",
  "Community Management",
  "Tournament Operations",
  "Team Coordination",
  "Creative Thinking",
];

const projects = [
  {
    number: "01",
    name: "Swiggy Campus Connect",
    category: "Campus Innovation Project",
    description:
      "A campus-focused website prototype created for the Swiggy Food for Thought Challenge 2.0. The concept focuses on campus engagement and student participation.",
    tags: ["React", "Firebase", "Vite"],
    status: "Prototype Submitted",
  },
  {
    number: "02",
    name: "UPED – Affiliate Product Hub",
    category: "Web Development",
    description:
      "An affiliate product hub concept designed to organize and present products through a clean and user-friendly website experience.",
    tags: ["Website Development", "Product Hub"],
    status: "Project",
  },
];

function Icon({ name }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (name === "github") {
    return (
      <svg {...common} fill="currentColor" stroke="none">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.12 2.95.71.78 1.14 1.77 1.14 2.99 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.03.75 2.08v3.11c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    );
  }

  if (name === "instagram") {
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === "linkedin") {
    return (
      <svg {...common} fill="currentColor" stroke="none">
        <path d="M5.2 3.3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9.2h3.8v11.5H3.3V9.2Zm6.2 0h3.6v1.6h.1c.5-.9 1.7-1.9 3.5-1.9 3.8 0 4.5 2.5 4.5 5.7v6.1h-3.8v-5.4c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9v5.5H9.5V9.2Z" />
      </svg>
    );
  }

  if (name === "mail") {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  }

  return null;
}

function SocialLinks({ className = "" }) {
  return (
    <div className={`social-links ${className}`}>
      <a
        href={PROFILE.instagram}
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        title="Instagram"
      >
        <Icon name="instagram" />
      </a>

      <a
        href={PROFILE.github}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
        title="GitHub"
      >
        <Icon name="github" />
      </a>

      <a
        href={PROFILE.linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        title="LinkedIn"
      >
        <Icon name="linkedin" />
      </a>

      <a
        href={`mailto:${PROFILE.email}`}
        aria-label="Email"
        title="Email"
      >
        <Icon name="mail" />
      </a>
    </div>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Experience", "#experience"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="navbar">
      <a href="#home" className="brand" onClick={closeMenu}>
        <span className="brand-mark">S</span>
        <span>KSNEHITH<span className="brand-dot">.</span></span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {navItems.map(([label, href]) => (
          <a href={href} key={href} onClick={closeMenu}>
            {label}
          </a>
        ))}

        <a
          className="nav-connect"
          href={PROFILE.instagram}
          target="_blank"
          rel="noreferrer"
          onClick={closeMenu}
        >
          Let's Connect <span>↗</span>
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-content">
        <div className="availability">
          <span className="availability-dot" />
          Open to learning & collaboration
        </div>

        <p className="eyebrow">HELLO, I'M</p>

        <h1>
          Karampudi
          <br />
          <span>Snehith.</span>
        </h1>

        <h2>
          Vibe Coder <span>•</span> Tech Enthusiast <span>•</span> Video Editor
        </h2>

        <p className="hero-description">
          I enjoy turning ideas into digital experiences using creativity,
          AI tools and web technologies. I learn by building, experimenting
          and improving every day.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="button button-primary">
            Explore My Work <span>↗</span>
          </a>

          <a href="#contact" className="button button-secondary">
            Contact Me
          </a>
        </div>

        <SocialLinks className="hero-socials" />
      </div>

      <div className="hero-visual">
        <div className="visual-glow" />
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />

        <div className="profile-card">
          <div className="profile-card-top">
            <span className="card-dot" />
            <span className="card-dot" />
            <span className="card-dot" />
            <span className="card-label">CREATIVE MINDSET</span>
          </div>

          <div className="profile-letter">S<span>.</span></div>

          <div className="profile-card-bottom">
            <span>IDEAS</span>
            <span className="card-line" />
            <span>INNOVATION</span>
          </div>
        </div>

        <div className="floating-tag tag-top">AI + Creativity</div>
        <div className="floating-tag tag-bottom">Building the future</div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-heading about-heading">
        <p className="eyebrow">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
      </div>

      <div className="about-grid">
        <div className="about-main">
          <p className="about-intro">
            I'm a student, creator and technology enthusiast who loves
            exploring how ideas can become real digital products.
          </p>

          <p>
            My journey is built around learning through practical projects.
            I use AI tools and vibe coding to experiment with web development,
            improve my creative workflow and bring concepts to life.
          </p>

          <p>
            Apart from building websites, I enjoy video editing and working
            with online communities. I believe in staying curious, learning
            continuously and improving with every project.
          </p>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            Explore my GitHub <span>↗</span>
          </a>
        </div>

        <div className="about-details">
          <div className="detail-card">
            <span className="detail-number">01</span>
            <div>
              <h3>Creative Builder</h3>
              <p>Turning ideas into digital projects.</p>
            </div>
          </div>

          <div className="detail-card">
            <span className="detail-number">02</span>
            <div>
              <h3>Continuous Learner</h3>
              <p>Exploring technology and AI tools.</p>
            </div>
          </div>

          <div className="detail-card">
            <span className="detail-number">03</span>
            <div>
              <h3>Community Mindset</h3>
              <p>Connecting people and coordinating teams.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="section-heading">
        <p className="eyebrow">WHAT I WORK WITH</p>
        <h2>My <span>Skills</span></h2>
        <p className="section-description">
          Tools and areas I explore through learning and hands-on projects.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={skill}>
            <span className="skill-index">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{skill}</span>
            <span className="skill-arrow">↗</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-heading">
        <p className="eyebrow">SELECTED WORK</p>
        <h2>Featured <span>Projects</span></h2>
        <p className="section-description">
          A few projects and concepts I've worked on.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <span className="project-status">{project.status}</span>
            </div>

            <p className="project-category">{project.category}</p>
            <h3>{project.name}</h3>
            <p className="project-description">{project.description}</p>

            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <div className="project-bottom">
              <span>PROJECT</span>
              <span className="project-arrow">↗</span>
            </div>
          </article>
        ))}
      </div>

      <div className="all-projects">
        <a
          href={`${PROFILE.github}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
          className="button button-secondary"
        >
          Explore All My GitHub Projects <span>↗</span>
        </a>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="section-heading">
        <p className="eyebrow">MY JOURNEY</p>
        <h2>Experience & <span>Community</span></h2>
      </div>

      <article className="experience-card">
        <div className="experience-logo-wrap">
          <img
            src={agentLogo}
            alt="Agent Esports logo"
            className="experience-logo"
          />
        </div>

        <div className="experience-content">
          <div className="experience-meta">
            <span>COMMUNITY EXPERIENCE</span>
            <span className="experience-indicator">
              <span /> Community
            </span>
          </div>

          <h3>Agent Esports</h3>
          <h4>Community Manager / Server Staff</h4>

          <p>
            Contributed to esports community activities, team coordination
            and tournament operations. Worked with community members and
            helped support organized gaming events.
          </p>

          <div className="experience-tags">
            <span>Community Management</span>
            <span>Tournament Operations</span>
            <span>Team Coordination</span>
          </div>
        </div>
      </article>
    </section>
  );
}

function Network() {
  return (
    <section className="section network-section" id="network">
      <div className="network-card">
        <div className="network-icon">
          <Icon name="instagram" />
        </div>

        <p className="eyebrow">MY NETWORK</p>
        <h2>Let's connect on <span>Instagram.</span></h2>

        <p>
          Follow my Instagram to connect, keep in touch and see more of
          my updates.
        </p>

        <a
          href={PROFILE.instagram}
          target="_blank"
          rel="noreferrer"
          className="button button-primary"
        >
          Visit My Instagram <span>↗</span>
        </a>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-content">
        <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
        <h2>Let's build something <span>together.</span></h2>

        <p>
          Have an idea, collaboration or opportunity? Feel free to reach out.
        </p>

        <a
          href={`mailto:${PROFILE.email}`}
          className="button button-primary"
        >
          Send Me an Email <span>↗</span>
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="footer-brand">
        KSNEHITH<span>.</span>
      </a>

      <p>Designed & built with creativity.</p>

      <SocialLinks className="footer-socials" />

      <span className="copyright">
        © {new Date().getFullYear()} Snehith. All rights reserved.
      </span>
    </footer>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="loader-screen">
        <div className="loader-logo">S<span>.</span></div>
        <div className="loader-line">
          <span />
        </div>
        <p>Loading portfolio...</p>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Network />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
