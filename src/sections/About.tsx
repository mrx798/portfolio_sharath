import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const narrativeBlocks = [
  {
    keyword: 'JAVA',
    text: 'My foundation is in Java — not just the syntax, but the discipline of object-oriented design, type safety, and building systems that scale. Every project starts here.',
  },
  {
    keyword: 'SPRING BOOT',
    text: 'Spring Boot 3 is where I bring ideas to life. From REST APIs with Spring MVC to secured endpoints with Spring Security and JWT, I build backends that are production-ready from day one.',
  },
  {
    keyword: 'DATABASES',
    text: 'PostgreSQL and MySQL with Spring Data JPA and Hibernate. I think in terms of schema design, query optimization, Flyway migrations, and JSONB for flexible data structures.',
  },
  {
    keyword: 'ARCHITECTURE',
    text: 'I care about how systems fit together — clean separation of concerns, service layers, proper error handling, and API contracts that other developers can trust.',
  },
  {
    keyword: 'FULL STACK',
    text: 'React 18 with TypeScript on the frontend, connected to Spring Boot backends via REST APIs. I build end-to-end — from database schema to deployment with Docker Compose.',
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const blocksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const visual = visualRef.current;
    if (!section || !visual) return;

    const ctx = gsap.context(() => {
      // Pin the visual side
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        pin: visual,
        pinSpacing: false,
      });

      // Animate narrative blocks
      const blocks = section.querySelectorAll('.about__block');
      blocks.forEach((block) => {
        gsap.fromTo(
          block,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 80%',
              end: 'top 40%',
              scrub: 1,
            },
          }
        );
      });

      // Cycle visual keywords
      const keywords = section.querySelectorAll('.about__visual-keyword');
      keywords.forEach((kw, i) => {
        const block = blocks[i];
        if (!block) return;

        ScrollTrigger.create({
          trigger: block,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => {
            gsap.to(keywords, { opacity: 0.1, duration: 0.4 });
            gsap.to(kw, { opacity: 1, duration: 0.4 });
          },
          onEnterBack: () => {
            gsap.to(keywords, { opacity: 0.1, duration: 0.4 });
            gsap.to(kw, { opacity: 1, duration: 0.4 });
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="about section">
      {/* Pinned visual side */}
      <div ref={visualRef} className="about__visual">
        <div className="about__visual-inner">
          <div className="about__visual-decoration">
            <div className="about__visual-circle" />
            <div className="about__visual-lines">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="about__visual-line" style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>
          </div>

          <div className="about__visual-keywords">
            {narrativeBlocks.map((block, i) => (
              <span
                key={i}
                className="about__visual-keyword font-display"
                style={{ opacity: i === 0 ? 1 : 0.1 }}
              >
                {block.keyword}
              </span>
            ))}
          </div>

          <div className="about__visual-badge font-mono">
            <span className="about__visual-badge-dot" />
            B.E. Computer Science · CGPA 7.92/10
          </div>
        </div>
      </div>

      {/* Scrollable narrative side */}
      <div ref={blocksRef} className="about__narrative">
        <div className="about__header">
          <span className="chapter-label">02 — ABOUT</span>
          <h2 className="about__heading font-display">
            I build backend systems
            <br />
            <span className="text-accent">that work.</span>
          </h2>
          <p className="about__subheading font-body text-muted">
            Final-year Computer Science student at Kamaraj College of Engineering and Technology, Virudhunagar.
            Based in Madurai, Tamil Nadu, India.
          </p>
        </div>

        {narrativeBlocks.map((block, i) => (
          <div key={i} className="about__block">
            <span className="about__block-num font-mono">{String(i + 1).padStart(2, '0')}</span>
            <div className="about__block-content">
              <h3 className="about__block-keyword font-display text-accent">{block.keyword}</h3>
              <p className="about__block-text font-body">{block.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
