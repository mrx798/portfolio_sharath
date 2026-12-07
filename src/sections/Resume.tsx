import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Resume.css';

gsap.registerPlugin(ScrollTrigger);

export default function Resume() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll('.resume__reveal'),
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  // Magnetic button effect
  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(btn, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
  };

  const resumeUrl = `${import.meta.env.BASE_URL}resume/I%20Sharath%20resume.pdf`;

  return (
    <section ref={sectionRef} className="resume section">
      <div className="container resume__content">
        <span className="resume__reveal chapter-label">RESUME</span>
        <h2 className="resume__heading font-display resume__reveal">
          WANT THE COMPLETE
          <br />
          VERSION<span className="text-accent">?</span>
        </h2>

        <div className="resume__actions resume__reveal">
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="magnetic-btn"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            data-cursor="VIEW →"
          >
            <span>VIEW RESUME</span>
          </a>

          <a
            href={resumeUrl}
            download="Sharath_I_Resume.pdf"
            className="magnetic-btn magnetic-btn--outline"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            data-cursor="DOWNLOAD ↓"
          >
            <span>DOWNLOAD PDF</span>
          </a>
        </div>
      </div>
    </section>
  );
}
