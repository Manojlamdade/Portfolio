import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface BaseProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

type AnchorProps = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

export function MagneticButton(props: AnchorProps | ButtonProps) {
  const { children, className = '', strength = 0.28 } = props;
  const ref = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    // Skip magnetic pull on touch/coarse pointers
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * strength, y: dy * strength });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const style: React.CSSProperties = prefersReducedMotion
    ? {}
    : {
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 0.1s ease-out',
      };

  if ('href' in props && props.href !== undefined) {
    const { children: _c, className: _cls, strength: _s, ...anchorRest } = props;
    return (
      <a
        ref={(el) => {
          ref.current = el;
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        className={`inline-flex items-center justify-center gap-2 transition-colors ${className}`}
        {...anchorRest}
      >
        {children}
      </a>
    );
  }

  const { children: _c, className: _cls, strength: _s, ...buttonRest } = props;
  return (
    <button
      ref={(el) => {
        ref.current = el;
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={`inline-flex items-center justify-center gap-2 transition-colors ${className}`}
      {...buttonRest}
    >
      {children}
    </button>
  );
}
