import { useMemo, useState, useEffect } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code2,
  Gamepad2,
  Cloud,
  Layers3,
  Sparkles,
  ExternalLink,
  Snowflake,
  Terminal,
  BriefcaseBusiness,
  GraduationCap,
  Heart,
  MapPin,
  Sun,
  Moon,
} from "lucide-react";

type Project = {
  title: string;
  category: string;
  year: string;
  summary: string;
  role: string;
  stack: string[];
  details: string[];
  github?: string;
  demo?: string;
  accent: string;
  icon: string;
  coverImage: string;
  gallery?: string[];
};

const projects: Project[] = [
  {
    title: "Rusty Hope",
    category: "Game Dev",
    year: "2024",
    summary:
      "A 2D retro action-platformer with narrative-driven levels, challenging encounters, and boss fights.",
    role: "Tech Lead · Project Manager · Level Designer",
    stack: ["Unity", "C#", "Game Design"],
    details: [
      "Led a 4-person development team through planning and coordination.",
      "Designed 2 of the game’s 5 levels, shaping platform layouts and player progression.",
      "Collaborated on gameplay testing and iteration.",
    ],
    github: "https://github.com/PenguGH/Rusty-Hope",
    accent: "violet",
    icon: "game",
    coverImage: "/projects/rusty-hope/cover.jpg",
    gallery: [
      "/projects/rusty-hope/gameplay-1.jpg",
      "/projects/rusty-hope/gameplay-2.jpg",
    ],
  },
  {
    title: "CareerHelper AI",
    category: "Web",
    year: "2026",
    summary:
      "An AI-powered career assistant that helps people create resumes and explore career directions.",
    role: "Project Manager · UI/UX Designer",
    stack: ["Next.js", "React", "TypeScript", "Supabase"],
    details: [
      "Led a 4-person team in a 24-hour hackathon and coordinated tasks, GitHub issues, meetings, and deadlines.",
      "Created Figma wireframes, mockups, and UI designs for resume and career-guidance workflows.",
      "Helped deliver a working application demo and final presentation.",
    ],
    github: "https://github.com/MichelleReyes04/BroncoHacks2026-CareerHelper",
    demo: "https://careerhelper-sooty.vercel.app/",
    accent: "cyan",
    icon: "spark",
    coverImage: "/projects/careerhelper/cover.jpg",
    gallery: [
      "/projects/careerhelper/figma-1.png",
      "/projects/careerhelper/demo-1.png",
    ],
  },
  {
    title: "FocusTime",
    category: "Mobile",
    year: "2024",
    summary:
      "A personal productivity app combining habit tracking, to-dos, and a Pomodoro focus timer.",
    role: "Solo Designer & Developer",
    stack: ["Flutter", "Dart", "SharedPreferences"],
    details: [
      "Built a mobile app with customizable daily and weekly habits.",
      "Implemented to-do CRUD and Pomodoro work / break sessions.",
      "Published on Google Play; reached 10+ downloads.",
    ],
    github: "https://github.com/PenguGH/FocusTime",
    demo: "https://play.google.com/store/apps/details?id=com.PenguDev.app.focus_time",
    accent: "mint",
    icon: "mobile",
    coverImage: "/projects/focustime/cover.jpg",
    gallery: [
      "/projects/focustime/screenshot-1.png",
      "/projects/focustime/screenshot-2.png",
    ],
  },
  {
    title: "Along The Way",
    category: "Web",
    year: "2024",
    summary:
      "A team-built restaurant discovery and route-planning web application.",
    role: "Full-Stack Contributor · Team of 4",
    stack: ["React", "Firebase Auth", "Material Tailwind"],
    details: [
      "Built login and signup interfaces, login-success animation, navigation actions, and star-rating UI.",
      "Implemented Firebase authentication flows for password changes, verification emails, and account deletion.",
      "Contributed QA and testing in an Agile sprint workflow.",
    ],
    github: "https://github.com/JustChung/along-the-way",
    accent: "orange",
    icon: "map",
    coverImage: "/projects/along-the-way/cover.jpg",
    gallery: [
      "/projects/along-the-way/screenshot-1.png",
      "/projects/along-the-way/screenshot-2.png",
    ],
  },
  {
    title: "Artistic Alley",
    category: "Web",
    year: "2024",
    summary:
      "A collaborative creative platform with media sharing and a community chat experience.",
    role: "Frontend Contributor · Team of 5",
    stack: ["Next.js", "React", "TypeScript", "Firebase", "Cloudinary"],
    details: [
      "Integrated Cloudinary image and GIF uploads.",
      "Built a responsive chat interface from Figma designs.",
      "Contributed UI refactoring and responsive navigation.",
    ],
    github: "https://github.com/GuyWhoCode/Artistic-Alley",
    accent: "pink",
    icon: "layers",
    coverImage: "/projects/artistic-alley/cover.jpg",
    gallery: [
      "/projects/artistic-alley/screenshot-1.jpg",
      "/projects/artistic-alley/screenshot-2.jpg",
    ],
  },
  {
    title: "BoardGameTracker",
    category: "Cloud",
    year: "2024",
    summary:
      "A full-stack board game tracking experience built with AWS services and GraphQL.",
    role: "Full-Stack Developer",
    stack: ["React", "AWS Amplify", "GraphQL", "S3", "Cognito"],
    details: [
      "Built a React application integrated with AWS-backed services.",
      "Worked with GraphQL data operations and dynamic item / price calculations.",
      "Used cloud storage and authentication services as part of the application.",
    ],
    github: "https://github.com/PenguGH/CS4990-W24-BoardGameTracker",
    accent: "blue",
    icon: "cloud",
    coverImage: "/projects/boardgametracker/cover.jpg",
    gallery: ["/projects/boardgametracker/screenshot-1.jpg"],
  },
  {
    title: "CoreSelect",
    category: "Hackathon",
    year: "2025",
    summary:
      "An AI-assisted PC parts picker concept created during BroncoHacks.",
    role: "Product Ideation · QA Contributor",
    stack: ["OpenAI API", "Product Design", "Team Collaboration"],
    details: [
      "Contributed product ideas, user-flow feedback, QA, and team support during a 24-hour hackathon.",
      "The team placed 18th out of 61 participating teams.",
    ],
    accent: "gold",
    icon: "spark",
    coverImage: "/projects/coreselect/cover.jpg",
    gallery: ["/projects/coreselect/demo-1.png"],
  },
];

const skillGroups = [
  {
    title: "Languages",
    icon: Code2,
    skills: [
      "TypeScript",
      "JavaScript",
      "Java",
      "Python",
      "Dart",
      "SQL",
      "C",
      "C#",
    ],
  },
  {
    title: "Frontend & Mobile",
    icon: Layers3,
    skills: [
      "React",
      "Next.js",
      "Node.js",
      "Tailwind CSS",
      "Flutter",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Cloud & Backend",
    icon: Cloud,
    skills: [
      "AWS · EC2 / S3 / RDS / Lambda",
      "Firebase",
      "Supabase",
      "GraphQL",
      "GCP",
      "Azure",
    ],
  },
  {
    title: "Tools & Creative",
    icon: Gamepad2,
    skills: [
      "Git & GitHub",
      "CI/CD",
      "Unity",
      "Figma",
      "Vite",
      "NPM",
      "Cloudinary",
    ],
  },
];

const filters = ["All", "Web", "Mobile", "Game Dev", "Cloud", "Hackathon"];

const LINKEDIN_URL = "https://www.linkedin.com/in/carterphung/";
const CONTACT_EMAIL = "carterphunginfo@gmail.com";
const EMAIL_HREF = `mailto:${CONTACT_EMAIL}`;

function ProjectIcon({ type }: { type: string }) {
  if (type === "game") return <Gamepad2 size={22} />;
  if (type === "cloud") return <Cloud size={22} />;
  if (type === "layers") return <Layers3 size={22} />;
  if (type === "map") return <MapPin size={22} />;
  if (type === "mobile") return <Terminal size={22} />;
  return <Sparkles size={22} />;
}

function ProjectCover({
  project,
  variant = "card",
}: {
  project: Project;
  variant?: "card" | "modal";
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`project-cover project-cover-${variant} accent-${project.accent}`}
    >
      {!failed && (
        <img
          src={project.coverImage}
          alt={`${project.title} project screenshot`}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}

      {failed && (
        <div className="project-cover-placeholder">
          <div className="project-cover-pixel">🐧</div>
          <span>PROJECT SCREENSHOT</span>
          <strong>{project.title}</strong>
          <small>
            Add your image at <code>public{project.coverImage}</code>
          </small>
        </div>
      )}

      <div className="project-cover-shade" />
      <span className="project-cover-label">
        {project.category} · {project.year}
      </span>
    </div>
  );
}

export default function App() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<Project | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try {
      return localStorage.getItem("pengu-theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("pengu-theme", theme);
    } catch {
      /* Storage may be unavailable; theme still works for this visit. */
    }
  }, [theme]);

  const visibleProjects = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter],
  );

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell" data-theme={theme}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-pixel">P</span>
          <span>
            pengu<span className="brand-dot">.</span>dev
          </span>
        </a>

        <button
          className="mobile-menu"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["Projects", "Resume", "About", "Skills", "Journey", "Contact"].map(
            (item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
                {item}
              </a>
            ),
          )}

          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
            LinkedIn
          </a>

          <a
            className="nav-cta"
            href="https://github.com/PenguGH"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ArrowUpRight size={14} />
          </a>

          <button
            className="theme-toggle"
            type="button"
            onClick={() =>
              setTheme((current) => (current === "dark" ? "light" : "dark"))
            }
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-pressed={theme === "light"}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            <span>{theme === "dark" ? "Light" : "Dark"} mode</span>
          </button>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" /> SOFTWARE DEVELOPER · CREATIVE
              BUILDER
            </div>

            <h1>
              Building cool things,
              <br />
              <span>one commit</span> at a time.
            </h1>

            <p className="hero-lede">
              Hey, I'm <strong>Carter</strong> — a Computer Science graduate who
              enjoys turning ideas into useful, thoughtful experiences across
              web, mobile, cloud, and games.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowDownRight size={17} />
              </a>

              <a
                className="button button-quiet"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={17} /> LinkedIn
              </a>

              <a className="button button-quiet" href={EMAIL_HREF}>
                <Mail size={17} /> Email me
              </a>
            </div>

            <div className="hero-meta">
              <span>
                <MapPin size={14} /> California, USA
              </span>
              <span>
                <GraduationCap size={15} /> B.S. Computer Science · 2025
              </span>
            </div>
          </div>

          <div className="hero-art">
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="hero-glow" />

            <img
              src="/pengu-mascot.png"
              alt="Pixel-art penguin developer mascot holding a laptop"
              className="mascot"
            />

            <div className="float-chip chip-code">
              <Code2 size={15} /> &lt; build /&gt;
            </div>

            <div className="float-chip chip-coffee">
              ☕ <span>debug fuel</span>
            </div>

            <div className="float-chip chip-pixel">
              ✦ <span>curiosity.exe</span>
            </div>

            <div className="hero-art-caption">
              YOUR FRIENDLY NEIGHBORHOOD DEVELOPER
            </div>
          </div>

          <a href="#projects" className="scroll-cue">
            <span className="scroll-line" /> SCROLL TO EXPLORE{" "}
            <ArrowDown size={13} />
          </a>
        </section>

        <section className="section-wrap section-block" id="projects">
          <div className="section-heading">
            <div>
              <div className="eyebrow">01 / SELECTED BUILDS</div>
              <h2>
                Things I've <span>made.</span>
              </h2>
              <p>
                A mix of shipped projects, team builds, and experiments. Each
                one taught me something new.
              </p>
            </div>

            <div className="section-count">
              {String(projects.length).padStart(2, "0")} <span>PROJECTS</span>
            </div>
          </div>

          <div className="filter-row" role="group" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f}
                className={filter === f ? "filter active" : "filter"}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {visibleProjects.map((project, i) => (
              <article
                className={`project-card accent-${project.accent}`}
                key={project.title}
                style={{ animationDelay: `${i * 55}ms` }}
              >
                <button
                  className="project-cover-button"
                  onClick={() => setActive(project)}
                  aria-label={`View ${project.title} screenshots`}
                >
                  <ProjectCover project={project} />
                </button>

                <div className="project-card-body">
                  <div className="project-top">
                    <div className="project-icon">
                      <ProjectIcon type={project.icon} />
                    </div>

                    <span className="project-year">
                      {project.year} <span>·</span> {project.category}
                    </span>

                    <button
                      className="card-open"
                      aria-label={`Open ${project.title} details`}
                      onClick={() => setActive(project)}
                    >
                      <ArrowUpRight size={17} />
                    </button>
                  </div>

                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="project-role">{project.role}</div>

                  <div className="tag-list">
                    {project.stack.map((s) => (
                      <span className="tag" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>

                  <button
                    className="text-link"
                    onClick={() => setActive(project)}
                  >
                    Read more <ArrowUpRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block" id="resume">
          <div className="section-heading">
            <div>
              <div className="eyebrow">02 / MY RESUME</div>
              <h2>
                My professional <span>journey.</span>
              </h2>
              <p>Interested in working together? Take a look at my resume.</p>
            </div>
          </div>

          <div className="hero-actions">
            <a
              className="button button-primary"
              href="/Carter_Phung_Resume_V9.pdf"
              target="_blank"
              rel="noreferrer"
            >
              View Resume <ExternalLink size={16} />
            </a>

            <a
              className="button button-quiet"
              href="/Carter_Phung_Resume_V9.pdf"
              download="Carter-Phung-Resume.pdf"
            >
              Download PDF <ArrowDown size={16} />
            </a>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section-wrap about-grid">
            <div className="about-visual">
              <div className="about-terminal">
                <div className="terminal-bar">
                  <span />
                  <span />
                  <span />
                  <label>about-carter.ts</label>
                </div>

                <div className="terminal-code">
                  <div>
                    <i>01</i> <b>const</b> developer = {"{"}
                  </div>
                  <div>
                    <i>02</i> &nbsp;name: <em>'Carter'</em>,
                  </div>
                  <div>
                    <i>03</i> &nbsp;degree: <em>'B.S. Computer Science'</em>,
                  </div>
                  <div>
                    <i>04</i> &nbsp;gradYear: <strong>2025</strong>,
                  </div>
                  <div>
                    <i>05</i> &nbsp;interests: [
                  </div>
                  <div>
                    <i>06</i> &nbsp;&nbsp;<em>'Full-stack'</em>,{" "}
                    <em>'Cloud'</em>,
                  </div>
                  <div>
                    <i>07</i> &nbsp;&nbsp;<em>'Game development'</em>
                  </div>
                  <div>
                    <i>08</i> &nbsp;],
                  </div>
                  <div>
                    <i>09</i> &nbsp;mindset: <em>'Always learning'</em>
                  </div>
                  <div>
                    <i>10</i> {"}"}
                  </div>
                  <div className="terminal-cursor">▌</div>
                </div>
              </div>

              <div className="about-sticker">
                🐧 <span>nice to meet you!</span>
              </div>
            </div>

            <div className="about-copy">
              <div className="eyebrow">02 / A LITTLE ABOUT ME</div>
              <h2>
                Curious by nature.
                <br />
                <span>Builder by habit.</span>
              </h2>

              <p>
                I'm a 2025 Computer Science graduate with a love for creating
                things — from full-stack applications and cloud-connected
                systems to mobile tools and little game worlds.
              </p>

              <p>
                I enjoy the whole process: understanding a problem, shaping an
                experience, building it with a team, and polishing the details
                until it feels right. I'm currently focused on growing as a
                software developer and finding opportunities to contribute,
                learn, and ship meaningful work.
              </p>

              <div className="about-facts">
                <div>
                  <strong>3.88</strong>
                  <span>GPA</span>
                </div>
                <div>
                  <strong>4+</strong>
                  <span>Areas explored</span>
                </div>
                <div>
                  <strong>∞</strong>
                  <span>Things to learn</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <div className="section-heading">
            <div>
              <div className="eyebrow">03 / MY TOOLBOX</div>
              <h2>
                Tools of the <span>trade.</span>
              </h2>
              <p>
                Technologies I've worked with across coursework, personal
                builds, and team projects.
              </p>
            </div>
            <div className="pixel-spark">✳</div>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon;

              return (
                <div className="skill-card" key={group.title}>
                  <div className="skill-title">
                    <span>
                      <Icon size={18} />
                    </span>
                    <h3>{group.title}</h3>
                  </div>

                  <div className="skill-chips">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <p className="skills-note">
            <Snowflake size={14} /> Skill tags represent hands-on exposure, not
            proficiency scores.
          </p>
        </section>

        <section className="journey-section" id="journey">
          <div className="section-wrap section-block">
            <div className="section-heading">
              <div>
                <div className="eyebrow">04 / THE JOURNEY SO FAR</div>
                <h2>
                  Learning by <span>doing.</span>
                </h2>
                <p>
                  A few milestones that shaped the way I build and collaborate.
                </p>
              </div>
            </div>

            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-marker">
                  <GraduationCap size={17} />
                </div>
                <div className="timeline-date">2021 — 2025</div>
                <div className="timeline-content">
                  <h3>B.S. in Computer Science</h3>
                  <p>
                    Completed a Computer Science degree with a 3.88 GPA,
                    building foundations in software engineering, algorithms,
                    data structures, cloud computing, and systems.
                  </p>
                  <span className="timeline-label">EDUCATION</span>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-marker">
                  <BriefcaseBusiness size={17} />
                </div>
                <div className="timeline-date">2024 — 2026</div>
                <div className="timeline-content">
                  <h3>Project teams & hackathons</h3>
                  <p>
                    Contributed to collaborative software projects spanning web,
                    mobile, cloud, and game development. Took on project
                    coordination and UI/UX responsibilities alongside
                    development teams.
                  </p>
                  <span className="timeline-label">COLLABORATION</span>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-marker">
                  <Sparkles size={17} />
                </div>
                <div className="timeline-date">ALWAYS ONGOING</div>
                <div className="timeline-content">
                  <h3>Building, experimenting, improving</h3>
                  <p>
                    Exploring full-stack engineering, cloud technologies,
                    creative coding, and indie game development — one project at
                    a time.
                  </p>
                  <span className="timeline-label">PERSONAL GROWTH</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-card">
            <div className="contact-stars">✦　·　✧　·　✦</div>
            <div className="eyebrow">05 / YOUR MOVE</div>
            <h2>
              Have a cool idea?
              <br />
              <span>Let's build it.</span>
            </h2>
            <p>
              I'm always happy to connect with fellow builders, talk about
              projects, or explore opportunities to work together.
            </p>

            <div className="contact-actions">
              <a className="button button-primary" href={EMAIL_HREF}>
                <Mail size={17} /> Email me <ArrowUpRight size={15} />
              </a>

              <a
                className="button button-quiet"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={17} /> Connect on LinkedIn{" "}
                <ArrowUpRight size={15} />
              </a>

              <a
                className="button button-quiet"
                href="https://github.com/PenguGH"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} /> GitHub <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="contact-mascot">🐧</div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-pixel">P</span>
          <span>
            pengu<span className="brand-dot">.</span>dev
          </span>
        </a>

        <span>
          Designed & built with curiosity <Heart size={12} className="heart" />{" "}
          · © {new Date().getFullYear()} Carter
        </span>

        <div className="footer-socials">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            LINKEDIN <ArrowUpRight size={12} />
          </a>

          <a href={EMAIL_HREF} aria-label="Email Carter">
            EMAIL <ArrowUpRight size={12} />
          </a>

          <a
            href="https://github.com/PenguGH"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            GITHUB <ArrowUpRight size={12} />
          </a>
        </div>

        {/* Easter egg: old portfolio */}
        <div className="footer-easter-egg">
          <a
            // href="https://YOUR-OLD-PORTFOLIO-URL"
            href="https://pengugh.github.io/personal-website/"
            target="_blank"
            rel="noreferrer"
          >
            psst... my old portfolio is still around 👀
          </a>
        </div>
      </footer>

      {active && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setActive(null);
          }}
        >
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <button
              className="modal-close"
              onClick={() => setActive(null)}
              aria-label="Close details"
            >
              <X size={19} />
            </button>

            <div className="eyebrow">PROJECT CASE FILE / {active.year}</div>
            <ProjectCover project={active} variant="modal" />

            <div className="modal-title-row">
              <div className={`project-icon accent-${active.accent}`}>
                <ProjectIcon type={active.icon} />
              </div>

              <div>
                <h2 id="modal-title">{active.title}</h2>
                <p>{active.role}</p>
              </div>
            </div>

            <p className="modal-summary">{active.summary}</p>
            <h4>What I contributed</h4>

            <ul>
              {active.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>

            <div className="tag-list">
              {active.stack.map((s) => (
                <span className="tag" key={s}>
                  {s}
                </span>
              ))}
            </div>

            {active.gallery && active.gallery.length > 0 && (
              <div className="project-gallery">
                <h4>More screenshots</h4>

                <div className="project-gallery-grid">
                  {active.gallery.map((src, index) => (
                    <figure key={src}>
                      <img
                        src={src}
                        alt={`${active.title} screenshot ${index + 1}`}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.parentElement?.classList.add(
                            "gallery-image-missing",
                          );
                          e.currentTarget.style.display = "none";
                        }}
                      />
                      <figcaption>{src.split("/").pop()}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}

            <div className="modal-links">
              {active.github && (
                <a
                  className="button button-quiet"
                  href={active.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={16} /> Source code <ExternalLink size={14} />
                </a>
              )}

              {active.demo && (
                <a
                  className="button button-primary"
                  href={active.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live demo <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
