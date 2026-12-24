import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 450, damping: 32, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 450, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      document.body.classList.remove('has-custom-cursor');
      setEnabled(false);
      return;
    }

    const media = window.matchMedia('(pointer: fine)');
    const sync = () => {
      const fine = media.matches;
      setEnabled(fine);
      if (fine) {
        document.body.classList.add('has-custom-cursor');
      } else {
        document.body.classList.remove('has-custom-cursor');
      }
    };

    sync();
    media.addEventListener('change', sync);

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('a, button, input, textarea, [role="button"]');
      setHovered(Boolean(interactive));
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseover', handleOver, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      media.removeEventListener('change', sync);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleOver);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [prefersReducedMotion, cursorX, cursorY]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <>
      {/* Outer glowing ring */}
      <motion.div
        aria-hidden="true"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hovered ? 44 : 28,
          height: hovered ? 44 : 28,
          scale: pressed ? 0.85 : 1,
          borderColor: hovered ? 'rgba(151, 71, 255, 0.85)' : 'rgba(54, 123, 255, 0.65)',
          backgroundColor: hovered ? 'rgba(151, 71, 255, 0.1)' : 'rgba(54, 123, 255, 0.04)',
        }}
        transition={{ duration: 0.18 }}
        className="pointer-events-none fixed top-0 left-0 z-[9998] rounded-full border backdrop-blur-[1px]"
      />
      {/* Crisp center dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: hovered ? 0.65 : 1,
        }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-2 w-2 rounded-full bg-gradient-to-r from-[#367BFF] to-[#9747FF] shadow-[0_0_12px_#367BFF]"
      />
    </>
  );
}
