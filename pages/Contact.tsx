
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, Globe, Shield, MessageCircle, Zap, Users, AlertCircle } from 'lucide-react';
import AIAssistant from '../components/AIAssistant';

interface FormFieldProps {
  label: string;
  type?: string;
  placeholder: string;
  isTextArea?: boolean;
  value: string;
  onChange: (val: string) => void;
  error?: string;
  required?: boolean;
}

const FormField = ({ label, type = "text", placeholder, isTextArea = false, value, onChange, error, required }: FormFieldProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [touched, setTouched] = useState(false);

  const isActive = isFocused || value.length > 0;
  const InputComponent = isTextArea ? 'textarea' : 'input';
  const showError = touched && error;

  return (
    <div className="relative space-y-2 group">
      <motion.label
        initial={false}
        animate={{
          y: isActive ? -28 : 0,
          scale: isActive ? 0.85 : 1,
          color: showError ? "#ef4444" : isFocused ? "#22d3ee" : isActive ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.2)",
          x: isActive ? -4 : 0
        }}
        className="absolute left-6 top-4 text-[10px] orbitron font-bold tracking-widest uppercase pointer-events-none origin-left z-20"
      >
        {label} {required && <span className="text-red-400">*</span>}
      </motion.label>

      <div className="relative">
        <AnimatePresence>
          {isFocused && !showError && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                boxShadow: ["0 0 10px rgba(0, 242, 255, 0.05)", "0 0 30px rgba(0, 242, 255, 0.25)", "0 0 10px rgba(0, 242, 255, 0.05)"]
              }}
              exit={{ opacity: 0 }}
              transition={{
                boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                opacity: { duration: 0.3 }
              }}
              className="absolute inset-0 rounded-2xl bg-cyan-400/[0.04] pointer-events-none border border-cyan-400/30 z-0"
            />
          )}
          {showError && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 rounded-2xl bg-red-500/[0.04] pointer-events-none border border-red-400/30 z-0"
            />
          )}
        </AnimatePresence>

        <InputComponent
          type={type}
          value={value}
          onChange={(e: any) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => { setIsFocused(false); setTouched(true); }}
          className={`w-full bg-white/[0.02] border rounded-2xl px-6 ${isTextArea ? 'py-6 h-32 resize-none' : 'py-4'} text-sm text-white placeholder-transparent focus:outline-none transition-all duration-500 relative z-10 ${showError ? 'border-red-400/50 bg-red-500/[0.02]' : isFocused ? 'border-transparent bg-transparent' : 'border-white/10'}`}
          placeholder={placeholder}
        />

        <AnimatePresence>
          {isFocused && value === "" && (
            <motion.span
              initial={{ opacity: 0, x: 5 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="absolute left-6 top-4 text-sm text-white/10 pointer-events-none z-10"
            >
              {placeholder}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Error message */}
      <AnimatePresence>
        {showError && (
          <motion.div
            initial={{ opacity: 0, y: -5, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -5, height: 0 }}
            className="flex items-center gap-2 text-red-400 text-xs mt-2"
          >
            <AlertCircle size={12} />
            <span>{error}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Web Design & Strategy");
  const [message, setMessage] = useState("");
  const [budget, setBudget] = useState("₹25K - ₹50K");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validation
  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const getNameError = () => {
    if (!name.trim()) return "Name is required";
    if (name.trim().length < 2) return "Name must be at least 2 characters";
    return "";
  };

  const getEmailError = () => {
    if (!email.trim()) return "Email is required";
    if (!validateEmail(email)) return "Please enter a valid email";
    return "";
  };

  const getMessageError = () => {
    if (!message.trim()) return "Message is required";
    if (message.trim().length < 10) return "Please provide more details (min 10 chars)";
    return "";
  };

  const isFormValid = () => {
    return !getNameError() && !getEmailError() && !getMessageError();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isFormValid()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate brief processing delay
    setTimeout(() => {
      setSubmitted(true);
      setIsSubmitting(false);

      const subject = `Project Brief: ${service} from ${name}`;
      const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0AService: ${service}%0D%0ABudget: ${budget}%0D%0A%0D%0AMessage:%0D%0A${message}`;
      window.location.href = `mailto:cvatechol@gmail.com?subject=${subject}&body=${body}`;

      setTimeout(() => setSubmitted(false), 5000);
    }, 500);
  };

  const responseStats = [
    { icon: Clock, val: '< 24h', label: 'Response Time' },
    { icon: Globe, val: '6+', label: 'Time Zones' },
    { icon: Shield, val: 'AES-256', label: 'Encrypted' },
    { icon: Users, val: '140+', label: 'Happy Clients' },
  ];

  return (
    <div className="min-h-screen bg-[#020408] relative overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="circuit-pattern absolute inset-0 opacity-15" />
        <div className="absolute top-[10%] left-[-5%] w-[40vw] h-[40vw] morph-blob bg-cyan-500/[0.04]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[35vw] h-[35vw] morph-blob bg-purple-500/[0.03]" style={{ animationDelay: '-3s' }} />
      </div>

      <div className="max-w-[1600px] mx-auto px-6 py-32 space-y-32 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto pt-16 space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-cyan-400 text-[10px] orbitron font-black tracking-[0.5em] uppercase flex items-center justify-center gap-3"
          >
            <MessageCircle size={14} className="flicker" /> Secure Channel
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="orbitron text-5xl md:text-7xl font-black uppercase tracking-tight text-white"
          >
            Launch Your <span className="text-cyan-400 glitch-text" data-text="Vision.">Vision.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-blue-100/50 text-lg"
          >
            We're excited to hear about your next digital adventure. Every great project starts with a conversation.
          </motion.p>
        </div>

        {/* RESPONSE STATS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {responseStats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-6 rounded-2xl border border-white/5 text-center group hover:border-cyan-400/20 transition-all"
            >
              <div className="w-10 h-10 mx-auto mb-3 rounded-xl bg-white/5 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black transition-all glow-ring">
                <s.icon size={18} />
              </div>
              <div className="orbitron text-xl font-black text-white">{s.val}</div>
              <div className="text-[8px] orbitron font-bold text-white/30 uppercase tracking-widest mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="energy-divider" />

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="orbitron text-3xl font-bold text-white chromatic-hover">Direct Channels</h2>
              <div className="space-y-6">
                {[
                  { icon: Mail, label: 'Email', val: 'cvatechol@gmail.com', desc: 'Response within 24h' },
                  { icon: Phone, label: 'Phone', val: '+91 9549558023', desc: 'Mon - Sat, 10am - 6pm' },
                  { icon: MapPin, label: 'Studio', val: 'Kota, Rajasthan, India', desc: 'Global Operations' }
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover="hover"
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-deep p-8 rounded-3xl flex gap-6 group hover:border-cyan-500/30 transition-all cursor-default holo-shimmer"
                  >
                    <div className="w-16 h-16 bg-blue-600/10 border border-blue-600/20 rounded-2xl flex items-center justify-center flex-shrink-0 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black transition-all">
                      <motion.div
                        variants={{
                          hover: { 
                            rotate: [0, -10, 10, 0],
                            scale: 1.15,
                          }
                        }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                      >
                        <item.icon size={28} />
                      </motion.div>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold tracking-[0.3em] text-blue-100/40 uppercase mb-1">{item.label}</div>
                      <div className="text-lg font-bold text-white mb-1">{item.val}</div>
                      <div className="text-xs text-blue-100/30 font-medium">{item.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass p-12 rounded-[40px] border-white/5"
            >
              <h3 className="orbitron text-xl font-bold mb-6 text-white">Connect Socially</h3>
              <div className="grid grid-cols-2 gap-4">
                {['LinkedIn', 'Twitter', 'Instagram', 'Github'].map(platform => (
                  <a key={platform} href="#" className="py-4 text-center glass border-white/10 rounded-2xl text-xs orbitron font-bold uppercase tracking-widest hover:bg-cyan-500 hover:text-black transition-all neon-underline">
                    {platform}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Office Hours */}
            <div className="glass p-8 rounded-3xl border border-white/5">
              <h3 className="orbitron text-sm font-bold text-white uppercase tracking-widest mb-6">Office Hours</h3>
              <div className="space-y-3">
                {[
                  { day: 'Mon - Fri', hours: '10:00 AM - 7:00 PM IST', active: true },
                  { day: 'Saturday', hours: '10:00 AM - 4:00 PM IST', active: true },
                  { day: 'Sunday', hours: 'Closed', active: false },
                ].map((h, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="text-white/60">{h.day}</span>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${h.active ? 'bg-green-500' : 'bg-red-500/50'}`} />
                      <span className={h.active ? 'text-white/80' : 'text-white/30'}>{h.hours}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FORM */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-deep p-12 rounded-[48px] border border-white/10 shadow-2xl relative overflow-hidden holo-shimmer"
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <h2 className="orbitron text-3xl font-bold mb-14 text-white">Send a Brief</h2>
                  <form className="space-y-10" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                      <FormField label="Full Name" placeholder="e.g. John Doe" value={name} onChange={setName} error={getNameError()} required />
                      <FormField label="Email Address" type="email" placeholder="e.g. john@example.com" value={email} onChange={setEmail} error={getEmailError()} required />
                    </div>
                    
                    <div className="relative space-y-2 group">
                      <label className="text-[10px] orbitron font-bold tracking-widest text-blue-100/40 uppercase">Desired Service</label>
                      <div className="relative">
                        <select 
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cyan-500/50 transition-all text-sm text-white/70 appearance-none cursor-pointer"
                        >
                          <option className="bg-[#050810]">Web Design & Strategy</option>
                          <option className="bg-[#050810]">Core Engineering</option>
                          <option className="bg-[#050810]">Mobile Ecosystems</option>
                          <option className="bg-[#050810]">Neural/AI Consulting</option>
                          <option className="bg-[#050810]">E-Commerce Solutions</option>
                          <option className="bg-[#050810]">Cloud & DevOps</option>
                        </select>
                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-white/20 group-hover:text-cyan-400 transition-colors">
                          ▼
                        </div>
                      </div>
                    </div>

                    <div className="relative space-y-2 group">
                      <label className="text-[10px] orbitron font-bold tracking-widest text-blue-100/40 uppercase">Budget Range</label>
                      <div className="relative">
                        <select 
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cyan-500/50 transition-all text-sm text-white/70 appearance-none cursor-pointer"
                        >
                          <option className="bg-[#050810]">₹10K - ₹25K</option>
                          <option className="bg-[#050810]">₹25K - ₹50K</option>
                          <option className="bg-[#050810]">₹50K - ₹1L</option>
                          <option className="bg-[#050810]">₹1L - ₹5L</option>
                          <option className="bg-[#050810]">₹5L+</option>
                        </select>
                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-white/20 group-hover:text-cyan-400 transition-colors">
                          ▼
                        </div>
                      </div>
                    </div>

                    <FormField label="Message Brief" placeholder="Tell us about your project objectives..." isTextArea={true} value={message} onChange={setMessage} error={getMessageError()} required />

                    <motion.button
                      whileHover={{ scale: isFormValid() ? 1.02 : 1 }}
                      whileTap={{ scale: isFormValid() ? 0.98 : 1 }}
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full py-6 orbitron font-black uppercase tracking-[0.3em] rounded-2xl transition-all shadow-xl flex items-center justify-center gap-4 group border-glow ${isFormValid() ? 'bg-cyan-500 hover:bg-cyan-400 text-black' : 'bg-white/10 text-white/30 cursor-not-allowed'}`}
                    >
                      {isSubmitting ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full"
                          />
                          Processing...
                        </>
                      ) : (
                        <>
                          Transmit Message
                          <Send size={18} className={`transition-transform ${isFormValid() ? 'group-hover:translate-x-1 group-hover:-translate-y-1' : ''}`} />
                        </>
                      )}
                    </motion.button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-20 text-center space-y-8"
                >
                  <div className="w-24 h-24 bg-cyan-500/10 rounded-full flex items-center justify-center mx-auto border border-cyan-500/20 glow-ring">
                    <CheckCircle2 size={48} className="text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="orbitron text-3xl font-black text-white mb-4">OPENING MAIL CLIENT...</h3>
                    <p className="text-white/40 max-w-sm mx-auto">If your email client does not open automatically, please email us directly at cvatechol@gmail.com.</p>
                  </div>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-[10px] orbitron font-bold text-cyan-400 uppercase tracking-[0.4em] hover:text-white transition-colors"
                  >
                    Return to Terminal
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        <div className="energy-divider" />

        {/* AI ASSISTANT */}
        <section className="py-20 relative">
          <div className="text-center mb-16 pt-10 space-y-4">
            <div className="text-cyan-400 text-[10px] orbitron font-black tracking-[0.5em] uppercase flex items-center justify-center gap-3">
              <Zap size={14} className="flicker" /> The Smart Brief
            </div>
            <h2 className="orbitron text-4xl font-bold text-white">
              Interactive Project <span className="text-cyan-400 glitch-text" data-text="Scoping.">Scoping.</span>
            </h2>
            <p className="text-white/30 max-w-xl mx-auto">Not sure what you need? Let our AI assistant help you scope your project in real-time.</p>
          </div>
          <AIAssistant />
        </section>
      </div>
    </div>
  );
};

export default Contact;
