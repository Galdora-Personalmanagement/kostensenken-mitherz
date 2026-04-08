"use client"

import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import { motion, Variants } from 'framer-motion';

export default function Anfrage() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-surface">
      {/* Dynamic Background Glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] bg-glow-red blur-[120px] rounded-full"
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[40%] -right-[15%] w-[70%] h-[70%] bg-glow-red blur-[150px] rounded-full"
        />
      </div>

      <nav className="fixed top-0 w-full z-50 bg-white/70 dark:bg-neutral-900/70 backdrop-blur-xl border-b border-primary/10 transition-all duration-300">
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-black tracking-tighter text-primary font-sans flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-3xl font-bold">favorite</span>
            <Link href="/" className="hidden sm:inline">Kosten senken mit Herz</Link>
          </motion.div>
          <div className="hidden md:flex items-center space-x-10">
            <Link className="text-[0.7rem] font-black uppercase tracking-widest text-primary border-b-2 border-primary pb-1" href="/">Process</Link>
            <Link className="text-[0.7rem] font-black uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors" href="/">Pricing</Link>
            <Link className="text-[0.7rem] font-black uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors" href="/">Contact</Link>
          </div>
          <motion.button 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary-gradient text-on-primary px-8 py-2.5 rounded-full font-black text-sm tracking-tight shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all"
          >
            Start Saving
          </motion.button>
        </div>
      </nav>

      <main className="relative z-10 pt-24 min-h-screen flex items-center py-12">
        <section className="px-6 w-full max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="space-y-10"
            >
              <div className="space-y-4">
                <motion.h2 variants={itemVariants} className="text-6xl font-black tracking-tighter text-on-surface leading-none">Anfrageformular</motion.h2>
                <motion.p variants={itemVariants} className="text-on-surface-variant font-medium text-xl leading-relaxed max-w-md border-l-4 border-primary/20 pl-6">
                  Übermitteln Sie uns Ihre Basisdaten. <span className="text-primary font-black">Präzises Engineering</span> trifft auf menschliche Beratung.
                </motion.p>
              </div>
              
              <div className="space-y-6">
                {[
                  { icon: "bolt", title: "Daten erfassen", desc: "Verbrauch & Standort" },
                  { icon: "analytics", title: "Analyse", desc: "Markt-Matching" },
                  { icon: "favorite", title: "Ergebnis", desc: "Ihr neuer Wunschtarif" }
                ].map((item, idx) => (
                  <motion.div 
                    key={idx}
                    variants={itemVariants}
                    className="flex items-center space-x-6 p-5 bg-white/30 backdrop-blur-md rounded-2xl border border-white/50 shadow-sm hover:shadow-lg transition-all"
                  >
                    <div className="w-12 h-12 bg-primary-gradient text-on-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/10">
                      <span className="material-symbols-outlined text-2xl font-bold">{item.icon}</span>
                    </div>
                    <div>
                      <p className="text-lg font-black tracking-tight">{item.title}</p>
                      <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest opacity-60">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 50 }}
              className="bg-surface-container-lowest p-8 md:p-14 rounded-[3rem] shadow-2xl relative overflow-hidden border border-primary/5 shadow-[0_40px_80px_-20px_rgba(181,0,11,0.15)]"
            >
              <div className="absolute -top-32 -right-32 w-80 h-80 bg-glow-red opacity-30 rounded-full blur-[100px]"></div>
              <ContactForm />
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="relative w-full py-12 bg-neutral-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 opacity-30 mix-blend-overlay"></div>
        <div className="flex flex-col md:flex-row justify-between items-center w-full px-8 max-w-7xl mx-auto relative z-10 space-y-6 md:space-y-0">
          <div className="text-2xl font-black tracking-tighter text-primary">
            VitalityCost
          </div>
          <div className="flex items-center space-x-8">
            <Link className="text-[0.65rem] font-bold uppercase tracking-widest text-neutral-500 hover:text-primary transition-colors" href="#">Privacy</Link>
            <Link className="text-[0.65rem] font-bold uppercase tracking-widest text-neutral-500 hover:text-primary transition-colors" href="#">Terms</Link>
            <Link className="text-[0.65rem] font-bold uppercase tracking-widest text-neutral-500 hover:text-primary transition-colors" href="#">Imprint</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

