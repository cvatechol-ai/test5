import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxWrapperProps {
  children: React.ReactNode;
  className?: string;
  speed?: number; // -1 to 1, negative = opposite direction
  direction?: 'vertical' | 'horizontal';
  offset?: [string, string];
}

const ParallaxWrapper: React.FC<ParallaxWrapperProps> = ({
  children,
  className = '',
  speed = 0.5,
  direction = 'vertical',
  offset = ['start end', 'end start']
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: offset as any
  });

  const yRange = speed * 200;
  const xRange = speed * 200;

  const y = useTransform(scrollYProgress, [0, 1], [-yRange, yRange]);
  const x = useTransform(scrollYProgress, [0, 1], [-xRange, xRange]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        style={direction === 'vertical' ? { y } : { x }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};

// Parallax Section with multiple layers
interface ParallaxSectionProps {
  children: React.ReactNode;
  className?: string;
  backgroundContent?: React.ReactNode;
  foregroundContent?: React.ReactNode;
}

export const ParallaxSection: React.FC<ParallaxSectionProps> = ({
  children,
  className = '',
  backgroundContent,
  foregroundContent
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const fgY = useTransform(scrollYProgress, [0, 1], ['0%', '-20%']);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.5, 1, 1, 0.5]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {/* Background Layer */}
      {backgroundContent && (
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 z-0"
        >
          {backgroundContent}
        </motion.div>
      )}

      {/* Main Content */}
      <motion.div style={{ opacity }} className="relative z-10">
        {children}
      </motion.div>

      {/* Foreground Layer */}
      {foregroundContent && (
        <motion.div
          style={{ y: fgY }}
          className="absolute inset-0 z-20 pointer-events-none"
        >
          {foregroundContent}
        </motion.div>
      )}
    </div>
  );
};

export default ParallaxWrapper;
