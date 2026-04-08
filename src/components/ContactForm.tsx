"use client"

import { useActionState } from "react";
import { submitInquiry } from "@/app/actions";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitInquiry, null);

  const inputClasses = "w-full bg-surface-container-high border border-outline-variant/5 rounded-2xl p-4 focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-surface-container-lowest transition-all outline-none font-medium placeholder:text-on-surface-variant/30 shadow-inner";

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {state?.success ? (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="text-center py-12 px-6"
          >
            <div className="w-24 h-24 bg-primary-gradient text-on-primary rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-primary/30">
              <span className="material-symbols-outlined text-5xl font-black">check_circle</span>
            </div>
            <h3 className="text-3xl font-black tracking-tighter text-on-surface mb-4">Herzlichen Dank!</h3>
            <p className="text-on-surface-variant font-medium text-lg leading-relaxed">
              Ihre Anfrage wurde präzise erfasst. Unser Algorithmus berechnet aktuell Ihr Potenzial und wir melden uns in Kürze bei Ihnen.
            </p>
          </motion.div>
        ) : (
          <motion.form 
            key="form"
            action={formAction} 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {state?.error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-primary/5 text-primary p-4 rounded-xl text-sm font-black border border-primary/10 flex items-center gap-3"
              >
                <span className="material-symbols-outlined">error</span>
                <span>{state.error}</span>
              </motion.div>
            )}
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="firstName" className="text-[0.7rem] font-black uppercase tracking-[0.2em] text-primary ml-1">Vorname</label>
                <input 
                  id="firstName" name="firstName" required
                  className={inputClasses} 
                  placeholder="Max" 
                  type="text"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="lastName" className="text-[0.7rem] font-black uppercase tracking-[0.2em] text-primary ml-1">Nachname</label>
                <input 
                  id="lastName" name="lastName" required
                  className={inputClasses} 
                  placeholder="Mustermann" 
                  type="text"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="email" className="text-[0.7rem] font-black uppercase tracking-[0.2em] text-primary ml-1">E-Mail Adresse</label>
              <input 
                id="email" name="email" required
                className={inputClasses} 
                placeholder="max@beispiel.de" 
                type="email"
              />
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="zip" className="text-[0.7rem] font-black uppercase tracking-[0.2em] text-primary ml-1">Postleitzahl</label>
                <input 
                  id="zip" name="zip" required pattern="[0-9]{5}" title="Geben Sie eine 5-stellige deutsche Postleitzahl ein"
                  className={inputClasses} 
                  placeholder="10115" 
                  type="text"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="consumption" className="text-[0.7rem] font-black uppercase tracking-[0.2em] text-primary ml-1">Jahresverbrauch (kWh)</label>
                <input 
                  id="consumption" name="consumption" required min="0"
                  className={inputClasses} 
                  placeholder="3500" 
                  type="number"
                />
              </div>
            </div>
            
            <div className="pt-4">
              <motion.button 
                disabled={isPending}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-primary-gradient text-on-primary py-5 rounded-2xl font-black text-xl tracking-tight shadow-2xl shadow-primary/20 flex items-center justify-center space-x-4 group disabled:opacity-50 transition-all" 
                type="submit"
              >
                <span>{isPending ? "Wird verarbeitet..." : "Einsparung berechnen"}</span>
                <span className="material-symbols-outlined text-2xl group-hover:translate-x-1 transition-transform">
                  {isPending ? "sync" : "rocket_launch"}
                </span>
              </motion.button>
              <p className="text-[0.65rem] text-center text-on-surface-variant font-bold mt-6 px-10 opacity-40 uppercase tracking-[0.1em] leading-relaxed">
                Mit Klick auf den Button akzeptieren Sie unsere Datenschutzbestimmungen.
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
