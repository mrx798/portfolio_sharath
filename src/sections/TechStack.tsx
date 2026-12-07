import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './TechStack.css';

gsap.registerPlugin(ScrollTrigger);

interface TechNode {
  id: string;
  label: string;
  icon: string;
  sub: string[];
  color: string;
}

const pipeline: TechNode[] = [
  {
    id: 'java',
    label: 'JAVA',
    icon: '☕',
    sub: ['Java 21', 'Virtual Threads', 'OOP', 'Collections', 'Stream API'],
    color: '#00e5a0',
  },
  {
    id: 'spring',
    label: 'SPRING BOOT',
    icon: '🍃',
    sub: ['Spring MVC', 'Spring AOP', 'Spring Security', 'Spring Data JPA', 'Hibernate'],
    color: '#00e5a0',
  },
  {
    id: 'api',
    label: 'REST API',
    icon: '⟷',
    sub: ['RESTful Design', 'JWT Auth', 'Postman', 'API Contracts', 'Error Handling'],
    color: '#00e5a0',
  },
  {
    id: 'database',
    label: 'DATABASE',
    icon: '◉',
    sub: ['PostgreSQL', 'MySQL', 'JSONB', 'Flyway Migrations', 'Query Optimization'],
    color: '#00e5a0',
  },
  {
    id: 'frontend',
    label: 'FRONTEND',
    icon: '◧',
    sub: ['React 18', 'TypeScript', 'HTML5', 'CSS3', 'JavaScript'],
    color: '#00e5a0',
  },
  {
    id: 'deploy',
    label: 'DEPLOYMENT',
    icon: '▣',
    sub: ['Docker', 'Docker Compose', 'Git/GitHub', 'Maven', 'SDLC'],
    color: '#00e5a0',
  },
];

export default function TechStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const pipelineRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Pin the section
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: `+=${window.innerHeight * 3}`,
        pin: true,
        pinSpacing: true,
      });

      // Animate nodes sequentially on scroll
      nodesRef.current.forEach((node, i) => {
        if (!node) return;

        const progress = i / pipeline.length;
        const nextProgress = (i + 1) / pipeline.length;

        // Node entrance
        gsap.fromTo(
          node,
          {
            opacity: 0.15,
            scale: 0.9,
          },
          {
            opacity: 1,
            scale: 1,
            scrollTrigger: {
              trigger: section,
              start: `top+=${progress * window.innerHeight * 3} top`,
              end: `top+=${nextProgress * window.innerHeight * 3} top`,
              scrub: 1,
            },
          }
        );

        // Connection line draw
        const line = node.querySelector('.tech-node__connector');
        if (line) {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              scrollTrigger: {
                trigger: section,
                start: `top+=${progress * window.innerHeight * 3} top`,
                end: `top+=${nextProgress * window.innerHeight * 3} top`,
                scrub: 1,
              },
            }
          );
        }

        // Sub-technologies stagger
        const subs = node.querySelectorAll('.tech-node__sub-item');
        gsap.fromTo(
          subs,
          { opacity: 0, x: -10 },
          {
            opacity: 1,
            x: 0,
            stagger: 0.05,
            scrollTrigger: {
              trigger: section,
              start: `top+=${progress * window.innerHeight * 3 + 100} top`,
              end: `top+=${nextProgress * window.innerHeight * 3} top`,
              scrub: 1,
            },
          }
        );

        // Data packet animation
        const packet = node.querySelector('.tech-node__packet');
        if (packet) {
          gsap.fromTo(
            packet,
            { x: -30, opacity: 0 },
            {
              x: 30,
              opacity: 1,
              scrollTrigger: {
                trigger: section,
                start: `top+=${progress * window.innerHeight * 3} top`,
                end: `top+=${nextProgress * window.innerHeight * 3} top`,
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
    <section id="tech-stack" ref={sectionRef} className="tech-stack section">
      <div className="tech-stack__header">
        <span className="chapter-label">03 — TECH STACK</span>
        <h2 className="tech-stack__heading font-display">
          THE PIPELINE
        </h2>
        <p className="tech-stack__subheading font-mono text-muted">
          FROM CODE TO DEPLOYMENT — THE SYSTEM I BUILD WITH
        </p>
      </div>

      <div ref={pipelineRef} className="tech-stack__pipeline">
        {pipeline.map((node, i) => (
          <div
            key={node.id}
            className="tech-node"
            ref={(el) => { if (el) nodesRef.current[i] = el; }}
            style={{ opacity: 0.15 }}
          >
            {/* Connector line (except first) */}
            {i > 0 && (
              <div className="tech-node__connector">
                <div className="tech-node__packet font-mono">
                  {i === 1 && '{ request }'}
                  {i === 2 && '→ JSON'}
                  {i === 3 && 'SQL →'}
                  {i === 4 && '< JSX />'}
                  {i === 5 && '🐳 build'}
                </div>
              </div>
            )}

            <div className="tech-node__core">
              <div className="tech-node__icon">{node.icon}</div>
              <div className="tech-node__label font-display">{node.label}</div>
              <div className="tech-node__ring" />
            </div>

            <div className="tech-node__subs">
              {node.sub.map((s, j) => (
                <span key={j} className="tech-node__sub-item font-mono">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Background circuit pattern */}
      <div className="tech-stack__bg-pattern" />
    </section>
  );
}
