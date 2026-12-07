import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Navigation.css';

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  { id: 'hero', label: 'The Developer', num: '01' },
  { id: 'about', label: 'Who I Am', num: '02' },
  { id: 'tech-stack', label: 'Tech Stack', num: '03' },
  { id: 'projects', label: 'Projects', num: '04' },
  { id: 'experience', label: 'Experience', num: '05' },
  { id: 'contact', label: 'Contact', num: '06' },
];

interface NavigationProps {
  scrollTo: (target: string | number | HTMLElement, options?: { offset?: number; duration?: number }) => void;
}

export default function Navigation({ scrollTo }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentChapter, setCurrentChapter] = useState(0);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Track current chapter via ScrollTrigger
    chapters.forEach((chapter, i) => {
      ScrollTrigger.create({
        trigger: `#${chapter.id}`,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setCurrentChapter(i),
        onEnterBack: () => setCurrentChapter(i),
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (chapters.some(c => st.trigger === document.getElementById(c.id))) {
          st.kill();
        }
      });
    };
  }, []);

  useEffect(() => {
    if (!menuRef.current || !menuItemsRef.current) return;

    if (isMenuOpen) {
      gsap.to(menuRef.current, {
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
        duration: 0.8,
        ease: 'power4.inOut',
      });
      gsap.fromTo(
        menuItemsRef.current.children,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          delay: 0.3,
        }
      );
    } else {
      gsap.to(menuRef.current, {
        clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)',
        duration: 0.6,
        ease: 'power4.inOut',
      });
    }
  }, [isMenuOpen]);

  const handleNavClick = (id: string) => {
    setIsMenuOpen(false);
    setTimeout(() => {
      scrollTo(`#${id}`, { offset: 0, duration: 1.5 });
    }, 400);
  };

  return (
    <>
      <header className="nav">
        <a
          className="nav__wordmark"
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollTo(0, { duration: 1.5 });
          }}
        >
          SHARATH
        </a>

        <div className="nav__right">
          <div className="nav__chapter-indicator font-mono">
            <span className="nav__chapter-current">{chapters[currentChapter]?.num || '01'}</span>
            <span className="nav__chapter-sep">/</span>
            <span className="nav__chapter-total">06</span>
          </div>

          <button
            className="nav__menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <span className="nav__menu-text">{isMenuOpen ? 'CLOSE' : 'MENU'}</span>
          </button>
        </div>
      </header>

      {/* Full-screen menu overlay */}
      <div ref={menuRef} className="menu-overlay">
        <div ref={menuItemsRef} className="menu-overlay__items">
          {chapters.map((chapter, i) => (
            <button
              key={chapter.id}
              className={`menu-overlay__item ${i === currentChapter ? 'is-active' : ''}`}
              onClick={() => handleNavClick(chapter.id)}
            >
              <span className="menu-overlay__num">{chapter.num}</span>
              <span className="menu-overlay__label">{chapter.label}</span>
              <span className="menu-overlay__line" />
            </button>
          ))}
        </div>

        <div className="menu-overlay__footer">
          <a href="https://github.com/mrx798" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/sharathh18/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://leetcode.com/u/Sharath_i/" target="_blank" rel="noopener noreferrer">LeetCode</a>
          <a href="mailto:sharathilangovanb@gmail.com">Email</a>
        </div>
      </div>

      {/* Progress indicator */}
      <div className="progress-indicator">
        <div className="progress-indicator__track">
          <div
            className="progress-indicator__fill"
            style={{ transform: `scaleY(${(currentChapter + 1) / chapters.length})` }}
          />
        </div>
        <span className="progress-indicator__label font-mono">
          {chapters[currentChapter]?.num}
        </span>
      </div>
    </>
  );
}
