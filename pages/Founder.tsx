
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Terminal, Globe, Cpu, Code, Layers, Hexagon, Database, Binary, Rocket, TrendingUp, Award, Users, Clock, GitBranch, Star, Heart, Target, Briefcase, Linkedin, Twitter, Github, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TEAM_MEMBERS, MILESTONES } from '../constants';

const Team: React.FC = () => {
  const milestones = MILESTONES;

  const values = [
    { icon: Zap, title: 'Speed', desc: 'We ship 3x faster than industry average without cutting corners.' },
    { icon: ShieldCheck, title: 'Quality', desc: 'Every line of code is reviewed, tested, and battle-hardened.' },
    { icon: Heart, title: 'Passion', desc: 'We obsess over pixels, performance, and client satisfaction.' },
    { icon: Target, title: 'Precision', desc: 'Data-driven decisions. Zero guesswork. Maximum impact.' },
  ];

  const expertise = [
    { name: 'System Architecture', pct: 98 },
    { name: 'Full-Stack Engineering', pct: 95 },
    { name: 'UI/UX & 3D Design', pct: 92 },
    { name: 'Cloud Infrastructure', pct: 90 },
    { name: 'AI/ML Integration', pct: 85 },
    { name: 'Mobile Development', pct: 88 },
  ];

  return (
    <div className="min-h-screen bg-[#020408] relative overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="grid-bg absolute inset-0 opacity-10" />
        <div className="circuit-pattern absolute inset-0 opacity-15" />
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] morph-blob bg-cyan-500/[0.06]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] morph-blob bg-purple-500/[0.04]" style={{ animationDelay: '-4s' }} />
      </div>

      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-48 relative z-10">
        
        {/* HEADER */}
        <div className="text-center mb-32 space-y-6">
           <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-cyan-400 text-[12px] font-black orbitron tracking-[0.6em] uppercase flex items-center justify-center gap-3"
            >
              <Hexagon size={14} className="animate-pulse" />
              Command Structure
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="orbitron text-5xl lg:text-7xl font-black uppercase leading-tight text-white"
            >
              THE <span className="text-cyan-400 glitch-text" data-text="ARCHITECT.">ARCHITECT.</span>
            </motion.h1>
            <p className="text-white/30 text-lg max-w-2xl mx-auto">The mind behind TechOl's engineering philosophy and cinematic design language.</p>
        </div>

        {/* FOUNDER CARD - Full Width */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="glass-deep p-12 lg:p-16 rounded-[50px] relative overflow-hidden holo-shimmer">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Cpu size={200} />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 relative z-10">
              {/* Left: Identity */}
              <div className="space-y-8">
                <div className="inline-block px-4 py-2 bg-cyan-500/20 rounded-full border border-cyan-500/30 text-cyan-400 text-[9px] orbitron font-black uppercase tracking-widest">
                  Founder & Lead Engineer
                </div>
                <h2 className="orbitron text-5xl font-black text-white uppercase chromatic-hover">Vihaan Sankhla</h2>
                <div className="text-white/40 font-mono text-sm">@VihaanSankhla</div>
                <p className="text-lg text-white/60 font-light leading-relaxed">
                  As the Founding Engineer, Vihaan operates at the intersection of extreme performance and cinematic design. He architects the technical backbone of every project, ensuring every pixel serves a logical purpose.
                </p>
              </div>

              {/* Center: Skills */}
              <div className="space-y-6">
                <h4 className="orbitron text-xs font-bold text-white uppercase tracking-widest border-b border-white/5 pb-4">Technical Proficiency</h4>
                {expertise.map((skill, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-[10px] orbitron font-bold text-white/50 uppercase tracking-widest">
                      <span>{skill.name}</span>
                      <span className="text-cyan-400">{skill.pct}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: i * 0.1 }}
                        className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Right: Stats */}
              <div className="space-y-6">
                <h4 className="orbitron text-xs font-bold text-white uppercase tracking-widest border-b border-white/5 pb-4">Impact Metrics</h4>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { val: '140+', label: 'Projects' },
                    { val: '4+', label: 'Years' },
                    { val: '98%', label: 'Retention' },
                    { val: '12', label: 'Awards' },
                    { val: '6', label: 'Verticals' },
                    { val: '24/7', label: 'Uptime' },
                  ].map((s, i) => (
                    <div key={i} className="glass p-4 rounded-2xl border border-white/5 text-center glow-ring">
                      <div className="orbitron text-2xl font-black text-white">{s.val}</div>
                      <div className="text-[8px] orbitron font-bold text-white/30 uppercase tracking-widest mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  {['React/Next.js', 'TypeScript', 'Node.js', 'Python', 'Three.js', 'AWS/GCP'].map((t, i) => (
                    <div key={i} className="flex items-center gap-2 text-[10px] orbitron font-bold text-white/40 uppercase tracking-widest">
                      <Terminal size={10} className="text-cyan-400" /> {t}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="energy-divider mb-32" />

        {/* TIMELINE */}
        <div className="mb-32">
          <div className="text-center mb-20 space-y-4">
            <div className="text-cyan-400 text-[10px] orbitron font-black tracking-[0.5em] uppercase flex items-center justify-center gap-3">
              <Clock size={14} /> Evolution Log
            </div>
            <h2 className="orbitron text-4xl lg:text-6xl font-black text-white uppercase tracking-tighter">
              The <span className="gradient-text-animated">Journey.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass p-8 rounded-3xl border border-white/5 holo-shimmer relative group hover:border-cyan-400/20 transition-all"
              >
                <div className="orbitron text-6xl font-black text-white/5 absolute top-4 right-6">{m.year}</div>
                <div className="text-4xl mb-4">{m.icon}</div>
                <div className="orbitron text-sm font-black text-cyan-400 mb-2">{m.year}</div>
                <h3 className="orbitron text-xl font-black text-white mb-3 uppercase">{m.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{m.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="energy-divider mb-32" />

        {/* TEAM SECTION */}
        <div className="mb-32">
          <div className="text-center mb-20 space-y-4">
            <div className="text-cyan-400 text-[10px] orbitron font-black tracking-[0.5em] uppercase flex items-center justify-center gap-3">
              <Users size={14} /> Core Team
            </div>
            <h2 className="orbitron text-4xl lg:text-6xl font-black text-white uppercase tracking-tighter">
              The <span className="gradient-text-animated">Architects.</span>
            </h2>
            <p className="text-white/30 max-w-2xl mx-auto text-lg">Meet the minds behind your digital transformation.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM_MEMBERS.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="glass-deep rounded-[40px] p-8 border border-white/5 hover:border-cyan-400/20 transition-all duration-500 h-full flex flex-col">
                  {/* Avatar */}
                  <div className="relative mb-6">
                    <div className="w-24 h-24 mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-cyan-400/20 to-purple-500/20 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                      <span className="orbitron text-3xl font-black text-cyan-400">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 glass rounded-full">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-[8px] orbitron font-bold text-white/50 uppercase">Available</span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="text-center mb-6">
                    <h3 className="orbitron text-xl font-black text-white uppercase mb-1 group-hover:text-cyan-400 transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-[10px] orbitron font-bold text-cyan-400/60 uppercase tracking-widest">
                      {member.role}
                    </p>
                  </div>

                  {/* Bio */}
                  <p className="text-white/40 text-sm text-center leading-relaxed mb-6 flex-grow">
                    {member.bio}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap justify-center gap-2 mb-6">
                    {member.skills.slice(0, 3).map((skill, j) => (
                      <span
                        key={j}
                        className="px-3 py-1 bg-white/5 rounded-full text-[9px] orbitron font-bold text-white/50 uppercase tracking-wider"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Social Links */}
                  {member.social && (
                    <div className="flex justify-center gap-3 pt-4 border-t border-white/5">
                      {member.social.linkedin && (
                        <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/30 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all">
                          <Linkedin size={16} />
                        </a>
                      )}
                      {member.social.twitter && (
                        <a href={member.social.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/30 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all">
                          <Twitter size={16} />
                        </a>
                      )}
                      {member.social.github && (
                        <a href={member.social.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/30 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all">
                          <Github size={16} />
                        </a>
                      )}
                      {member.social.email && (
                        <a href={`mailto:${member.social.email}`} className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/30 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all">
                          <Mail size={16} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="energy-divider mb-32" />

        {/* VALUES */}
        <div className="mb-32">
          <div className="text-center mb-20 space-y-4">
            <h2 className="orbitron text-4xl lg:text-6xl font-black text-white uppercase tracking-tighter">
              Core <span className="text-cyan-400">Values.</span>
            </h2>
            <p className="text-white/30 max-w-2xl mx-auto text-lg">The principles that guide every decision at TechOl.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-deep p-10 rounded-[40px] text-center group hover:border-cyan-400/20 transition-all"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-white/5 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black transition-all glow-ring">
                  <v.icon size={28} />
                </div>
                <h3 className="orbitron text-lg font-black text-white uppercase mb-3">{v.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <section className="text-center glass-deep p-20 lg:p-32 rounded-[60px] relative overflow-hidden holo-shimmer">
           <div className="relative z-10 space-y-12">
             <h2 className="orbitron text-4xl lg:text-5xl font-black text-white uppercase tracking-tighter">
               Ready to Build <span className="text-cyan-400 glitch-text" data-text="Together?">Together?</span>
             </h2>
             <p className="text-xl text-white/40 max-w-2xl mx-auto font-light leading-relaxed">
               Let's architect something extraordinary. The uplink is open.
             </p>
             <Link to="/contact" className="inline-block px-20 py-8 bg-cyan-400 text-black font-black orbitron rounded-full text-sm tracking-[0.4em] hover:bg-white transition-all shadow-[0_0_60px_rgba(0,242,255,0.3)] active:scale-95 border-glow">
               START PROJECT
             </Link>
           </div>
        </section>
      </div>
    </div>
  );
};

export default Team;
