
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FAQS } from '../constants';
import { Plus, Minus, HelpCircle, PhoneCall, Bot, Search, X, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';

type CategoryType = 'all' | 'technical' | 'billing' | 'process' | 'legal';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: { id: CategoryType; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'technical', label: 'Technical' },
    { id: 'billing', label: 'Billing' },
    { id: 'process', label: 'Process' },
    { id: 'legal', label: 'Legal' },
  ];

  const filteredFaqs = useMemo(() => {
    let results = FAQS;

    // Filter by category
    if (activeCategory !== 'all') {
      results = results.filter(faq => faq.category === activeCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      results = results.filter(
        faq =>
          faq.question.toLowerCase().includes(query) ||
          faq.answer.toLowerCase().includes(query)
      );
    }

    return results;
  }, [activeCategory, searchQuery]);

  const handleCategoryChange = (category: CategoryType) => {
    setActiveCategory(category);
    setOpenIndex(null); // Reset open index when changing category
  };

  const clearSearch = () => {
    setSearchQuery('');
    setOpenIndex(null);
  };

  return (
    <div className="relative min-h-screen bg-[#020408] mesh-gradient overflow-hidden">
      {/* Background Graphics */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="circuit-pattern absolute inset-0 opacity-15" />
        <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] morph-blob bg-cyan-500/[0.04]" />
        <div className="absolute bottom-[20%] left-[-10%] w-[35vw] h-[35vw] morph-blob bg-purple-500/[0.03]" style={{ animationDelay: '-3s' }} />
      </div>

      <div className="pt-40 pb-20 px-6 max-w-4xl mx-auto relative z-10 min-h-screen">
        <header className="text-center mb-16 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-cyan-400 text-[10px] font-black orbitron tracking-[0.6em] uppercase flex items-center justify-center gap-4"
          >
            <HelpCircle size={16} className="flicker" />
            Support Protocols
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="orbitron text-5xl md:text-7xl font-black uppercase tracking-tighter text-white"
          >
            INTELLIGENCE <span className="text-cyan-400 italic glitch-text" data-text="HUB.">HUB.</span>
          </motion.h1>
          <p className="text-white/40 font-light text-lg max-w-2xl mx-auto">Access the collective knowledge base for quick resolutions and technical clarifications.</p>
        </header>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="relative">
            <Search size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions..."
              className="w-full glass px-14 py-5 rounded-2xl border border-white/10 text-sm text-white placeholder-white/30 focus:outline-none focus:border-cyan-400/50 transition-all"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-6 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white/50 hover:bg-white/20 hover:text-white transition-all"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </motion.div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat, i) => (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-6 py-3 rounded-full text-[10px] orbitron font-bold uppercase tracking-widest transition-all border ${
                activeCategory === cat.id
                  ? 'bg-cyan-400 text-black border-cyan-400 shadow-[0_0_20px_rgba(0,242,255,0.3)]'
                  : 'glass border-white/10 text-white/50 hover:text-white hover:border-white/30'
              }`}
            >
              {cat.label}
            </motion.button>
          ))}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-8">
          <div className="text-[10px] orbitron font-bold text-white/30 uppercase tracking-widest flex items-center gap-2">
            <Filter size={12} />
            {filteredFaqs.length} {filteredFaqs.length === 1 ? 'Result' : 'Results'}
            {activeCategory !== 'all' && ` in ${activeCategory}`}
            {searchQuery && ` for "${searchQuery}"`}
          </div>
          {(activeCategory !== 'all' || searchQuery) && (
            <button
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); setOpenIndex(null); }}
              className="text-[10px] orbitron font-bold text-cyan-400 uppercase tracking-widest hover:text-white transition-colors"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* FAQ List */}
        <div className="space-y-6 mb-24">
          <AnimatePresence mode="popLayout">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, i) => (
                <motion.div
                  key={`${faq.question}-${i}`}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.03 }}
                  className={`glass rounded-3xl border transition-all duration-300 ${openIndex === i ? 'border-cyan-400/30 shadow-[0_0_30px_rgba(0,242,255,0.05)]' : 'border-white/5 hover:border-white/10'}`}
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full px-8 py-8 flex items-center justify-between transition-all text-left group"
                  >
                    <div className="flex-1 pr-6">
                      <span className="orbitron text-lg font-bold text-white group-hover:text-cyan-400 transition-colors block">
                        {faq.question}
                      </span>
                      {faq.category && (
                        <span className="text-[9px] orbitron font-bold text-cyan-400/50 uppercase tracking-widest mt-2 block">
                          {faq.category}
                        </span>
                      )}
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 text-cyan-400">
                      {openIndex === i ? <Minus size={18} /> : <Plus size={18} />}
                    </div>
                  </button>
                  <AnimatePresence>
                    {openIndex === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-10 pb-10 pt-2 text-white/50 leading-relaxed font-light">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-white/5 flex items-center justify-center text-white/20">
                  <Search size={32} />
                </div>
                <h3 className="orbitron text-xl font-bold text-white/50 mb-2">No Results Found</h3>
                <p className="text-white/30 text-sm">Try adjusting your search or filter criteria</p>
                <button
                  onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
                  className="mt-6 px-8 py-3 glass rounded-full text-[10px] orbitron font-bold text-cyan-400 uppercase tracking-widest border border-cyan-400/30 hover:bg-cyan-400 hover:text-black transition-all"
                >
                  Reset Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="energy-divider mb-24" />

        {/* Support Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-deep p-12 rounded-[40px] border-cyan-500/10 holo-shimmer group relative overflow-hidden"
          >
            <div className="w-16 h-16 rounded-2xl bg-cyan-400/10 flex items-center justify-center text-cyan-400 mb-8 group-hover:scale-110 transition-transform glow-ring">
              <PhoneCall size={28} />
            </div>
            <h3 className="orbitron text-2xl font-black mb-4 text-white uppercase chromatic-hover">Direct Uplink</h3>
            <p className="text-white/40 text-sm mb-8 leading-relaxed">Our human advisors are ready to assist you in real-time with comprehensive solutions.</p>
            <Link to="/contact" className="inline-block px-10 py-4 bg-white text-black orbitron font-black rounded-full text-[10px] tracking-widest hover:bg-cyan-400 transition-colors border-glow shadow-lg">
              CONTACT SUPPORT
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-12 rounded-[40px] border-white/5 group relative overflow-hidden"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-white mb-8 group-hover:bg-white group-hover:text-black transition-all">
              <Bot size={28} />
            </div>
            <h3 className="orbitron text-2xl font-black mb-4 text-white uppercase tracking-tighter">AI Assistant</h3>
            <p className="text-white/40 text-sm mb-8 leading-relaxed">Engage our Gemini-powered proprietary neural node for instant technical scoping.</p>
            <Link to="/services" className="inline-block px-10 py-4 glass border-white/10 text-white orbitron font-bold rounded-full text-[10px] tracking-widest hover:bg-white hover:text-black transition-all">
              LAUNCH AI NODE
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
