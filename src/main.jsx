import React from 'react';
import { createRoot } from 'react-dom/client';

import {
  ArrowDownRight,
  ArrowUpRight,
  Mail,
  Menu,
  Terminal,
  Workflow,
  Container,
  Activity,
  Cloud,
  GitBranch,
  Server,
  ExternalLink,
  Play,
  X,
  Award
} from 'lucide-react';

import './style.css';

// ========================================
// CUSTOM GITHUB ICON
// ========================================

function GithubIcon({ size = 17 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.23-1.65-1.23-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.04-1.14 3.04-1.14.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.02.75 2.06v3.12c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

// ========================================
// CUSTOM LINKEDIN ICON
// ========================================

function LinkedinIcon({ size = 17 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.1 18.9H5.13V9.35H8.1v9.55ZM6.62 8.05a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.25 10.85H15.9v-4.65c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.6V9.35h2.84v1.3h.04c.4-.75 1.36-1.55 2.8-1.55 2.99 0 3.59 1.97 3.59 4.53v5.27Z" />
    </svg>
  );
}

// ========================================
// PROJECT DATA
// ========================================

const projects = [
  {
    number: '01',
    title: 'JENKINS DEPLOYMENT PORTAL',
    category: 'CONTINUOUS INTEGRATION / DELIVERY',

    description:
      'Automated application build and delivery with a repeatable pipeline, reducing manual deployment steps and making releases easier to validate.',

    stack: ['Jenkins', 'GitHub', 'Docker'],

    icon: <Workflow size={25} strokeWidth={1.6} />,

    image: '/images/projects/jenkins.jpeg',

    video: 'images/projects/video3.webm',

    link:
      'https://github.com/maryamkhanum0632/jenkins-deployment-portal',

    tone: 'lime'
  },

  {
    number: '02',
    title: 'DOCKER COMPOSE TASK APP',
    category: 'CONTAINERS / DEPLOYMENT',

    description:
      'Packaged an application into a Docker image and ran it in an isolated container with explicit port mapping and a reproducible setup.',

    stack: ['Docker', 'Linux', 'Nginx'],

    icon: <Container size={25} strokeWidth={1.6} />,

    image: '/images/projects/docker.jpeg',

    video: '/images/projects/video1.webm',

    link:
      'https://github.com/maryamkhanum0632/docker-compose-task-app',

    tone: 'blue'
  },

  {
    number: '03',
    title: 'SYSTEM MONITORING DASHBOARD',
    category: 'OBSERVABILITY / METRICS',

    description:
      'A monitoring dashboard for tracking CPU, memory, disk and uptime, with clear status indicators and quick troubleshooting insights.',

    stack: ['React', 'Node.js', 'System Metrics'],

    icon: <Activity size={25} strokeWidth={1.6} />,

    image: '/images/projects/dashboard.jpeg',

    video: '/images/projects/vedio2.webm',

    link:
      'https://github.com/maryamkhanum0632/system-monitoring-dashboard',

    tone: 'pink'
  }
  ,
  {
    number: '04',
    title: 'MONITORX MONITORING PLATFORM',
    category: 'MONITORING / CENTRALIZED LOGGING',

    description:
      'Built a complete server monitoring and centralized logging platform with real-time metrics, container monitoring, Grafana dashboards, automated CPU alerts and CI pipeline.',

    stack: [
      'Docker',
      'Prometheus',
      'Grafana',
      'Loki',
      'Alertmanager',
      'GitHub Actions'
    ],

    icon: <Activity size={25} strokeWidth={1.6} />,

    image: '/images/projects/a.jpeg',

    video: '/images/projects/video4.webm',

    link:
      'https://github.com/maryamkhanum0632/monitorx-server-monitoring',

    tone: 'blue'
  }

  ,
  {
    number: '05',
    title: 'EXPENSE TRACKER DEVOPS PROJECT',
    category: 'CI/CD / CONTAINERIZATION / MONITORING',

    description:
      'Built and containerized a React Expense Tracker application using Docker, Docker Compose and Nginx. Automated builds with GitHub Actions and Jenkins, and monitored container resources using Prometheus and Grafana.',

    stack: [
      'React',
      'Docker',
      'Docker Compose',
      'Nginx',
      'GitHub Actions',
      'Jenkins',
      'Prometheus',
      'Grafana'
    ],

    icon: <Activity size={25} strokeWidth={1.6} />,

    image: '/images/projects/m.jpeg',

    video: '/images/projects/video5.webm',

    link:
      'https://github.com/maryamkhanum0632/expense-tracker',

    tone: 'lime'
  }


  ,
  {
    number: '06',
    title: 'DEVOPSX AUTOMATION PLATFORM',
    category: 'END-TO-END DEVOPS / AUTOMATION',

    description:
      'Built a DevOps automation platform demonstrating CI/CD, Docker containerization, Jenkins pipelines, Terraform infrastructure provisioning, Ansible automation, Kubernetes manifests, Prometheus monitoring, Grafana dashboards and centralized logging.',

    stack: [
      'Docker',
      'Jenkins',
      'GitHub Actions',
      'Terraform',
      'Ansible',
      'Kubernetes',
      'Prometheus',
      'Grafana',
      'Loki'
    ],

    icon: <Workflow size={25} strokeWidth={1.6} />,

    image: '/images/projects/6.jpeg',

    video: '/images/projects/video6.webm',

    link:
      'https://github.com/maryamkhanum0632/DevOpsX',

    tone: 'orange'
  }


];

// ========================================
// VIDEO MODAL
// ========================================

function VideoModal({ project, onClose }) {
  const [videoError, setVideoError] = React.useState(false);

  React.useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const videoType = project.video?.toLowerCase().endsWith('.mp4')
    ? 'video/mp4'
    : project.video?.toLowerCase().endsWith('.webm')
      ? 'video/webm'
      : '';

  return (
    <div
      className="video-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="video-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} demonstration`}
      >
        <div className="video-modal-header">
          <div>
            <span className="video-modal-label">
              PROJECT DEMONSTRATION
            </span>

            <h2>{project.title}</h2>
          </div>

          <button
            type="button"
            className="video-close"
            onClick={onClose}
            aria-label="Close video"
          >
            <X size={22} />
          </button>
        </div>

        {project.video && !videoError ? (
          <video
            key={project.video}
            className="demo-video"
            controls
            autoPlay
            playsInline
            preload="metadata"
            onError={() => setVideoError(true)}
          >
            <source
              src={project.video}
              type={videoType || undefined}
            />

            Your browser does not support HTML video.
          </video>
        ) : (
          <div className="video-unavailable">
            <Play size={34} />

            <h3>
              {project.video
                ? 'Video could not be loaded'
                : 'Demo video coming soon'}
            </h3>

            <p>
              {project.video
                ? 'Check that the video file exists at the configured path and that your browser supports its format.'
                : 'A demonstration video has not been added yet. You can still explore the project repository.'}
            </p>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              VIEW GITHUB REPOSITORY ↗
            </a>
          </div>
        )}

        <div className="video-modal-footer">
          <p>{project.description}</p>

          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            VIEW GITHUB REPOSITORY ↗
          </a>
        </div>
      </div>
    </div>
  );
}

// ========================================
// CERTIFICATES DATA
// ========================================

const certificates = [
  {
    number: '01',
    title: 'AI COURSE CERTIFICATE',
    category: 'ARTIFICIAL INTELLIGENCE',
    provider: 'HP LIFE',
    date: 'Your Completion Date',
    image: '/images/projects/AI.jpeg',
    file: '/images/projects/certificate%20image1.jpeg',
    tone: 'lime'
  },

  {
    number: '02',
    title: 'PYTHON COURSE CERTIFICATE',
    category: 'PYTHON PROGRAMMING',
    provider: 'IBM',
    date: 'Your Completion Date',
    image: '/images/projects/python.jpeg',
    file: '/images/projects/certificate%20image2.jpeg',
    tone: 'blue'
  },

  {
    number: '03',
    title: 'PROJECT COURSE CERTIFICATE',
    category: 'PROJECT COMPLETION',
    provider: 'Great Stack',
    date: 'Your Completion Date',
    image: '/images/projects/jpeg',
    file: '/images/projects/certificate%20image3.jpeg',
    tone: 'pink'
  }
];

// ========================================
// CERTIFICATES SECTION
// ========================================

function CertificatesSection() {
  return (
    <section
      className="certificates-section section-wrap"
      id="certificates"
    >
      <div className="section-kicker">
        <span>04 / CERTIFICATIONS</span>
        <span>COURSES & CONTINUOUS LEARNING</span>
      </div>

      <div className="certificates-heading">
        <div>
          <p className="certificate-eyebrow">
            LEARNING NEVER STOPS
          </p>

          <h2>
            COURSES &amp;
            <br />
            <span>CERTIFICATES.</span>
          </h2>
        </div>

        <p className="certificates-description">
          A collection of courses and certifications documenting
          my technical learning, practical skills, and commitment
          to continuous improvement.
        </p>
      </div>

      <div className="certificate-grid">
        {certificates.map((certificate) => (
          <article
            className="certificate-card"
            key={certificate.number}
          >
            <a
              className={`project-visual certificate-visual ${certificate.tone}`}
              href={certificate.file}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${certificate.title}`}
            >
              <img
                className="project-image certificate-image"
                src={certificate.image}
                alt={`${certificate.title} from ${certificate.provider}`}
                loading="lazy"
                onError={(event) => {
                  console.error(
                    'Could not load certificate image:',
                    event.currentTarget.src
                  );
                }}
              />

              <span className="project-number">
                CERTIFICATE / {certificate.number}
              </span>

              <span className="project-play" aria-hidden="true">
                <ExternalLink size={18} />
                <span>VIEW CERTIFICATE</span>
              </span>
            </a>

            <div className="certificate-info">
              <div className="certificate-category-row">
                <span className="certificate-category">
                  {certificate.category}
                </span>

                <span className="certificate-status">
                  <span />
                  LEARNING
                </span>
              </div>

              <h3>{certificate.title}</h3>

              <div className="certificate-details">
                <div>
                  <span>ISSUED BY</span>

                  <p>{certificate.provider}</p>
                </div>

                <div>
                  <span>COMPLETED</span>

                  <p>{certificate.date}</p>
                </div>
              </div>

              <a
                className="certificate-link"
                href={certificate.file}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>VIEW CERTIFICATE</span>

                <ExternalLink size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="certificate-bottom-note">
        <span className="certificate-note-icon">
          <Award size={18} />
        </span>

        <p>
          <strong>CONTINUOUS LEARNING.</strong>
          {' '}Building knowledge through courses, practice,
          and hands-on technical projects.
        </p>

        <span className="certificate-note-index">
          03 / 03
        </span>
      </div>
    </section>
  );
}

// ========================================
// SKILLS
// ========================================

const skills = [
  [
    '01',
    'Linux & Shell',
    'System administration, permissions, processes, logs'
  ],

  [
    '02',
    'Containers',
    'Docker images, containers, volumes, networking'
  ],

  [
    '03',
    'CI/CD',
    'Jenkins, GitHub Actions, build-test-deploy workflows'
  ],

  [
    '04',
    'Cloud & IaC',
    'AWS fundamentals, Terraform, infrastructure basics'
  ],

  [
    '05',
    'Orchestration',
    'Kubernetes fundamentals, deployments, services'
  ],

  [
    '06',
    'Monitoring',
    'Metrics, logs, alerts and troubleshooting'
  ]
];

// ========================================
// DEVOPS TICKER
// ========================================

const tickerItems = [
  'DEVOPS AUTOMATION',
  'CI/CD PIPELINES',
  'DOCKER & CONTAINERS',
  'JENKINS',
  'KUBERNETES',
  'CLOUD INFRASTRUCTURE',
  'MONITORING & OBSERVABILITY',
  'LINUX & SHELL',
  'TERRAFORM',
  'AUTOMATE. DEPLOY. MONITOR.'
];

function TickerGroup({ duplicate = false }) {
  return (
    <div
      className="ticker-group"
      aria-hidden={duplicate ? 'true' : undefined}
    >
      {tickerItems.map((item) => (
        <React.Fragment
          key={`${duplicate ? 'duplicate-' : ''}${item}`}
        >
          <span>{item}</span>

          <b aria-hidden="true">✳</b>
        </React.Fragment>
      ))}
    </div>
  );
}

// ========================================
// ANIMATED INTRO SCREEN
// ========================================

function IntroScreen({ onEnter }) {
  const [bootLines, setBootLines] = React.useState(0);

  React.useEffect(() => {
    const timer = window.setInterval(() => {
      setBootLines((current) =>
        current >= 5 ? 0 : current + 1
      );
    }, 850);

    return () => window.clearInterval(timer);
  }, []);

  const terminalLines = [
    '$ initializing devops-portfolio...',
    '✓ loading linux & automation tools',
    '✓ connecting CI/CD workflows',
    '✓ checking containers and cloud',
    '✓ portfolio ready for deployment'
  ];

  return (
    <section
      className="intro-screen"
      aria-label="Portfolio introduction"
    >
      <div
        className="intro-background-grid"
        aria-hidden="true"
      />

      <div
        className="intro-orb intro-orb-one"
        aria-hidden="true"
      />

      <div
        className="intro-orb intro-orb-two"
        aria-hidden="true"
      />

      <header className="intro-topbar">
        <a
          className="intro-brand"
          href="#intro"
          aria-label="Maryam Khanum home"
        >
          <span className="intro-brand-mark">
            M<span>K</span>
          </span>

          <span>
            PORTFOLIO
            <span className="intro-brand-dot">.</span>
          </span>
        </a>

        <span className="intro-status">
          <i />
          AVAILABLE FOR OPPORTUNITIES
        </span>
      </header>

      <div className="intro-content" id="intro">
        <div className="intro-copy">
          <p className="intro-eyebrow">
            <span />
            HELLO WORLD — WELCOME TO MY SPACE
          </p>

          <h1>
            Maryam
            <br />
            <span>Khanum.</span>
          </h1>

          <div className="intro-role">
            <span className="intro-role-line" />
            JUNIOR DEVOPS ENGINEER
          </div>

          <p className="intro-description">
            Building reliable workflows through automation,
            CI/CD, containers, and cloud technologies.
            Learning by building real-world projects.
          </p>

          <div className="intro-tags">
            <span>LINUX</span>
            <span>DOCKER</span>
            <span>CI/CD</span>
            <span>CLOUD</span>
          </div>

          <button
            className="intro-enter"
            onClick={onEnter}
          >
            ENTER PORTFOLIO
            <ArrowDownRight size={19} />
          </button>

          <p className="intro-hint">
            KARACHI, PAKISTAN
            <span>·</span>
            OPEN TO JUNIOR OPPORTUNITIES
          </p>
        </div>

        <div className="intro-visual">
          {/* PROFILE PHOTO ADDED HERE */}

          <div className="intro-photo-frame">
            <div className="intro-photo-placeholder">
              <img
                src="/images/ma.jpeg"
                alt="Maryam Khanum"
                className="intro-profile-photo"
              />
            </div>

            <span className="intro-frame-corner intro-corner-tl" />
            <span className="intro-frame-corner intro-corner-br" />
          </div>

          <div className="intro-terminal">
            <div className="intro-terminal-head">
              <div className="intro-terminal-dots">
                <i />
                <i />
                <i />
              </div>

              <span>maryam@devops: ~</span>

              <Terminal size={15} />
            </div>

            <div className="intro-terminal-body">
              {terminalLines.slice(0, bootLines).map(
                (line, index) => (
                  <p
                    key={line}
                    className={
                      index === 0
                        ? 'terminal-command'
                        : 'terminal-success'
                    }
                  >
                    {line}
                  </p>
                )
              )}

              <p className="terminal-cursor">
                {bootLines >= 5 ? '➜ ready_' : '➜ building_'}
                <span />
              </p>
            </div>
          </div>

          <div className="intro-float-chip intro-chip-top">
            <span>01</span>
            AUTOMATE
          </div>

          <div className="intro-float-chip intro-chip-bottom">
            <span>02</span>
            DEPLOY
          </div>
        </div>
      </div>

      <footer className="intro-footer">
        <span>
          DEV<span className="intro-footer-slash">/</span>OPS PORTFOLIO
        </span>

        <span>DESIGNED TO SHIP. BUILT TO LEARN.</span>

        <span>© 2026</span>
      </footer>
    </section>
  );
}

// ========================================
// MAIN APP
// ========================================

function App() {
  const [showIntro, setShowIntro] = React.useState(true);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [activeVideo, setActiveVideo] = React.useState(null);

  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowIntro(false);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  if (showIntro) {
    return (
      <IntroScreen
        onEnter={() => setShowIntro(false)}
      />
    );
  }

  return (
    <>
      {/* NAVIGATION */}

      <header className="topbar">
        <a
          className="wordmark"
          href="#home"
          onClick={closeMenu}
        >
          DEV<span>/</span>OPS
          <span className="wordmark-dot">.</span>
        </a>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Menu size={21} />
        </button>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#about" onClick={closeMenu}>
            About
          </a>

          <a href="#skills" onClick={closeMenu}>
            Capabilities
          </a>

          <a href="#work" onClick={closeMenu}>
            Selected work
          </a>

          <a href="#certificates" onClick={closeMenu}>
            Certificates
          </a>

          <a
            href="#contact"
            className="nav-contact"
            onClick={closeMenu}
          >
            LET'S TALK
            <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}

        <section className="hero section-wrap" id="home">
          <div className="hero-meta">
            <span className="status-dot" />

            OPEN TO JUNIOR DEVOPS OPPORTUNITIES

            <span className="meta-right">
              KARACHI, PAKISTAN · 2026
            </span>
          </div>

          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                HELLO, I'M A DEVOPS ENGINEER IN THE MAKING
              </p>

              <h1>
                I BUILD.
                <br />
                I AUTOMATE.
                <br />
                <span>I DEPLOY.</span>
              </h1>

              <p className="hero-description">
                Turning manual workflows into reliable,
                repeatable delivery. I work across Linux,
                containers, CI/CD and infrastructure to help
                applications ship with confidence.
              </p>

              <div className="hero-actions">
                <a
                  className="button button-dark"
                  href="#work"
                >
                  EXPLORE MY WORK
                  <ArrowDownRight size={17} />
                </a>

                <a
                  className="text-link"
                  href="#contact"
                >
                  GET IN TOUCH
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            {/* HERO ILLUSTRATION */}

            <div
              className="hero-art"
              aria-label="Abstract DevOps pipeline illustration"
            >
              <div className="art-label label-top">
                DELIVERY SYSTEM / 001
              </div>

              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />

              <div className="pipeline-node node-git">
                <GitBranch size={20} />
                <span>CODE</span>
              </div>

              <div className="pipeline-node node-build">
                <Terminal size={20} />
                <span>BUILD</span>
              </div>

              <div className="pipeline-node node-deploy">
                <Cloud size={21} />
                <span>DEPLOY</span>
              </div>

              <div className="pipeline-line line-one" />
              <div className="pipeline-line line-two" />

              <div className="art-center">
                <Server size={34} />
                <span>SHIP IT</span>
                <small>REPEATABLE BY DESIGN</small>
              </div>

              <div className="art-label label-bottom">
                COMMIT → BUILD → TEST → DEPLOY
              </div>

              <div className="art-index">D/01</div>
            </div>
          </div>

          {/* TICKER */}

          <div
            className="ticker"
            aria-label="DevOps tools and capabilities"
          >
            <div className="ticker-track">
              <TickerGroup />
              <TickerGroup duplicate />
            </div>
          </div>
        </section>

        {/* ABOUT */}

        <section className="intro section-wrap" id="about">
          <div className="section-kicker">
            <span>01 / ABOUT ME</span>
            <span>MY JOURNEY INTO DEVOPS</span>
          </div>

          <div className="intro-grid">
            <h2>
              LESS MANUAL WORK.
              <br />
              <span>MORE RELIABLE</span>
              <br />
              DELIVERY.
            </h2>

            <div className="intro-body">
              <p className="lead">
                My journey started with Web Development, where I
                learned how websites and applications are built.
              </p>

              <p>
                As I explored development, I became curious about
                what happens behind the scenes — how applications
                are deployed, infrastructure is managed, and
                software delivery is automated.
              </p>

              <p>
                This curiosity led me to DevOps. I started building
                practical skills through hands-on projects using
                Linux, Git, Docker, Jenkins, CI/CD, AWS, Terraform,
                Kubernetes, Prometheus, and Grafana.
              </p>

              <p>
                Today, I am focused on growing as a Junior DevOps
                Engineer. I believe in continuous learning,
                practical problem-solving, and building reliable
                solutions. I am eager to contribute, learn from
                experienced teams, and make a meaningful impact.
              </p>

              <a className="underlined-link" href="#skills">
                EXPLORE MY SKILLS
                <ArrowDownRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* SKILLS */}

        <section
          className="skills-section section-wrap"
          id="skills"
        >
          <div className="section-kicker">
            <span>02 / CAPABILITIES</span>
            <span>TOOLS ARE A MEANS, NOT THE GOAL</span>
          </div>

          <div className="skills-heading">
            <h2>
              MY TOOLKIT<span>.</span>
            </h2>

            <p>
              Core technologies I’m learning and applying
              through hands-on labs and projects.
            </p>
          </div>

          <div className="skill-list">
            {skills.map(([number, title, description]) => (
              <div className="skill-row" key={number}>
                <span className="skill-num">
                  {number}
                </span>

                <h3>{title}</h3>

                <p>{description}</p>

                <ArrowUpRight
                  className="skill-arrow"
                  size={19}
                />
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}

        <section
          className="work-section section-wrap"
          id="work"
        >
          <div className="section-kicker">
            <span>03 / SELECTED WORK</span>
            <span>LEARN BY BUILDING</span>
          </div>

          <div className="work-heading">
            <h2>
              RECENT
              <br />
              <span>PROJECTS.</span>
            </h2>

            <p>
              Small, practical builds that demonstrate how
              I approach automation, deployment and visibility.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article
                className="project-card"
                key={project.number}
              >
                <button
                  type="button"
                  className={`project-visual ${project.tone}`}
                  onClick={() => setActiveVideo(project)}
                  aria-label={
                    project.video
                      ? `Watch ${project.title} demonstration`
                      : `View ${project.title} demonstration details`
                  }
                >
                  <img
                    className="project-image"
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    onError={(event) => {
                      console.error(
                        'Could not load project image:',
                        event.currentTarget.src
                      );
                    }}
                  />

                  <span className="project-number">
                    PROJECT / {project.number}
                  </span>

                  <span
                    className="project-play"
                    aria-hidden="true"
                  >
                    <Play size={20} fill="currentColor" />

                    <span>
                      {project.video
                        ? 'WATCH DEMO'
                        : 'COMING SOON'}
                    </span>
                  </span>
                </button>

                <div className="project-info">
                  <div className="project-category">
                    {project.category}
                  </div>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="stack">
                    {project.stack.map((technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <button
                      type="button"
                      className="project-video-link"
                      onClick={() => setActiveVideo(project)}
                    >
                      <Play size={14} />

                      {project.video
                        ? 'WATCH DEMO'
                        : 'DEMO DETAILS'}
                    </button>

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      VIEW REPOSITORY
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="project-note">
            NOTE: Make sure the repository links point to your
            actual GitHub projects before publishing.
          </p>
        </section>

        {/* CERTIFICATES */}

        <CertificatesSection />

        {/* PRINCIPLES */}

        <section className="principles section-wrap">
          <div className="section-kicker">
            <span>05 / PRINCIPLES</span>
            <span>HOW I THINK</span>
          </div>

          <div className="principle-grid">
            <div>
              <span className="principle-symbol">↗</span>

              <h3>Automate the repeatable.</h3>

              <p>
                Reduce repetitive work with scripts and pipelines
                that are easy to understand and maintain.
              </p>
            </div>

            <div>
              <span className="principle-symbol">◎</span>

              <h3>Make systems visible.</h3>

              <p>
                Use logs, metrics and clear signals to spot issues
                early and troubleshoot with context.
              </p>
            </div>

            <div>
              <span className="principle-symbol">⌘</span>

              <h3>Document the journey.</h3>

              <p>
                Keep setup steps, architecture and decisions clear
                so projects are reproducible.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT */}

        <section
          className="contact-section section-wrap"
          id="contact"
        >
          <div className="contact-card">
            <div className="contact-top">
              <span>06 / CONTACT</span>
              <span>YOUR NEXT TEAMMATE?</span>
            </div>

            <p className="eyebrow">
              LET'S BUILD SOMETHING RELIABLE
            </p>

            <h2>
              GOOD SYSTEMS
              <br />
              START WITH A <span>CONVERSATION.</span>
            </h2>

            <p className="contact-copy">
              Looking for a junior DevOps opportunity,
              a collaborative project, or a chance to learn
              from a great engineering team.
            </p>

            <a
              className="button button-light"
              href="mailto:maryamkhanum48@gmail.com"
            >
              EMAIL ME
              <Mail size={16} />
            </a>

            <div className="contact-links">
              <a
                href="https://github.com/maryamkhanum0632"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon size={17} />
                GITHUB
                <ArrowUpRight size={13} />
              </a>

              <a
                href="https://www.linkedin.com/in/maryam-khanum-99861a350/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedinIcon size={17} />
                LINKEDIN
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="footer section-wrap">
        <a className="wordmark" href="#home">
          DEV<span>/</span>OPS
          <span className="wordmark-dot">.</span>
        </a>

        <p>DESIGNED TO SHIP. BUILT TO LEARN.</p>

        <a href="#home" className="back-top">
          BACK TO TOP ↑
        </a>

        <small>© 2026 · DEVOPS PORTFOLIO</small>
      </footer>

      {/* VIDEO POPUP */}

      {activeVideo && (
        <VideoModal
          project={activeVideo}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />); 
