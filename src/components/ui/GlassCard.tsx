import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  enableTilt?: boolean;
  glowAccent?: 'blue' | 'purple' | 'mixed';
  as?: 'div' | 'article' | 'section';
}

export function GlassCard({
  children,
  className = '',
  enableTilt = false,
  glowAccent = 'mixed',
  as = 'div',
}: GlassCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!enableTilt || prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;
    const rotateY = (px - 0.5) * 9;
    const rotateX = (0.5 - py) * 9;
    setTilt({
      rotateX,
      rotateY,
      spotX: px * 100,
      spotY: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    if (!enableTilt) return;
    setTilt((prev) => ({ ...prev, rotateX: 0, rotateY: 0, active: false }));
  };

  const spotlightColor =
    glowAccent === 'blue'
      ? 'rgba(54, 123, 255, 0.16)'
      : glowAccent === 'purple'
        ? 'rgba(151, 71, 255, 0.16)'
        : 'rgba(104, 97, 255, 0.15)';

  const style: React.CSSProperties | undefined =
    enableTilt && !prefersReducedMotion
      ? {
          transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: tilt.active
            ? 'transform 0.12s ease-out'
            : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
          willChange: 'transform',
        }
      : undefined;

  const classes = `glass-panel gradient-border gradient-border-hover relative overflow-hidden rounded-2xl transition-shadow duration-300 ${className}`;

  const inner = (
    <>
      {enableTilt && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${tilt.spotX}% ${tilt.spotY}%, ${spotlightColor}, transparent 70%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </>
  );

  if (as === 'article') {
    return (
      <article
        ref={(el) => {
          cardRef.current = el;
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        className={classes}
      >
        {inner}
      </article>
    );
  }

  if (as === 'section') {
    return (
      <section
        ref={(el) => {
          cardRef.current = el;
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        className={classes}
      >
        {inner}
      </section>
    );
  }

  return (
    <div
      ref={(el) => {
        cardRef.current = el;
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={classes}
    >
      {inner}
    </div>
  );
}
