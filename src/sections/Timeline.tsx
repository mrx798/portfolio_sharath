import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Timeline.css';

gsap.registerPlugin(ScrollTrigger);

const timelineData = [
  {
    year: '2023',
    title: 'B.E. Computer Science & Engineering',
    org: 'Kamaraj College of Engineering and Technology, Virudhunagar',
    detail: '2023–2027 (expected) · CGPA 7.92 / 10.0',
    type: 'education',
  },
  {
    year: '2023',
    title: 'Higher Secondary Certificate',
    org: 'CEOA Matric Higher Secondary School, Madurai',
    detail: '70%',
    type: 'education',
  },
  {
    year: 'JUN 2025',
    title: 'Frontend Developer Intern',
    org: 'Netbix Technologies · In-Person',
    detail: 'Developed responsive interfaces with HTML5/CSS3/JavaScript in a live client-delivery environment.',
    type: 'internship',
  },
  {
    year: 'NOV 2025',
    title: 'Java Developer Intern',
    org: 'Codec Technologies · Remote',
    detail: 'Strengthened Core Java fundamentals, built frontend components with HTML/CSS/JavaScript.',
    type: 'internship',
  },
  {
    year: 'DEC 2025',
    title: 'Backend Developer Intern',
    org: 'Amdox Technologies · Remote',
    detail: 'Built a secure backend with Spring Boot: end-to-end data encryption, RESTful API integration, secure application development.',
    type: 'internship',
  },
  {
    year: '2025',
    title: 'NPTEL — Programming in Java',
    org: 'IIT Certified · Gold Badge',
    detail: 'Score: 94%',
    type: 'certification',
  },
  {
    year: '2025',
    title: 'Data Analytics Essentials',
    org: 'Cisco Networking Academy',
    detail: 'Completed',
    type: 'certification',
  },
  {
    year: '2025',
    title: 'National AI/ML Hackathon',
    org: 'IIT Hyderabad',
    detail: 'Hackathon Team Leader — directed cross-functional teams under time pressure.',
    type: 'hackathon',
  },
  {
    year: '2025',
    title: 'GUVI AI Impact Summit Buildathon',
    org: 'GUVI',
    detail: 'Participated in AI/ML focused buildathon.',
    type: 'hackathon',
  },
  {
    year: '2026',
    title: 'Research Publication',
    org: 'IRJAEH',
    detail: '"Life Pulse: A Smart Blood Donor Locator" — published in International Research Journal on Advanced Engineering Hub.',
    type: 'publication',
  },
  {
    year: 'ONGOING',
    title: 'Class Representative',
    org: 'Kamaraj College of Engineering and Technology',
    detail: 'Managing communication between 60+ students and faculty across semesters.',
    type: 'leadership',
  },
  {
    year: 'NOW',
    title: 'Current Focus',
    org: 'Building Production-Grade Systems',
    detail: 'Spring Boot + React full-stack development, enterprise workflow automation, and continuous problem-solving.',
    type: 'current',
  },
];

const typeColors: Record<string, string> = {
  education: '#00e5a0',
  internship: '#ff6b35',
  certification: '#4361ee',
  hackathon: '#e63946',
  publication: '#a855f7',
  leadership: '#eab308',
  current: '#00e5a0',
};

export default function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;

    const ctx = gsap.context(() => {
      // Draw timeline line
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: 'bottom 40%',
            scrub: 1,
          },
        }
      );

      // Reveal nodes
      const nodes = section.querySelectorAll('.timeline__node');
      nodes.forEach((node) => {
        gsap.fromTo(
          node,
          { opacity: 0, x: (node as HTMLElement).classList.contains('timeline__node--right') ? 50 : -50 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: node,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="timeline section">
      <div className="container">
        <div className="timeline__header">
          <span className="chapter-label">05 — EXPERIENCE & ACHIEVEMENTS</span>
          <h2 className="timeline__heading font-display">
            THE JOURNEY
            <span className="text-accent">.</span>
          </h2>
        </div>

        <div className="timeline__track">
          {/* Central line */}
          <div ref={lineRef} className="timeline__line" />

          {timelineData.map((item, i) => (
            <div
              key={i}
              className={`timeline__node ${i % 2 === 0 ? 'timeline__node--left' : 'timeline__node--right'}`}
            >
              <div className="timeline__node-dot" style={{ background: typeColors[item.type] }} />
              <div className="timeline__node-content card">
                <div className="timeline__node-header">
                  <span className="timeline__node-year font-mono" style={{ color: typeColors[item.type] }}>
                    {item.year}
                  </span>
                  <span
                    className="timeline__node-type font-mono"
                    style={{
                      color: typeColors[item.type],
                      borderColor: typeColors[item.type],
                    }}
                  >
                    {item.type}
                  </span>
                </div>
                <h3 className="timeline__node-title font-display">{item.title}</h3>
                <p className="timeline__node-org font-mono text-muted">{item.org}</p>
                <p className="timeline__node-detail font-body">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
