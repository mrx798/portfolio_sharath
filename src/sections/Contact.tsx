import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

const links: Array<{ label: string; url: string; icon: string; detail?: string }> = [
  { label: 'GitHub', url: 'https://github.com/mrx798', icon: '⟡' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sharathh18/', icon: '◈' },
  { label: 'LeetCode', url: 'https://leetcode.com/u/Sharath_i/', icon: '⟁' },
  { label: 'Email', detail: 'sharathilangovanb@gmail.com', url: 'mailto:sharathilangovanb@gmail.com', icon: '◇' },
  { label: 'Phone', detail: '+91 93420 74889', url: 'tel:+919342074889', icon: '◎' },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Heading entrance
      gsap.fromTo(
        section.querySelector('.contact__heading'),
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Links stagger
      gsap.fromTo(
        section.querySelectorAll('.contact__link'),
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section.querySelector('.contact__links'),
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="contact section">
      <div className="contact__bg-gradient" />

      <div className="container contact__content">
        <span className="chapter-label">06 — CONTACT</span>

        <h2 className="contact__heading font-display">
          LET'S BUILD
          <br />
          SOMETHING
          <br />
          <span className="text-accent">USEFUL.</span>
        </h2>

        <div className="contact__links">
          {links.map((link) => {
            const isDirectContact = link.url.startsWith('mailto:') || link.url.startsWith('tel:');
            return (
              <a
                key={link.label}
                href={link.url}
                target={isDirectContact ? undefined : '_blank'}
                rel={isDirectContact ? undefined : 'noopener noreferrer'}
                className="contact__link"
                data-cursor={link.label.toUpperCase()}
              >
                <span className="contact__link-icon">{link.icon}</span>
                <span className="contact__link-label font-display">{link.label}</span>
                {link.detail && (
                  <span className="contact__link-detail font-mono">{link.detail}</span>
                )}
                <span className="contact__link-arrow">→</span>
                <span className="contact__link-line" />
              </a>
            );
          })}
        </div>

        <div className="contact__location font-mono text-muted">
          Madurai, Tamil Nadu, India
        </div>
      </div>

      {/* Footer */}
      <footer className="contact__footer">
        <div className="container contact__footer-inner">
          <span className="font-mono text-muted">© 2026 Sharath I</span>
          <span className="font-mono text-muted">Designed & Built with purpose</span>
          <a
            href="tel:+919342074889"
            className="font-mono contact__phone"
          >
            +91 93420 74889
          </a>
        </div>
      </footer>
    </section>
  );
}
