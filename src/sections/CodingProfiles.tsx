import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CodingProfiles.css';

gsap.registerPlugin(ScrollTrigger);

const profiles = [
  {
    platform: 'SkillRack',
    stat: '602',
    statLabel: 'Problems Solved',
    description: 'Consistent problem-solving practice across data structures, algorithms, and competitive programming challenges.',
    link: 'https://www.skillrack.com/faces/resume.xhtml?id=560230&key=e24190e225b3525cdb7f0176ec196d4c98db5844',
    icon: '⟐',
    isReal: true,
  },
  {
    platform: 'LeetCode',
    stat: '40+',
    statLabel: 'Problems Solved',
    description: 'Regular practice on LeetCode focusing on array, string, and tree problems. Sharpening algorithmic thinking daily.',
    link: 'https://leetcode.com/u/Sharath_i/',
    icon: '⟁',
    isReal: true,
  },
  {
    platform: 'GitHub',
    stat: '7',
    statLabel: 'Projects',
    description: 'Building real-world projects with clean code, proper documentation, and version control best practices.',
    link: 'https://github.com/mrx798',
    icon: '⟡',
    isReal: true,
  },
];

export default function CodingProfiles() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const cards = section.querySelectorAll('.coding-profile');
      gsap.fromTo(
        cards,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.2,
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

  return (
    <section ref={sectionRef} className="coding-profiles section">
      <div className="container">
        <span className="chapter-label">CODING PROFILES</span>
        <div className="coding-profiles__grid">
          {profiles.map((profile) => (
            <a
              key={profile.platform}
              href={profile.link}
              target="_blank"
              rel="noopener noreferrer"
              className="coding-profile card"
              data-cursor={`VIEW ${profile.platform.toUpperCase()}`}
            >
              <div className="coding-profile__icon">{profile.icon}</div>
              <div className="coding-profile__platform font-mono">{profile.platform}</div>
              <div className="coding-profile__stat font-display">
                {profile.stat}
                <span className="coding-profile__stat-label font-mono">{profile.statLabel}</span>
              </div>
              <p className="coding-profile__desc font-body text-muted">{profile.description}</p>
              {!profile.isReal && (
                <span className="coding-profile__api-note font-mono">
                  {/* TODO: connect {profile.platform} API */}
                  LIVE DATA HOOK →
                </span>
              )}
              <div className="coding-profile__arrow">→</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
