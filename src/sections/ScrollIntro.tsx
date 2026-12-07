import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ScrollIntro.css';

gsap.registerPlugin(ScrollTrigger);

const words = [
  { text: 'COMPUTER SCIENCE', motion: 'slide-left' },
  { text: 'JAVA', motion: 'scale-up' },
  { text: 'BACKEND ENGINEERING', motion: 'typewriter' },
  { text: 'PROBLEM SOLVING', motion: 'blur-reveal' },
  { text: 'SYSTEMS DESIGN', motion: 'rotate-in' },
  { text: 'FULL STACK', motion: 'mask-wipe' },
];

export default function ScrollIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const container = wordsContainerRef.current;
    if (!section || !container) return;

    const ctx = gsap.context(() => {
      const wordEls = container.querySelectorAll('.scroll-intro__word');

      // Pin the section
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: `+=${window.innerHeight * 3}`,
        pin: true,
        pinSpacing: true,
      });

      // Animate each word in sequence
      wordEls.forEach((word, i) => {
        const progress = i / wordEls.length;
        const nextProgress = (i + 1) / wordEls.length;

        // Entrance animation
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: `top+=${progress * window.innerHeight * 3} top`,
            end: `top+=${nextProgress * window.innerHeight * 3} top`,
            scrub: 1,
          },
        });

        const wordEl = word as HTMLElement;
        
        switch (wordEl.dataset.motion) {
          case 'slide-left':
            tl.fromTo(word, { x: -200, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5 })
              .to(word, { opacity: 0.2, duration: 0.5 });
            break;
          case 'scale-up':
            tl.fromTo(word, { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5 })
              .to(word, { opacity: 0.2, scale: 0.95, duration: 0.5 });
            break;
          case 'typewriter':
            tl.fromTo(word, { clipPath: 'inset(0 100% 0 0)', opacity: 1 }, { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.5 })
              .to(word, { opacity: 0.2, duration: 0.5 });
            break;
          case 'blur-reveal':
            tl.fromTo(word, { filter: 'blur(20px)', opacity: 0 }, { filter: 'blur(0px)', opacity: 1, duration: 0.5 })
              .to(word, { opacity: 0.2, duration: 0.5 });
            break;
          case 'rotate-in':
            tl.fromTo(word, { rotateX: -60, opacity: 0, transformOrigin: 'bottom' }, { rotateX: 0, opacity: 1, duration: 0.5 })
              .to(word, { opacity: 0.2, duration: 0.5 });
            break;
          case 'mask-wipe':
            tl.fromTo(word, { clipPath: 'inset(0 0 100% 0)', opacity: 1 }, { clipPath: 'inset(0 0 0% 0)', opacity: 1, duration: 0.5 })
              .to(word, { opacity: 1, duration: 0.5 }); // Last one stays visible
            break;
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="scroll-intro section">
      <div className="scroll-intro__label chapter-label">
        <span>01 — WHO I AM</span>
      </div>

      <div ref={wordsContainerRef} className="scroll-intro__words">
        {words.map((word, i) => (
          <div
            key={i}
            className="scroll-intro__word font-display"
            data-motion={word.motion}
            style={{ opacity: 0 }}
          >
            {word.text}
          </div>
        ))}
      </div>

      <div className="scroll-intro__accent-line" />
    </section>
  );
}
