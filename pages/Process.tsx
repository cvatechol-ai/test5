import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PROCESS_STEPS } from '../constants';
import { ChevronRight, Database, Terminal, Shield, Box, Zap, Clock, CheckCircle2, ArrowRight, Layers, GitBranch, Rocket } from 'lucide-react';

const Process: React.FC = () => {
  const deliverables = [
    { phase: 'Discovery', items: ['Stakeholder Interviews', 'Market Analysis', 'Technical Audit', 'Competitive Research'], duration: '1-2 Weeks', color: 'cyan' },
    { phase: 'Design', items: ['Wireframes', 'High-Fidelity Mockups', 'Prototype', 'Design System'], duration: '2-3 Weeks', color: 'purple' },
    { phase: 'Build', items: ['Frontend Development', 'Backend APIs', 'Database Architecture', 'CI/CD Pipeline'], duration: '4-8 Weeks', color: 'blue' },
    { phase: 'Launch', items: ['QA Testing', 'Performance Audit', 'Deployment', 'Monitoring Setup'], duration: '1-2 Weeks', color: 'green' },
  ];

  const stats = [
    { val: '3x', label: 'Faster Than Average', icon: Zap },
    { val: '99.9%', label: 'Uptime Guarantee', icon: Shield },
    { val: '24h', label: 'Response Time', icon: Clock },
    { val: '0', label: 'Tolerance for Bugs', icon: CheckCircle2 },
  ];

  return (
    <div className="min-h-screen bg-[#020408] relative overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="circuit-pattern absolute inset-0 opacity-15" />
        <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] morph-blob bg-cyan-500/[0.04]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[35vw] h-[35vw] morph-blob bg-purple-500/[0.03]" style={{ animationDelay: '-4s' }} />
      </div>

      <div className="pt-48 pb-20 px-6 lg:px-12 max-w-[1600px] mx-auto relative z-10">
        
        {/* HEADER */}
        <div className="text-center mb-48">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-cyan-400 text-[12px] font-black orbitron tracking-[0.8em] uppercase mb-12"
          >
            Operational Doctrine
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="orbitron text-fluid-lg font-black mb-16 uppercase leading-none text-white"
          >
            THE <span className="text-cyan-400 glitch-text" data-text="PROTOCOLS.">PROTOCOLS.</span>
          </motion.h1>
          <p className="text-2xl text-white/30 max-w-3xl mx-auto font-light leading-relaxed">
            Our methodology is a refined synthesis of agile efficiency and architectural rigor, optimized for high-complexity digital ecosystems.
          </p>
        </div>

        {/* PROCESS METRICS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-deep p-8 rounded-3xl text-center group hover:border-cyan-400/20 transition-all"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-white/5 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black transition-all glow-ring">
                <s.icon size={24} />
              </div>
              <div className="orbitron text-3xl font-black text-white mb-1">{s.val}</div>
              <div className="text-[8px] orbitron font-bold text-white/30 uppercase tracking-widest">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="energy-divider mb-32" />

        {/* TIMELINE STEPS */}
        <div className="space-y-64 relative">
          {/* Animated Connection Line */}
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-px h-[calc(100%-400px)] hidden lg:block overflow-hidden">
            <motion.div 
              animate={{ 
                backgroundColor: ['rgba(34, 211, 238, 0.2)', 'rgba(34, 211, 238, 0.6)', 'rgba(34, 211, 238, 0.2)'],
                boxShadow: ['0 0 0px rgba(34, 211, 238, 0)', '0 0 15px rgba(34, 211, 238, 0.4)', '0 0 0px rgba(34, 211, 238, 0)']
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-full h-full"
            />
            <motion.div 
              animate={{ y: ['-100%', '200%'] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400 to-transparent h-1/4 w-[2px] blur-[1px]"
            />
          </div>

          {PROCESS_STEPS.map((step, i) => (
            <motion.div 
              key={step.id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col lg:flex-row gap-20 lg:gap-40 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="flex-1 space-y-10 relative">
                <div className="orbitron text-[140px] font-black text-white/[0.03] absolute -top-24 -left-12 pointer-events-none select-none leading-none">
                  {step.number}
                </div>
                
                <div className="flex items-center gap-8 relative z-10">
                  <motion.div 
                    whileHover={{ 
                      scale: 1.15, 
                      borderColor: 'rgba(34, 211, 238, 0.4)',
                      boxShadow: '0 0 30px rgba(34, 211, 238, 0.2)'
                    }}
                    className="w-24 h-24 bg-white/5 glass rounded-[32px] flex items-center justify-center text-4xl border border-white/5 shadow-xl transition-all duration-300 cursor-pointer glow-ring"
                  >
                    {step.icon}
                  </motion.div>
                  <div>
                     <div className="text-cyan-400 text-[10px] orbitron font-bold tracking-[0.4em] mb-2">PHASE {step.number}</div>
                     <h2 className="orbitron text-4xl lg:text-5xl font-black text-white chromatic-hover">{step.title}</h2>
                  </div>
                </div>
                
                <p className="text-xl lg:text-2xl text-white/40 leading-relaxed font-light">{step.description}</p>
                
                <div className="grid grid-cols-2 gap-4">
                   {['Data Mining', 'Structural Audits', 'Logic Mapping', 'Risk Analysis'].slice(0, 3 + i % 2).map((tag, idx) => (
                     <motion.div 
                       key={idx} 
                       whileHover={{ x: 5, color: '#22d3ee' }}
                       className="flex items-center gap-3 text-[10px] orbitron font-bold text-white/30 uppercase tracking-widest transition-colors cursor-default neon-underline"
                     >
                       <ChevronRight size={14} className="text-cyan-400" /> {tag}
                     </motion.div>
                   ))}
                </div>
              </div>

              <div className="flex-1 w-full relative group">
                <motion.div 
                  whileHover={{ 
                    scale: 1.03,
                    borderColor: 'rgba(34, 211, 238, 0.2)',
                    boxShadow: '0 40px 100px -20px rgba(0, 0, 0, 0.8), 0 0 30px rgba(34, 211, 238, 0.1)'
                  }}
                  className="aspect-[16/10] glass-deep rounded-[60px] border border-white/5 flex items-center justify-center relative overflow-hidden transition-all duration-700 shadow-2xl holo-shimmer"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/[0.03] to-transparent" />
                  <div className="absolute inset-0 circuit-pattern opacity-20" />
                  
                  <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity p-12">
                     <div className="w-full h-full border border-dashed border-white/10 rounded-[40px] relative overflow-hidden">
                        <motion.div 
                          animate={{ y: ['-100%', '100%'] }}
                          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                          className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent h-1/4"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Box size={80} className="text-white/5 animate-pulse" />
                        </div>
                     </div>
                  </div>

                  <div className="absolute top-8 left-8 text-[8px] orbitron font-bold text-cyan-400/30 flex flex-col gap-1">
                    <span>CRC_CHECK_STABLE</span>
                    <span>BUFF_X_A00{i}</span>
                  </div>
                  <div className="absolute bottom-8 right-8 text-[8px] orbitron font-bold text-white/10">
                    SECURE_LAYER_V2.9
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="energy-divider my-32" />

        {/* DELIVERABLES TABLE */}
        <section className="mb-32">
          <div className="text-center mb-20 space-y-4">
            <div className="text-cyan-400 text-[10px] orbitron font-black tracking-[0.5em] uppercase flex items-center justify-center gap-3">
              <Layers size={14} /> Phase Deliverables
            </div>
            <h2 className="orbitron text-4xl lg:text-6xl font-black text-white uppercase tracking-tighter">
              What You <span className="gradient-text-animated">Receive.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {deliverables.map((d, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-3xl border border-white/5 industry-card"
              >
                <div className="text-[9px] orbitron font-black text-cyan-400 uppercase tracking-widest mb-2">Phase {i + 1}</div>
                <h3 className="orbitron text-xl font-black text-white uppercase mb-4">{d.phase}</h3>
                <div className="space-y-3 mb-6">
                  {d.items.map((item, j) => (
                    <div key={j} className="flex items-center gap-3 text-xs text-white/50">
                      <CheckCircle2 size={12} className="text-cyan-400 flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-white/5">
                  <div className="text-[8px] orbitron font-bold text-white/20 uppercase tracking-widest">Duration</div>
                  <div className="orbitron text-lg font-black text-white">{d.duration}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
        
        {/* CTA */}
        <section className="text-center glass-deep p-20 lg:p-32 rounded-[60px] relative overflow-hidden holo-shimmer">
           <div className="relative z-10 space-y-12">
              <h2 className="orbitron text-5xl font-black text-white uppercase tracking-tighter">
                READY TO <span className="text-cyan-400 glitch-text" data-text="DEPLOY?">DEPLOY?</span>
              </h2>
              <p className="text-xl text-white/40 max-w-2xl mx-auto font-light leading-relaxed">Experience the precision of TechOl. We bridge the gap between complex engineering and exceptional user experiences.</p>
              <Link to="/contact" className="inline-block px-20 py-8 bg-white text-black font-black orbitron rounded-full text-sm tracking-[0.4em] hover:bg-cyan-400 transition-all shadow-xl active:scale-95 border-glow">START DISCOVERY</Link>
           </div>
        </section>
      </div>
    </div>
  );
};

export default Process;