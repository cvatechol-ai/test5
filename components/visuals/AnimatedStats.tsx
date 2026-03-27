import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

interface AnimatedStatsProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  icon?: React.ReactNode;
  color?: 'cyan' | 'purple' | 'green' | 'orange' | 'blue';
  duration?: number;
  decimals?: number;
}

const AnimatedStats: React.FC<AnimatedStatsProps> = ({
  value,
  suffix = '',
  prefix = '',
  label,
  icon,
  color = 'cyan',
  duration = 2000,
  decimals = 0
}) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
      const startTime = Date.now();

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function (ease out cubic)
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentValue = eased * value;

        setCount(decimals > 0 ? parseFloat(currentValue.toFixed(decimals)) : Math.floor(currentValue));

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [isInView, hasAnimated, value, duration, decimals]);

  const colorClasses: Record<string, { text: string; bg: string; glow: string }> = {
    cyan: {
      text: 'text-cyan-400',
      bg: 'bg-cyan-400/10 group-hover:bg-cyan-400',
      glow: 'shadow-[0_0_30px_rgba(0,242,255,0.2)]'
    },
    purple: {
      text: 'text-purple-400',
      bg: 'bg-purple-400/10 group-hover:bg-purple-400',
      glow: 'shadow-[0_0_30px_rgba(124,58,237,0.2)]'
    },
    green: {
      text: 'text-green-400',
      bg: 'bg-green-400/10 group-hover:bg-green-400',
      glow: 'shadow-[0_0_30px_rgba(34,197,94,0.2)]'
    },
    orange: {
      text: 'text-orange-400',
      bg: 'bg-orange-400/10 group-hover:bg-orange-400',
      glow: 'shadow-[0_0_30px_rgba(249,115,22,0.2)]'
    },
    blue: {
      text: 'text-blue-400',
      bg: 'bg-blue-400/10 group-hover:bg-blue-400',
      glow: 'shadow-[0_0_30px_rgba(59,130,246,0.2)]'
    }
  };

  const colors = colorClasses[color];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="text-center group"
    >
      {/* Icon */}
      {icon && (
        <motion.div
          initial={{ scale: 0.8 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={`w-16 h-16 mx-auto mb-4 rounded-2xl ${colors.bg} flex items-center justify-center ${colors.text} group-hover:text-black transition-all duration-300 ${colors.glow}`}
        >
          {icon}
        </motion.div>
      )}

      {/* Value */}
      <motion.div
        className="orbitron text-4xl lg:text-5xl font-black text-white"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        <span className={hasAnimated ? 'animate-count' : ''}>
          {prefix}{count.toLocaleString()}{suffix}
        </span>
      </motion.div>

      {/* Label */}
      <motion.div
        className="text-[9px] orbitron font-bold text-white/30 uppercase tracking-widest mt-2"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.3, delay: 0.4 }}
      >
        {label}
      </motion.div>
    </motion.div>
  );
};

// Stats Grid Component
interface StatsGridProps {
  stats: Array<{
    value: number;
    suffix?: string;
    prefix?: string;
    label: string;
    icon?: React.ReactNode;
    color?: 'cyan' | 'purple' | 'green' | 'orange' | 'blue';
  }>;
  columns?: 2 | 3 | 4;
}

export const StatsGrid: React.FC<StatsGridProps> = ({ stats, columns = 4 }) => {
  const gridCols = {
    2: 'grid-cols-2',
    3: 'grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-2 lg:grid-cols-4'
  };

  return (
    <div className={`grid ${gridCols[columns]} gap-8 lg:gap-12`}>
      {stats.map((stat, i) => (
        <AnimatedStats key={i} {...stat} />
      ))}
    </div>
  );
};

export default AnimatedStats;
