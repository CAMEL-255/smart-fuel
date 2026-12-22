import React, { useRef } from 'react';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  maxTilt?: number;
  onClick?: () => void;
}

/**
 * Interactive 3D perspective card with real-time cursor tilt and specular spotlight sheen.
 * Uses direct ref updates on an inner wrapper so GSAP/Framer Motion animations on the outer card
 * never overwrite or fight with the 3D hover transform.
 */
export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  glowColor = 'rgba(156, 193, 126, 0.28)',
  maxTilt = 11,
  onClick,
}) => {
  const outerRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const borderGlowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = outerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    el.style.transition = 'transform 80ms ease-out';
    el.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.022, 1.022, 1.022)`;

    if (spotRef.current) {
      spotRef.current.style.opacity = '1';
      spotRef.current.style.background = `radial-gradient(420px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, ${glowColor}, transparent 68%)`;
    }
    if (borderGlowRef.current) {
      borderGlowRef.current.style.opacity = '1';
      borderGlowRef.current.style.background = `radial-gradient(280px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,255,255,0.22), transparent 65%)`;
    }
  };

  const handleMouseLeave = () => {
    const el = outerRef.current;
    if (el) {
      el.style.transition = 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)';
      el.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }
    if (spotRef.current) spotRef.current.style.opacity = '0';
    if (borderGlowRef.current) borderGlowRef.current.style.opacity = '0';
  };

  return (
    <div
      ref={outerRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: 'perspective(950px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Cursor-tracking specular spotlight */}
      <div
        ref={spotRef}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{ opacity: 0 }}
      />
      {/* Subtle rim glare */}
      <div
        ref={borderGlowRef}
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 mix-blend-overlay"
        style={{ opacity: 0 }}
      />
      {children}
    </div>
  );
};
