
import React from 'react';
import { motion } from 'framer-motion';
import { PRICING_PLANS, FAQS } from '../constants';
import { Check, X, ArrowRight, Shield, Zap, Clock, HeadphonesIcon, Star, Rocket, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing: React.FC = () => {
  const [openFaq, setOpenFaq] = React.useState<number | null>(null);
  const [isAnnual, setIsAnnual] = React.useState(false);

  // Calculate prices (annual = 20% discount)
  const getPrice = (basePrice: string) => {
    const numericPrice = parseInt(basePrice.replace(/,/g, ''));
    if (isAnnual) {
      const annualPrice = Math.floor(numericPrice * 12 * 0.8); // 20% off
      return annualPrice.toLocaleString('en-IN');
    }
    return basePrice;
  };

  const getSavings = (basePrice: string) => {
    const numericPrice = parseInt(basePrice.replace(/,/g, ''));
    const annualFull = numericPrice * 12;
    const annualDiscounted = Math.floor(annualFull * 0.8);
    return (annualFull - annualDiscounted).toLocaleString('en-IN');
  };

  const guarantees = [
    { icon: Shield, title: '100% Money Back', desc: 'Full refund if not satisfied within the first 7 days of the project.' },
    { icon: Clock, title: 'On-Time Delivery', desc: 'We guarantee delivery on the agreed timeline or 20% discount applied.' },
    { icon: Zap, title: 'Free Revisions', desc: 'Unlimited revisions during the development phase. Your vision, perfected.' },
    { icon: HeadphonesIcon, title: 'Dedicated Support', desc: 'Direct access to your project lead via WhatsApp, Slack, or Email.' },
  ];

  const comparisons = [
    { name: 'Number of Pages', starter: '3-5', pro: '10-15', ent: 'Unlimited' },
    { name: 'UI/UX Design', starter: 'Basic', pro: 'Advanced', ent: 'Custom' },
    { name: 'SEO Optimization', starter: 'Basic', pro: 'Advanced', ent: 'Full' },
    { name: 'Responsive Design', starter: true, pro: true, ent: true },
    { name: 'E-Commerce Integration', starter: false, pro: true, ent: true },
    { name: 'API Development', starter: false, pro: true, ent: true },
    { name: 'Analytics Dashboard', starter: false, pro: true, ent: true },
    { name: 'Custom Animations', starter: false, pro: 'Basic', ent: 'Advanced' },
    { name: 'CMS Integration', starter: false, pro: true, ent: true },
    { name: '24/7 Support', starter: false, pro: false, ent: true },
    { name: 'Dedicated PM', starter: false, pro: false, ent: true },
    { name: 'SLA Guarantee', starter: false, pro: false, ent: true },
  ];

  return (
    <div className="min-h-screen bg-[#020408] relative overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="circuit-pattern absolute inset-0 opacity-15" />
        <div className="absolute top-[10%] right-[-5%] w-[40vw] h-[40vw] morph-blob bg-cyan-500/[0.04]" />
        <div className="absolute bottom-[10%] left-[-5%] w-[30vw] h-[30vw] morph-blob bg-purple-500/[0.03]" style={{ animationDelay: '-4s' }} />
      </div>

      <div className="max-w-[1600px] mx-auto px-6 py-32 space-y-32 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto pt-16 space-y-6">
          <div className="text-cyan-400 text-[10px] orbitron font-black tracking-[0.5em] uppercase flex items-center justify-center gap-3">
            <Star size={14} className="flicker" /> Investment Plans
          </div>
          <h1 className="orbitron text-5xl md:text-7xl font-black uppercase tracking-tight text-white">
            Simple <span className="text-cyan-400 glitch-text" data-text="Pricing.">Pricing.</span>
          </h1>
          <p className="text-blue-100/50 text-lg">Transparent packages tailored for different stages of business growth. No hidden fees. No surprises.</p>
        </div>

        {/* BILLING TOGGLE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-6 mb-16"
        >
          <span className={`text-sm orbitron font-bold uppercase tracking-widest transition-colors ${!isAnnual ? 'text-white' : 'text-white/30'}`}>
            Monthly
          </span>
          <button
            onClick={() => setIsAnnual(!isAnnual)}
            className="relative w-20 h-10 glass rounded-full border border-white/10 p-1 transition-colors hover:border-cyan-400/30"
          >
            <motion.div
              animate={{ x: isAnnual ? 40 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="w-8 h-8 bg-cyan-400 rounded-full shadow-[0_0_15px_rgba(0,242,255,0.5)]"
            />
          </button>
          <div className="flex items-center gap-2">
            <span className={`text-sm orbitron font-bold uppercase tracking-widest transition-colors ${isAnnual ? 'text-white' : 'text-white/30'}`}>
              Annual
            </span>
            {isAnnual && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-[10px] orbitron font-bold text-green-400 uppercase tracking-widest"
              >
                Save 20%
              </motion.span>
            )}
          </div>
        </motion.div>

        {/* PRICING CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {PRICING_PLANS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className={`glass-deep p-12 rounded-[48px] relative flex flex-col holo-shimmer ${plan.featured ? 'border-cyan-500/40 shadow-[0_0_50px_rgba(0,102,255,0.1)] scale-105 ring-1 ring-cyan-400/20' : ''}`}
            >
              {plan.featured && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-2 bg-cyan-500 text-black text-[10px] orbitron font-black rounded-full shadow-[0_0_15px_#00d4ff]">
                  MOST POPULAR
                </div>
              )}
              
              <div className="mb-10">
                <h3 className="orbitron text-xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-xs text-blue-100/40 font-medium">{plan.description}</p>
              </div>

              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-bold text-cyan-400">₹</span>
                <motion.span
                  key={isAnnual ? 'annual' : 'monthly'}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="orbitron text-5xl font-black text-white"
                >
                  {plan.monthlyPrice ? getPrice(plan.monthlyPrice) : getPrice(plan.price)}
                </motion.span>
                <span className="text-sm text-blue-100/30">/{isAnnual ? 'year' : 'mo'}</span>
              </div>

              {isAnnual && plan.monthlyPrice && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mb-8"
                >
                  <span className="text-[10px] orbitron font-bold text-green-400 uppercase tracking-widest">
                    Save ₹{getSavings(plan.monthlyPrice)} annually
                  </span>
                </motion.div>
              )}
              {!isAnnual && <div className="mb-8" />}

              <div className="space-y-6 mb-12 flex-grow">
                <div className="text-[10px] font-bold tracking-widest text-cyan-400 uppercase">What's Included</div>
                {plan.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-4 text-sm text-blue-100/70">
                    <Check size={16} className="text-cyan-400 flex-shrink-0" />
                    {feat}
                  </div>
                ))}
              </div>

              <Link 
                to="/contact" 
                className={`w-full py-5 rounded-3xl font-bold orbitron text-xs tracking-widest transition-all text-center block ${plan.featured ? 'bg-cyan-500 text-black hover:bg-cyan-400 shadow-[0_0_20px_rgba(0,212,255,0.3)]' : 'bg-white/5 border border-white/10 hover:bg-white/10 text-white'}`}
              >
                Get Started Now
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="energy-divider" />

        {/* GUARANTEES */}
        <section>
          <div className="text-center mb-16 space-y-4">
            <h2 className="orbitron text-4xl lg:text-5xl font-black text-white uppercase tracking-tighter">
              Our <span className="gradient-text-animated">Guarantees.</span>
            </h2>
            <p className="text-white/30 max-w-xl mx-auto">Risk-free engagement. Your investment is always protected.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {guarantees.map((g, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-3xl border border-white/5 group hover:border-cyan-400/20 transition-all industry-card"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black transition-all mb-6 glow-ring">
                  <g.icon size={24} />
                </div>
                <h3 className="orbitron text-sm font-black text-white uppercase mb-3">{g.title}</h3>
                <p className="text-white/40 text-xs leading-relaxed">{g.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <div className="energy-divider" />

        {/* COMPARISON TABLE */}
        <section className="glass-deep p-10 lg:p-16 rounded-[60px] relative overflow-hidden">
          <div className="absolute inset-0 hex-grid-overlay pointer-events-none" />
          <div className="relative z-10">
            <h2 className="orbitron text-3xl font-bold text-center mb-16 text-white">
              Compare All <span className="text-cyan-400">Features</span>
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="py-6 text-sm orbitron font-bold uppercase tracking-widest text-blue-100/40">Feature</th>
                    <th className="py-6 text-sm orbitron font-bold text-center text-white/60">Starter</th>
                    <th className="py-6 text-sm orbitron font-bold text-center text-cyan-400">Pro</th>
                    <th className="py-6 text-sm orbitron font-bold text-center text-white/60">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisons.map((row, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                      <td className="py-5 text-sm font-medium text-blue-100/60">{row.name}</td>
                      <td className="py-5 text-sm text-center">
                        {typeof row.starter === 'string' ? <span className="text-white/50">{row.starter}</span> : (row.starter ? <Check className="mx-auto text-cyan-400" size={16} /> : <X className="mx-auto text-red-500/50" size={16} />)}
                      </td>
                      <td className="py-5 text-sm text-center">
                        {typeof row.pro === 'string' ? <span className="text-cyan-400">{row.pro}</span> : (row.pro ? <Check className="mx-auto text-cyan-400" size={16} /> : <X className="mx-auto text-red-500/50" size={16} />)}
                      </td>
                      <td className="py-5 text-sm text-center">
                        {typeof row.ent === 'string' ? <span className="text-white/50">{row.ent}</span> : (row.ent ? <Check className="mx-auto text-cyan-400" size={16} /> : <X className="mx-auto text-red-500/50" size={16} />)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <div className="energy-divider" />

        {/* FAQ */}
        <section>
          <div className="text-center mb-16 space-y-4">
            <h2 className="orbitron text-4xl lg:text-5xl font-black text-white uppercase tracking-tighter">
              Frequently <span className="text-cyan-400">Asked.</span>
            </h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {FAQS.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl border border-white/5 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left"
                >
                  <span className="text-sm font-bold text-white/80">{faq.question}</span>
                  <ChevronDown size={18} className={`text-cyan-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="px-8 pb-6"
                  >
                    <p className="text-sm text-white/40 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center glass-deep p-16 lg:p-24 rounded-[60px] relative overflow-hidden holo-shimmer">
          <div className="relative z-10 space-y-8">
            <h2 className="orbitron text-4xl font-black text-white uppercase tracking-tighter">
              Not sure which plan? <span className="text-cyan-400">Let's talk.</span>
            </h2>
            <p className="text-white/40 max-w-xl mx-auto">Book a free 30-minute consultation and we'll recommend the perfect plan for your project.</p>
            <Link to="/contact" className="inline-block px-16 py-6 bg-cyan-400 text-black font-black orbitron rounded-full text-sm tracking-[0.3em] hover:bg-white transition-all shadow-[0_0_50px_rgba(0,242,255,0.3)] active:scale-95 border-glow">
              BOOK FREE CALL
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Pricing;
