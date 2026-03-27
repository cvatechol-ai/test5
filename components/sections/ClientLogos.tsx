import React from 'react';
import { motion } from 'framer-motion';

interface Logo {
  name: string;
  image?: string;
  icon?: string;
}

interface ClientLogosProps {
  logos: Logo[];
  title?: string;
  subtitle?: string;
}

const ClientLogos: React.FC<ClientLogosProps> = ({
  logos,
  title = 'Trusted By Industry Leaders',
  subtitle = 'Powering digital transformation for ambitious brands'
}) => {
  // Duplicate logos for seamless infinite scroll
  const duplicatedLogos = [...logos, ...logos, ...logos];

  return (
    <section className="py-20 lg:py-32 relative overflow-hidden border-y border-white/5">
      {/* Background */}
      <div className="absolute inset-0 hex-bg opacity-10" />

      <div className="max-w-[1600px] mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-cyan-400 text-[10px] orbitron font-black tracking-[0.5em] uppercase mb-4 flex items-center justify-center gap-3">
            <div className="w-8 h-[1px] bg-cyan-400/30" />
            Partnerships
            <div className="w-8 h-[1px] bg-cyan-400/30" />
          </div>
          <h3 className="orbitron text-2xl lg:text-3xl font-bold text-white/80 uppercase tracking-tight mb-3">
            {title}
          </h3>
          <p className="text-white/30 text-sm max-w-md mx-auto">{subtitle}</p>
        </motion.div>

        {/* Logo Marquee */}
        <div className="relative overflow-hidden marquee-mask">
          <div className="flex gap-16 w-max animate-marquee">
            {duplicatedLogos.map((logo, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center gap-3 min-w-[120px] opacity-30 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer group"
              >
                {logo.icon ? (
                  <div className="text-5xl group-hover:scale-110 transition-transform duration-300">
                    {logo.icon}
                  </div>
                ) : logo.image ? (
                  <img
                    src={logo.image}
                    alt={logo.name}
                    className="h-12 w-auto object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center text-2xl font-bold text-cyan-400 group-hover:bg-cyan-400/20 transition-all">
                    {logo.name.charAt(0)}
                  </div>
                )}
                <span className="text-[9px] orbitron font-bold uppercase tracking-widest text-white/50 group-hover:text-cyan-400 transition-colors">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex justify-center gap-12 mt-16 pt-8 border-t border-white/5"
        >
          {[
            { value: '50+', label: 'Global Brands' },
            { value: '12', label: 'Industries' },
            { value: '98%', label: 'Retention Rate' }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="orbitron text-2xl font-black text-white">{stat.value}</div>
              <div className="text-[8px] orbitron font-bold text-white/30 uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ClientLogos;
