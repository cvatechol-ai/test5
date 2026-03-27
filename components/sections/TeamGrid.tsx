import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Twitter, Github, Mail } from 'lucide-react';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  image?: string;
  bio: string;
  skills: string[];
  social?: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    email?: string;
  };
}

interface TeamGridProps {
  members: TeamMember[];
  title?: string;
  subtitle?: string;
}

const TeamGrid: React.FC<TeamGridProps> = ({
  members,
  title = 'The Architects',
  subtitle = 'Meet the minds behind your digital transformation'
}) => {
  return (
    <section className="py-20 lg:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 circuit-pattern opacity-10 pointer-events-none" />

      <div className="max-w-[1600px] mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="text-cyan-400 text-[10px] orbitron font-black tracking-[0.5em] uppercase mb-4">
            Core Team
          </div>
          <h2 className="orbitron text-4xl lg:text-5xl font-black text-white uppercase tracking-tighter mb-4">
            {title}
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">{subtitle}</p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {members.map((member, i) => (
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
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      />
                    ) : (
                      <span className="orbitron text-3xl font-black text-cyan-400">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    )}
                  </div>

                  {/* Status Indicator */}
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
                  {member.skills.slice(0, 4).map((skill, j) => (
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
                      <a
                        href={member.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/30 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all"
                      >
                        <Linkedin size={16} />
                      </a>
                    )}
                    {member.social.twitter && (
                      <a
                        href={member.social.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/30 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all"
                      >
                        <Twitter size={16} />
                      </a>
                    )}
                    {member.social.github && (
                      <a
                        href={member.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/30 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all"
                      >
                        <Github size={16} />
                      </a>
                    )}
                    {member.social.email && (
                      <a
                        href={`mailto:${member.social.email}`}
                        className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/30 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all"
                      >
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
    </section>
  );
};

export default TeamGrid;
