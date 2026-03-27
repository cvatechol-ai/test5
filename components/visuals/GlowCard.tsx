import React, { useRef, useEffect } from 'react';
import { motion, useSpring, useTransform, useMotionValue } from 'framer-motion';

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  intensity?: 'low' | 'medium' | 'high';
}

const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = '',
  glowColor = 'cyan',
  intensity = 'medium'
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['8deg', '-8deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-8deg', '8deg']);

  // Light position for reflection effect
  const lightX = useTransform(mouseXSpring, [-0.5, 0.5], ['0%', '100%']);
  const lightY = useTransform(mouseYSpring, [-0.5, 0.5], ['0%', '100%']);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const glowColors: Record<string, string> = {
    cyan: 'rgba(0, 242, 255, 0.15)',
    purple: 'rgba(124, 58, 237, 0.15)',
    blue: 'rgba(0, 102, 255, 0.15)',
    green: 'rgba(34, 197, 94, 0.15)',
    orange: 'rgba(249, 115, 22, 0.15)'
  };

  const intensityValues = {
    low: 0.05,
    medium: 0.1,
    high: 0.2
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        transformPerspective: '1000px'
      }}
      className={`relative group ${className}`}
    >
      {/* Light reflection overlay */}
      <motion.div
        className="absolute inset-0 rounded-[inherit] pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useTransform(
            [lightX, lightY],
            ([lx, ly]) =>
              `radial-gradient(circle at ${lx} ${ly}, ${glowColors[glowColor] || glowColors.cyan}, transparent 60%)`
          )
        }}
      />

      {/* Border glow effect */}
      <motion.div
        className="absolute -inset-[1px] rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, ${glowColor === 'cyan' ? '#00f2ff' : glowColor === 'purple' ? '#7c3aed' : '#0066ff'}20, transparent 50%)`,
        }}
      />

      {/* Content with 3D depth */}
      <div style={{ transform: 'translateZ(20px)' }}>
        {children}
      </div>
    </motion.div>
  );
};

export default GlowCard;
