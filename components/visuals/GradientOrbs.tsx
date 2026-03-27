import React from 'react';
import { motion } from 'framer-motion';

interface GradientOrbsProps {
  variant?: 'default' | 'minimal' | 'intense';
}

const GradientOrbs: React.FC<GradientOrbsProps> = ({ variant = 'default' }) => {
  const orbConfigs = {
    default: [
      { color: 'cyan', size: '40vw', top: '-10%', left: '-10%', delay: 0 },
      { color: 'purple', size: '35vw', bottom: '-15%', right: '-10%', delay: -4 },
      { color: 'blue', size: '25vw', top: '40%', right: '20%', delay: -8 }
    ],
    minimal: [
      { color: 'cyan', size: '30vw', top: '10%', left: '-5%', delay: 0 },
      { color: 'purple', size: '25vw', bottom: '10%', right: '-5%', delay: -3 }
    ],
    intense: [
      { color: 'cyan', size: '50vw', top: '-20%', left: '-15%', delay: 0 },
      { color: 'purple', size: '45vw', bottom: '-20%', right: '-15%', delay: -3 },
      { color: 'blue', size: '35vw', top: '30%', left: '50%', delay: -6 },
      { color: 'pink', size: '30vw', bottom: '30%', left: '10%', delay: -9 }
    ]
  };

  const orbs = orbConfigs[variant];

  const colorGradients: Record<string, string> = {
    cyan: 'bg-gradient-to-br from-cyan-500/10 to-blue-600/5',
    purple: 'bg-gradient-to-br from-purple-500/8 to-pink-500/5',
    blue: 'bg-gradient-to-br from-blue-500/8 to-cyan-500/5',
    pink: 'bg-gradient-to-br from-pink-500/8 to-purple-500/5'
  };

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className={`absolute morph-blob ${colorGradients[orb.color]}`}
          style={{
            width: orb.size,
            height: orb.size,
            top: orb.top,
            left: orb.left,
            bottom: orb.bottom,
            right: orb.right,
            animationDelay: `${orb.delay}s`
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, delay: i * 0.3 }}
        />
      ))}
    </div>
  );
};

export default GradientOrbs;
