import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './CustomCursor.css';

interface CursorState {
  label: string;
  isHovering: boolean;
  isProject: boolean;
}

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<CursorState>({ label: '', isHovering: false, isProject: false });
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Detect touch device
    const checkTouch = () => {
      setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    checkTouch();

    if (isTouch) return;

    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot) return;

    // Hide default cursor
    document.body.style.cursor = 'none';

    const onMouseMove = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: 'power3.out',
      });
      gsap.to(dot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: 'power2.out',
      });
    };

    const onMouseEnterLink = (e: Event) => {
      const target = e.currentTarget as HTMLElement;
      const cursorLabel = target.getAttribute('data-cursor');
      setState({
        label: cursorLabel || '',
        isHovering: true,
        isProject: target.classList.contains('project-card') || target.hasAttribute('data-cursor-project'),
      });
    };

    const onMouseLeaveLink = () => {
      setState({ label: '', isHovering: false, isProject: false });
    };

    window.addEventListener('mousemove', onMouseMove);

    // Watch for hoverable elements
    const setupListeners = () => {
      const elements = document.querySelectorAll('a, button, [data-cursor], .magnetic-btn');
      elements.forEach((el) => {
        el.addEventListener('mouseenter', onMouseEnterLink);
        el.addEventListener('mouseleave', onMouseLeaveLink);
      });
      return elements;
    };

    const elements = setupListeners();
    const observer = new MutationObserver(() => {
      setupListeners();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      elements.forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnterLink);
        el.removeEventListener('mouseleave', onMouseLeaveLink);
      });
      observer.disconnect();
      document.body.style.cursor = '';
    };
  }, [isTouch]);

  // Animate cursor state changes
  useEffect(() => {
    if (isTouch) return;
    const cursor = cursorRef.current;
    if (!cursor) return;

    if (state.isHovering) {
      gsap.to(cursor, {
        width: state.isProject ? 120 : 60,
        height: state.isProject ? 120 : 60,
        borderColor: 'rgba(0, 229, 160, 0.5)',
        duration: 0.3,
        ease: 'power2.out',
      });
    } else {
      gsap.to(cursor, {
        width: 40,
        height: 40,
        borderColor: 'rgba(232, 230, 225, 0.2)',
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  }, [state, isTouch]);

  if (isTouch) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={cursorRef} className="cursor-ring">
        {state.label && (
          <div ref={labelRef} className="cursor-label">
            {state.label}
          </div>
        )}
      </div>
    </>
  );
}
