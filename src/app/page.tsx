"use client"

import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import { motion, Variants } from 'framer-motion';

export default function Home() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  const stepVariants: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { type: "spring", stiffness: 80, damping: 15 }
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
            <span className="hidden sm:inline">Kosten senken mit Herz</span>
          </motion.div>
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

      <main className="relative z-10 pt-24 flex-grow">
        {/* Hero Section */}
        <section className="relative px-6 pt-12 pb-20 max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            <motion.div variants={itemVariants} className="flex items-center space-x-2 mb-6">
              <span className="px-4 py-1 bg-primary text-on-primary text-[0.65rem] font-black rounded-full uppercase tracking-[0.2em] shadow-md shadow-primary/20">
                Live Efficiency
              </span>
              <div className="h-[2px] w-12 bg-primary/40 rounded-full"></div>
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85] text-on-surface mb-8">
              Kosten senken <br />
              <motion.span 
                animate={{ color: ["#b5000b", "#ff2d3a", "#b5000b"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="italic"
              >
                mit Herz.
              </motion.span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-xl md:text-2xl font-medium text-on-surface-variant max-w-xl leading-relaxed tracking-tight mb-10 border-l-4 border-primary/20 pl-6">
              Präzise Energieoptimierung durch Partnerschaft. Wir senken Ihre Stromkosten durch intelligente Vernetzung – effizient, menschlich, wirkungsvoll.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-wrap gap-8 items-center bg-white/30 backdrop-blur-md p-6 rounded-2xl border border-white/50 shadow-xl inline-flex">
              <div className="flex flex-col">
                <span className="text-[0.7rem] font-black uppercase tracking-widest text-primary mb-1 opacity-70">Ø Ersparnis</span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-5xl font-black tracking-tighter text-on-surface">€480+</span>
                </div>
              </div>
              <div className="w-[1px] h-12 bg-primary/20 hidden md:block"></div>
              <div className="flex flex-col">
                <span className="text-[0.7rem] font-black uppercase tracking-widest text-primary mb-1 opacity-70">Status</span>
                <div className="flex items-center space-x-3">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                  </span>
                  <span className="text-lg font-black tracking-tight">Aktiv optimiert</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 50, damping: 20, delay: 0.4 }}
            className="lg:col-span-5 relative"
          >
            <div className="absolute inset-0 bg-primary/10 rounded-[3rem] -rotate-6 scale-105 blur-2xl"></div>
            <div className="relative bg-surface-container-lowest p-3 rounded-[3rem] shadow-2xl border border-white/20">
              <img
                alt="Precision Pulse Visual"
                className="w-full h-[550px] object-cover rounded-[2.5rem] grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                src="/kostensenken-img.jpeg"
              />
              <motion.div 
                whileHover={{ y: -5, scale: 1.05 }}
                className="absolute bottom-10 -left-10 bg-primary-gradient text-on-primary p-8 rounded-3xl shadow-2xl max-w-[220px] backdrop-blur-lg border border-white/20"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-sm animate-pulse-subtle">speed</span>
                  <p className="text-[0.65rem] font-black uppercase tracking-widest opacity-80">Aktueller Puls</p>
                </div>
                <p className="text-3xl font-black leading-none tracking-tighter">-32% Kosten</p>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Form Section */}
        <section className="relative bg-surface-container-low/50 backdrop-blur-lg py-32 px-6 overflow-hidden border-y border-primary/5">
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid lg:grid-cols-2 gap-20 items-stretch">
              <div className="space-y-12 py-12">
                <div className="sticky top-32">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    <h2 className="text-5xl font-black tracking-tighter text-on-surface mb-6">Anfrageformular</h2>
                    <p className="text-on-surface-variant font-medium text-lg leading-relaxed mb-12 max-w-md">
                      Unser Modell benötigt nur wenige Details, um Ihr Einsparpotenzial zu berechnen. <span className="text-primary font-black">In weniger als 60 Sekunden</span> zum neuen Tarif.
                    </p>
                  </motion.div>
                  
                  <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="space-y-6"
                  >
                    {[
                      { icon: "bolt", step: "01", title: "Verbrauchsdaten erfassen" },
                      { icon: "analytics", step: "02", title: "Algorithmus-Matching" },
                      { icon: "favorite", step: "03", title: "Einsparung mit Herz" }
                    ].map((item, idx) => (
                      <motion.div 
                        key={idx}
                        variants={stepVariants}
                        className="flex items-center space-x-6 p-6 bg-surface-container-lowest rounded-2xl shadow-sm hover:shadow-xl hover:translate-x-2 transition-all cursor-default group border border-transparent hover:border-primary/10"
                      >
                        <div className="w-14 h-14 bg-primary-gradient text-on-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                          <span className="material-symbols-outlined text-3xl font-bold">{item.icon}</span>
                        </div>
                        <div>
                          <p className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-primary mb-1">Schritt {item.step}</p>
                          <p className="text-lg font-black tracking-tight">{item.title}</p>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 40, damping: 20 }}
                className="bg-surface-container-lowest p-8 md:p-14 rounded-[3rem] shadow-2xl relative overflow-hidden border border-primary/5 flex flex-col justify-center"
              >
                <div className="absolute -top-32 -right-32 w-80 h-80 bg-glow-red opacity-30 rounded-full blur-[100px]"></div>
                <ContactForm />
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative w-full py-16 bg-neutral-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 opacity-50 mix-blend-overlay"></div>
        <div className="flex flex-col md:flex-row justify-between items-center w-full px-8 max-w-7xl mx-auto relative z-10 space-y-8 md:space-y-0 text-center md:text-left">
          <div className="space-y-4">
            <div className="text-3xl font-black tracking-tighter text-primary">
              VitalityCost
            </div>
            <p className="font-sans text-sm font-medium tracking-tight text-neutral-400 max-w-xs">
              © 2024 Editorial Vitality. Precision Pulse Engineering. Partnering for a sustainable future.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            <Link className="text-sm font-black uppercase tracking-widest text-neutral-400 hover:text-primary transition-colors" href="#">Privacy</Link>
            <Link className="text-sm font-black uppercase tracking-widest text-neutral-400 hover:text-primary transition-colors" href="#">Terms</Link>
            <Link className="text-sm font-black uppercase tracking-widest text-neutral-400 hover:text-primary transition-colors" href="#">Imprint</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
