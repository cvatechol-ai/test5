
import React from 'react';
import { Shield, Lock, Eye, Database, FileKey, ShieldAlert, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

const Privacy: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#020408] mesh-gradient overflow-hidden">
      {/* Background Graphics */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="circuit-pattern absolute inset-0 opacity-15" />
        <div className="absolute top-[30%] right-[10%] w-[40vw] h-[40vw] morph-blob bg-cyan-500/[0.03]" />
        <div className="absolute bottom-[20%] left-[-10%] w-[35vw] h-[35vw] morph-blob bg-blue-500/[0.03]" style={{ animationDelay: '-5s' }} />
      </div>

      <div className="max-w-5xl mx-auto px-6 py-32 relative z-10 min-h-screen">
        <header className="mb-24 text-center space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="text-cyan-400 text-[10px] font-black orbitron tracking-[0.6em] uppercase flex items-center justify-center gap-4"
          >
            <ShieldAlert size={16} className="flicker" />
            Legal Protocol
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="orbitron text-5xl md:text-7xl font-black uppercase text-white tracking-tighter"
          >
            PRIVACY <span className="text-cyan-400 italic glitch-text" data-text="POLICY.">POLICY.</span>
          </motion.h1>
          <div className="flex items-center justify-center gap-4 text-white/40 text-sm orbitron tracking-widest uppercase">
            <span>Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
            <span className="text-cyan-400">ENFORCED</span>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {[
            { label: 'AES-256', sub: 'Encryption Standard', icon: Lock },
            { label: 'Zero-Log', sub: 'Data Policy', icon: Database },
            { label: 'TLS 1.3', sub: 'Transport Security', icon: FileKey },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-6 rounded-3xl border border-white/5 flex flex-col items-center justify-center text-center group hover:border-cyan-400/30 transition-all hover:bg-white/[0.02]"
            >
              <stat.icon size={24} className="text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
              <div className="orbitron font-black text-xl text-white tracking-widest">{stat.label}</div>
              <div className="text-[9px] text-white/40 uppercase tracking-[0.3em] font-bold mt-2">{stat.sub}</div>
            </motion.div>
          ))}
        </div>

        <div className="space-y-8">
          {[
            {
              icon: Shield,
              title: 'Data Sovereignty & Collection',
              content: 'At TechOl Studio, we prioritize digital sovereignty. We collect minimal personal data—primarily information you voluntarily provide via our contact forms (Name, Email, Project Details) to facilitate communication. We strictly enforce a zero-sell policy; your data is never brokered to third parties.'
            },
            {
              icon: Cpu,
              title: 'Infrastructure Security',
              content: 'We employ military-grade encryption standards (AES-256) for data at rest and TLS 1.3 for data in transit. While no system is theoretically impenetrable, our core architecture is designed with a "security-first" perimeter to mitigate vectors of attack and unauthorized access.'
            },
            {
              icon: Eye,
              title: 'Telemetry & Cookies',
              content: 'We utilize essential session tokens solely for authentication and state management. Aggregate analytical telemetry is completely anonymized, stripped of PII (Personally Identifiable Information), and utilized strictly to optimize system performance and minimize latency.'
            }
          ].map((section, idx) => (
            <motion.section 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-deep p-10 md:p-14 rounded-[40px] border-white/5 space-y-6 hover:border-cyan-400/20 transition-all group holo-shimmer overflow-hidden relative"
            >
              <div className="flex items-center gap-6 text-cyan-400 mb-8 border-b border-white/5 pb-8">
                <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 flex items-center justify-center glow-ring group-hover:bg-cyan-400 group-hover:text-black transition-all">
                  <section.icon size={24} />
                </div>
                <h2 className="orbitron text-2xl md:text-3xl font-black text-white uppercase chromatic-hover tracking-tight">{section.title}</h2>
              </div>
              <p className="text-white/60 leading-relaxed font-light text-lg">
                {section.content}
              </p>
            </motion.section>
          ))}
        </div>
        
        <div className="energy-divider mt-24 mb-16" />
        
        <div className="text-center">
          <p className="text-white/30 text-sm font-light">Direct legal inquiries to <a href="mailto:legal@techol.in" className="text-cyan-400 hover:underline">legal@techol.in</a></p>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
