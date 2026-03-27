
import React from 'react';
import { Scale, FileText, AlertTriangle, Copyright, ArrowRight, Ban } from 'lucide-react';
import { motion } from 'framer-motion';

const Legal: React.FC = () => {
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
            <Scale size={16} className="flicker" />
            Legal Architecture
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="orbitron text-5xl md:text-7xl font-black uppercase text-white tracking-tighter"
          >
            TERMS <span className="text-cyan-400 italic glitch-text" data-text="OF USE.">OF USE.</span>
          </motion.h1>
          <div className="flex items-center justify-center gap-4 text-white/40 text-sm orbitron tracking-widest uppercase">
            <span>Effective Date: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
            <span className="text-cyan-400">ACTIVE</span>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {[
            { label: 'IP Rights', sub: 'Client Ownership', icon: Copyright },
            { label: 'MSA', sub: 'Master Services Agreement', icon: FileText },
            { label: 'Liability', sub: 'Limitation Framework', icon: Ban },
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
              icon: FileText,
              title: 'Engagement & scope',
              content: 'By accessing TechOl Studio\'s services, you agree to these terms. All project engagements, deliverables, milestones, and payment schedules are governed by a separate Master Services Agreement (MSA) signed securely prior to project initialization. The MSA supersedes any informal communications.'
            },
            {
              icon: ArrowRight,
              title: 'Intellectual Property Transfer',
              content: 'Upon full and final payment, all final deliverables (including source code, design assets, and compiled binaries) become the exclusive property of the client. TechOl Studio retains the right to display the non-confidential elements of the work in our portfolio and marketing materials unless a specific Non-Disclosure Agreement (NDA) enforces otherwise.'
            },
            {
              icon: AlertTriangle,
              title: 'Limitation of Liability',
              content: 'TechOl Studio acts as a service provider. We are not liable for indirect, incidental, punitive, or consequential damages arising from the use or inability to use our digital products, including data loss or business interruption. We provide a negotiated warranty period for critical bug fixes post-deployment as defined in individual service level agreements (SLAs).'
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
          <p className="text-white/30 text-sm font-light">For contract reviews and legal notices, contact <a href="mailto:legal@techol.in" className="text-cyan-400 hover:underline">legal@techol.in</a></p>
        </div>
      </div>
    </div>
  );
};

export default Legal;
