import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

/* ─── Project Data ─── */
const projects = [
  {
    num: '01',
    slug: 'halcyonflow',
    title: 'HALCYONFLOW',
    subtitle: 'Enterprise Workflow Automation Platform',
    description:
      'A Zapier/Camunda-style workflow automation engine with a custom rule parser, workflow versioning, JSONB audit logs, async execution via Java 21 Virtual Threads, and full Docker deployment.',
    stack: [
      'Java 21',
      'Spring Boot 3.2',
      'Spring Security',
      'PostgreSQL 15',
      'React 18',
      'TypeScript',
      'Vite',
      'TailwindCSS',
      'Zustand',
      'JWT',
      'MapStruct',
      'JUnit 5',
      'Mockito',
      'Docker Compose',
      'Flyway',
    ],
    features: [
      { label: 'Custom Rule Parser', detail: 'ExpressionParser with complex operator support for workflow conditions' },
      { label: 'Workflow Versioning', detail: 'Full version history with rollback capabilities for all workflow definitions' },
      { label: 'JSONB Audit Logs', detail: 'Comprehensive audit trail stored in PostgreSQL JSONB for flexible querying' },
      { label: 'Dry-Run Simulator', detail: 'Test workflow execution without side effects before deploying to production' },
      { label: 'Workflow Health Check', detail: 'Real-time monitoring of workflow execution status and system health' },
      { label: 'Async Execution', detail: 'Java 21 Virtual Threads for non-blocking parallel workflow processing' },
    ],
    flow: ['USER', 'REACT', 'REST API', 'SPRING BOOT', 'POSTGRESQL', 'DOCKER'],
    proof: '53/53 TESTS PASSING',
    accentColor: '#ff6b35',
    github: 'https://github.com/mrx798/HalcyonFlow',
  },
  {
    num: '02',
    slug: 'lifepulse',
    title: 'LIFEPULSE',
    subtitle: 'Real-Time Blood Donor Locator',
    description:
      'A location-based donor-hospital matching application for emergency blood requirements, with real-time alerts connecting donors to hospitals when every second counts.',
    stack: ['Node.js', 'HTML5', 'CSS3', 'JavaScript', 'MySQL'],
    features: [
      { label: 'Location Matching', detail: 'Real-time geolocation-based matching of donors to nearby hospitals' },
      { label: 'Emergency Alerts', detail: 'Instant notification system for urgent blood type requirements' },
      { label: 'Research Published', detail: '"Life Pulse: A Smart Blood Donor Locator" — IRJAEH, 2026' },
    ],
    flow: [],
    proof: 'PUBLISHED RESEARCH PAPER',
    accentColor: '#e63946',
    github: 'https://github.com/mrx798/Life_Pulse',
  },
  {
    num: '03',
    slug: 'intelli-credit',
    title: 'INTELLI-CREDIT',
    subtitle: 'AI-Powered Corporate Credit Decisioning',
    description:
      'AI-driven corporate credit assessment combining OCR document processing, fraud detection, financial analytics, and Random Forest ML models for automated credit decisions.',
    stack: ['React', 'Python', 'OCR', 'Random Forest', 'Fraud Detection', 'HTML5', 'CSS3'],
    features: [
      { label: 'OCR Processing', detail: 'Automated document extraction from financial statements and corporate filings' },
      { label: 'Fraud Detection', detail: 'ML-powered anomaly detection for identifying suspicious credit applications' },
      { label: 'Random Forest Model', detail: 'Ensemble learning for accurate credit risk scoring and decision automation' },
    ],
    flow: [],
    proof: 'AI/ML + FINTECH',
    accentColor: '#4361ee',
    github: 'https://github.com/mrx798/Ai_Credit_Decisioning_Engine',
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const projectRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      projectRefs.current.forEach((projectEl, i) => {
        if (!projectEl) return;

        // Pin each project
        ScrollTrigger.create({
          trigger: projectEl,
          start: 'top top',
          end: `+=${window.innerHeight * 2}`,
          pin: true,
          pinSpacing: true,
        });

        // Chapter number sweep
        const numEl = projectEl.querySelector('.project__num');
        if (numEl) {
          gsap.fromTo(
            numEl,
            { x: '-100%', opacity: 0 },
            {
              x: '0%',
              opacity: 0.06,
              duration: 1.5,
              ease: 'power4.out',
              scrollTrigger: {
                trigger: projectEl,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }

        // Title entrance
        const titleEl = projectEl.querySelector('.project__title');
        if (titleEl) {
          gsap.fromTo(
            titleEl,
            { y: 80, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: projectEl,
                start: 'top 70%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }

        // Content reveal
        const contentEls = projectEl.querySelectorAll('.project__reveal');
        gsap.fromTo(
          contentEls,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.15,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: projectEl,
              start: 'top 50%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Feature cards stagger
        const featureCards = projectEl.querySelectorAll('.project__feature');
        gsap.fromTo(
          featureCards,
          { y: 30, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: projectEl,
              start: 'top 30%',
              end: `+=${window.innerHeight}`,
              scrub: 1,
            },
          }
        );

        // Flow animation for HalcyonFlow
        if (i === 0) {
          const flowNodes = projectEl.querySelectorAll('.project__flow-node');
          const flowLines = projectEl.querySelectorAll('.project__flow-line');

          gsap.fromTo(
            flowNodes,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.15,
              scrollTrigger: {
                trigger: projectEl,
                start: 'top 20%',
                end: `+=${window.innerHeight * 0.8}`,
                scrub: 1,
              },
            }
          );

          gsap.fromTo(
            flowLines,
            { scaleX: 0 },
            {
              scaleX: 1,
              stagger: 0.1,
              scrollTrigger: {
                trigger: projectEl,
                start: 'top 20%',
                end: `+=${window.innerHeight * 0.8}`,
                scrub: 1,
              },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="projects-section">
      <div className="projects-section__label">
        <span className="chapter-label">04 — PROJECTS</span>
      </div>

      {projects.map((project, i) => (
        <div
          key={project.slug}
          className={`project project--${project.slug}`}
          ref={(el) => { if (el) projectRefs.current[i] = el; }}
          style={{ '--project-accent': project.accentColor } as React.CSSProperties}
          data-cursor-project
          data-cursor="VIEW PROJECT"
        >
          {/* Giant background number */}
          <div className="project__num font-display">{project.num}</div>

          <div className="project__content">
            {/* Header */}
            <div className="project__header">
              <span className="project__num-label font-mono">{project.num}</span>
              <h3 className="project__title font-display">{project.title}</h3>
              <p className="project__subtitle font-mono project__reveal">{project.subtitle}</p>
            </div>

            {/* Description */}
            <p className="project__description font-body project__reveal">
              {project.description}
            </p>

            {/* Architecture Flow (HalcyonFlow only) */}
            {project.flow.length > 0 && (
              <div className="project__flow project__reveal">
                {project.flow.map((node, j) => (
                  <div key={j} className="project__flow-item">
                    <div className="project__flow-node font-mono">{node}</div>
                    {j < project.flow.length - 1 && (
                      <div className="project__flow-line" />
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Features */}
            <div className="project__features">
              {project.features.map((feat, j) => (
                <div key={j} className="project__feature card">
                  <h4 className="project__feature-label font-mono text-accent">{feat.label}</h4>
                  <p className="project__feature-detail font-body">{feat.detail}</p>
                </div>
              ))}
            </div>

            {/* Stack */}
            <div className="project__stack project__reveal">
              {project.stack.map((tech, j) => (
                <span key={j} className="tag">{tech}</span>
              ))}
            </div>

            {/* Proof point */}
            <div className="project__proof font-mono project__reveal">
              <span className="project__proof-dot" style={{ background: project.accentColor }} />
              {project.proof}
            </div>

            {/* GitHub link */}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project__link magnetic-btn--outline magnetic-btn"
              data-cursor="OPEN GITHUB →"
            >
              <span>VIEW ON GITHUB</span>
            </a>
          </div>
        </div>
      ))}
    </section>
  );
}
