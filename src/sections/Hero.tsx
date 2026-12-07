import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const scrollIndRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Name character stagger
      if (nameRef.current) {
        const chars = nameRef.current.querySelectorAll('.hero__char');
        gsap.fromTo(
          chars,
          { y: 120, opacity: 0, rotateX: -90 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1.2,
            stagger: 0.06,
            ease: 'power4.out',
            delay: 0.3,
          }
        );
      }

      // Title reveal
      gsap.fromTo(
        titleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 1.0 }
      );

      // Tagline reveal
      gsap.fromTo(
        taglineRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 1.3 }
      );

      // Scroll indicator
      gsap.fromTo(
        scrollIndRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1, delay: 2 }
      );

      // Dot grid subtle parallax
      gsap.to(gridRef.current, {
        y: -100,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Fade out hero on scroll
      gsap.to(sectionRef.current, {
        opacity: 0,
        y: -80,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: '60% top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const name = 'SHARATH';

  return (
    <section id="hero" ref={sectionRef} className="hero section section--full noise-overlay">
      {/* Dot grid background */}
      <div ref={gridRef} className="hero__grid" />

      {/* Accent glow */}
      <div className="hero__glow" />

      {/* Content */}
      <div className="hero__content">
        <div className="hero__name-wrapper">
          <h1 ref={nameRef} className="hero__name font-display">
            {name.split('').map((char, i) => (
              <span key={i} className="hero__char">
                {char}
              </span>
            ))}
          </h1>
        </div>

        <div className="hero__meta">
          <p ref={titleRef} className="hero__title font-mono text-uppercase">
            Java Full Stack Developer · Spring Boot · Backend Development
          </p>

          <p ref={taglineRef} className="hero__tagline font-body">
            Building systems that turn complex problems into reliable software.
          </p>
        </div>

        {/* Decorative status line */}
        <div className="hero__status font-mono">
          <span className="hero__status-dot" />
          <span>AVAILABLE FOR OPPORTUNITIES</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div ref={scrollIndRef} className="hero__scroll-indicator scroll-indicator">
        <span>SCROLL</span>
        <div className="scroll-indicator__line" />
      </div>

      {/* Corner markers */}
      <div className="hero__corner hero__corner--tl" />
      <div className="hero__corner hero__corner--tr" />
      <div className="hero__corner hero__corner--bl" />
      <div className="hero__corner hero__corner--br" />
    </section>
  );
}
