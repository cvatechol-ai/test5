import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { SERVICES } from '../constants';
import { Service } from '../types';
import AIAssistant from '../components/AIAssistant';
import { Fingerprint, Binary, ChevronRight, Cpu } from 'lucide-react';

interface ServiceCardProps {
  service: Service;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group glass-panel rounded-[40px] overflow-hidden relative perspective holo-shimmer transition-all duration-500 shadow-2xl p-10 lg:p-14 border border-white/5"
    >
      <div style={{ transform: "translateZ(75px)" }} className="relative z-10">
        {/* Pulsing Icon Animation */}
        <motion.div 
          className="text-7xl mb-12 inline-block cursor-pointer"
          whileHover={{ 
            scale: 1.2,
            rotate: [0, 5, -5, 0],
            filter: "drop-shadow(0 0 20px rgba(0, 242, 255, 0.6))"
          }}
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 0.5 }
          }}
        >
          {service.icon}
        </motion.div>
        
        <h3 className="orbitron text-3xl font-black mb-6 text-white tracking-tighter group-hover:text-cyan-400 transition-colors">
          {service.title}
        </h3>
        
        <p className="text-white/40 text-base leading-relaxed mb-12 h-24 overflow-hidden font-light">
          {service.description}
        </p>
        
        <div className="space-y-4 mb-14">
          <div className="text-[10px] font-black tracking-[0.4em] text-cyan-400/50 uppercase mb-6 flex items-center gap-3">
            <Binary size={12} />
            Execution Modules
          </div>
          <div className="grid gap-3">
            {service.features.map((feat: string, j: number) => (
              <motion.div 
                key={j} 
                whileHover={{ x: 10, color: '#fff' }}
                className="flex items-center gap-4 text-sm text-white/40 group/feat cursor-default transition-colors"
              >
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_10px_#00f2ff]" />
                <span>{feat}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-[9px] text-white/20 font-bold uppercase tracking-widest">Investment</span>
            <span className="orbitron text-sm text-cyan-400 font-black tracking-widest mt-1">{service.priceRange}</span>
          </div>
          <div className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/20 group-hover:text-cyan-400 group-hover:border-cyan-400/40 transition-all">
            <ChevronRight size={18} />
          </div>
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 via-transparent to-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </motion.div>
  );
};

const Services: React.FC = () => {
  const techCapabilities = [
    { name: 'React / Next.js', desc: 'Blazing-fast SSR & SSG web apps', icon: '⚛️' },
    { name: 'Flutter / RN', desc: 'Cross-platform mobile ecosystems', icon: '📱' },
    { name: 'Node.js / Python', desc: 'Scalable backend architectures', icon: '⚙️' },
    { name: 'Three.js / WebGL', desc: '3D immersive web experiences', icon: '🎮' },
    { name: 'AWS / GCP', desc: 'Enterprise cloud infrastructure', icon: '☁️' },
    { name: 'AI / ML', desc: 'Intelligent automation systems', icon: '🧠' },
  ];

  const processSteps = [
    { num: '01', title: 'Discover', desc: 'Deep-dive into your goals, audience, and market position.' },
    { num: '02', title: 'Design', desc: 'Wireframes → Prototypes → Pixel-perfect mockups.' },
    { num: '03', title: 'Develop', desc: 'Clean, typed, modular code with CI/CD automation.' },
    { num: '04', title: 'Deploy', desc: 'QA testing, performance audit, and production launch.' },
  ];

  return (
    <div className="relative min-h-screen bg-[#020408] mesh-gradient overflow-hidden">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="grid-bg absolute inset-0 opacity-10" />
        <div className="circuit-pattern absolute inset-0 opacity-20" />
        <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] morph-blob bg-cyan-500/[0.04]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[35vw] h-[35vw] morph-blob bg-purple-500/[0.03]" style={{ animationDelay: '-3s' }} />
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-16 pt-48 pb-32">
        <header className="max-w-4xl mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-cyan-400 text-[11px] font-black orbitron tracking-[0.8em] uppercase mb-10 flex items-center gap-4"
          >
            <Fingerprint size={16} className="flicker" />
            Capability Ledger v.4.0
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="orbitron text-fluid-md font-black mb-12 uppercase leading-[0.9] tracking-tighter text-white"
          >
            ENGINEERING <br /> <span className="text-cyan-400 italic glitch-text" data-text="DOMINANCE.">DOMINANCE.</span>
          </motion.h1>
          <p className="text-white/40 text-xl lg:text-3xl font-light leading-relaxed max-w-3xl">
            We deploy advanced architectural patterns to synthesize digital products that outperform and redefine market standards.
          </p>
        </header>

        {/* ENGAGEMENT METRICS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
          {[
            { val: '140+', label: 'Projects Delivered' },
            { val: '98%', label: 'Client Retention' },
            { val: '3x', label: 'Faster Delivery' },
            { val: '24/7', label: 'Support Uptime' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="glass p-6 rounded-2xl border border-white/5 text-center group hover:border-cyan-400/20 transition-all"
            >
              <div className="orbitron text-3xl font-black text-white">{s.val}</div>
              <div className="text-[8px] orbitron font-bold text-white/30 uppercase tracking-widest mt-2">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="energy-divider mb-32" />

        {/* SERVICE CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14 mb-32">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        <div className="energy-divider mb-32" />

        {/* TECH STACK SHOWCASE */}
        <section className="mb-32">
          <div className="text-center mb-20 space-y-4">
            <div className="text-cyan-400 text-[10px] orbitron font-black tracking-[0.5em] uppercase flex items-center justify-center gap-3">
              <Binary size={14} /> Technology Arsenal
            </div>
            <h2 className="orbitron text-4xl lg:text-6xl font-black text-white uppercase tracking-tighter">
              Our <span className="gradient-text-animated">Stack.</span>
            </h2>
            <p className="text-white/30 max-w-xl mx-auto">We use the most modern and battle-tested technologies in the industry.</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            {techCapabilities.map((tc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-deep p-8 rounded-3xl group hover:border-cyan-400/20 transition-all industry-card holo-shimmer"
              >
                <div className="text-4xl mb-4">{tc.icon}</div>
                <h3 className="orbitron text-sm font-black text-white uppercase mb-2 chromatic-hover">{tc.name}</h3>
                <p className="text-white/40 text-xs leading-relaxed">{tc.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <div className="energy-divider mb-32" />

        {/* MINI PROCESS TIMELINE */}
        <section className="mb-32">
          <div className="text-center mb-20 space-y-4">
            <h2 className="orbitron text-4xl lg:text-5xl font-black text-white uppercase tracking-tighter">
              How We <span className="text-cyan-400">Work.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((ps, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-3xl border border-white/5 relative group hover:border-cyan-400/20 transition-all"
              >
                <div className="orbitron text-5xl font-black text-white/5 absolute top-4 right-6">{ps.num}</div>
                <div className="text-cyan-400 text-[9px] orbitron font-black tracking-widest uppercase mb-2">Step {ps.num}</div>
                <h3 className="orbitron text-xl font-black text-white uppercase mb-3">{ps.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{ps.desc}</p>
                {i < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-cyan-400/30">
                    <ChevronRight size={20} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        <div className="energy-divider mb-32" />

        {/* AI SECTION */}
        <section className="relative pt-32 lg:pt-48 border-t border-white/5 mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
            <div className="lg:col-span-4 space-y-10">
              <div className="text-cyan-400 text-[10px] orbitron font-black tracking-[0.5em] uppercase">AI Node</div>
              <h2 className="orbitron text-4xl lg:text-5xl font-black text-white leading-tight uppercase">
                <span className="chromatic-hover">ARCHITECT</span> <br /> YOUR <span className="text-cyan-400 glitch-text" data-text="VISION.">VISION.</span>
              </h2>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-cyan-400 glow-ring">
                  <Cpu size={24} className="animate-pulse" />
                </div>
                <div className="text-[9px] orbitron font-bold text-white/20 uppercase tracking-widest">Gemini-Pro Sync <br /> Active & Encrypted</div>
              </div>
            </div>
            <div className="lg:col-span-8">
              <AIAssistant />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center glass-deep p-16 lg:p-24 rounded-[60px] relative overflow-hidden holo-shimmer">
          <div className="relative z-10 space-y-8">
            <h2 className="orbitron text-4xl font-black text-white uppercase tracking-tighter">
              Ready to dominate? <span className="text-cyan-400 glitch-text" data-text="Let's go.">Let's go.</span>
            </h2>
            <p className="text-white/40 max-w-xl mx-auto">Choose a service and let's build something that defines your industry.</p>
            <a href="/contact" className="inline-block px-16 py-6 bg-cyan-400 text-black font-black orbitron rounded-full text-sm tracking-[0.3em] hover:bg-white transition-all shadow-[0_0_50px_rgba(0,242,255,0.3)] active:scale-95 border-glow">
              GET STARTED
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;