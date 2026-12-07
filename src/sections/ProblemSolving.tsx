import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ProblemSolving.css';

gsap.registerPlugin(ScrollTrigger);

const array = [4, 8, 2, 9, 1];
const searchTarget = 9;

export default function ProblemSolving() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [foundIndex, setFoundIndex] = useState(-1);
  const [phase, setPhase] = useState<'idle' | 'searching' | 'found'>('idle');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Title entrance
      gsap.fromTo(
        section.querySelector('.problem-solving__title'),
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
          duration: 1,
          ease: 'power3.out',
        }
      );

      // Array visualization — scrub through search
      ScrollTrigger.create({
        trigger: section,
        start: 'top 40%',
        end: 'bottom 60%',
        onEnter: () => runSearch(),
        onEnterBack: () => runSearch(),
      });

      // Stats reveal
      gsap.fromTo(
        section.querySelectorAll('.problem-solving__stat'),
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          scrollTrigger: {
            trigger: section.querySelector('.problem-solving__stats'),
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
          duration: 0.8,
          ease: 'power3.out',
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const runSearch = () => {
    setPhase('searching');
    setFoundIndex(-1);
    setActiveIndex(-1);

    // Simulate linear search step by step
    array.forEach((_, i) => {
      setTimeout(() => {
        setActiveIndex(i);
        if (array[i] === searchTarget) {
          setTimeout(() => {
            setFoundIndex(i);
            setPhase('found');
          }, 300);
        }
      }, i * 600);
    });
  };

  return (
    <section ref={sectionRef} className="problem-solving section">
      <div className="problem-solving__bg-text font-display">SOLVE</div>

      <div className="problem-solving__content container">
        <h2 className="problem-solving__title font-display">
          I DON'T JUST WRITE CODE.
          <br />
          <span className="text-accent">I SOLVE PROBLEMS.</span>
        </h2>

        {/* Algorithm Visualization */}
        <div className="problem-solving__viz">
          <div className="problem-solving__viz-header font-mono">
            <span className="text-accent">linear_search</span>(arr, target={searchTarget})
          </div>

          <div className="problem-solving__array">
            {array.map((val, i) => (
              <div
                key={i}
                className={`problem-solving__cell ${
                  i === activeIndex ? 'is-active' : ''
                } ${i === foundIndex ? 'is-found' : ''}`}
              >
                <div className="problem-solving__cell-value font-display">{val}</div>
                <div className="problem-solving__cell-index font-mono">[{i}]</div>
                {i === activeIndex && phase === 'searching' && (
                  <div className="problem-solving__cell-label font-mono">
                    {array[i] === searchTarget ? '✓ MATCH' : 'COMPARE'}
                  </div>
                )}
                {i === foundIndex && (
                  <div className="problem-solving__cell-label is-found font-mono">FOUND!</div>
                )}
              </div>
            ))}
          </div>

          <div className="problem-solving__steps font-mono">
            <div className={`problem-solving__step ${phase === 'searching' ? 'is-active' : ''}`}>
              <span className="text-accent">→</span> Search
            </div>
            <div className={`problem-solving__step ${activeIndex >= 0 ? 'is-active' : ''}`}>
              <span className="text-accent">→</span> Compare
            </div>
            <div className={`problem-solving__step ${activeIndex > 0 ? 'is-active' : ''}`}>
              <span className="text-accent">→</span> Move
            </div>
            <div className={`problem-solving__step ${phase === 'found' ? 'is-active' : ''}`}>
              <span className="text-accent">→</span> Find
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="problem-solving__stats">
          <div className="problem-solving__stat card">
            <div className="problem-solving__stat-value font-display text-accent">602</div>
            <div className="problem-solving__stat-label font-mono">PROBLEMS SOLVED</div>
            <div className="problem-solving__stat-source font-mono text-muted">SkillRack</div>
          </div>

          <div className="problem-solving__stat card">
            <div className="problem-solving__stat-value font-display text-accent">40+</div>
            <div className="problem-solving__stat-label font-mono">PROBLEMS SOLVED</div>
            <div className="problem-solving__stat-source font-mono text-muted">LeetCode</div>
          </div>

          <div className="problem-solving__stat card">
            <div className="problem-solving__stat-value font-display text-accent">DSA</div>
            <div className="problem-solving__stat-label font-mono">CORE DISCIPLINE</div>
            <div className="problem-solving__stat-source font-mono text-muted">Arrays · Trees · Graphs · DP</div>
          </div>
        </div>
      </div>
    </section>
  );
}
