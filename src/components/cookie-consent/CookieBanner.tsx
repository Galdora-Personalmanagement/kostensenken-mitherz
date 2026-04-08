"use client";

import { useCookieConsent } from "@/context/CookieConsentContext";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export function CookieBanner() {
  const { showBanner, accept, reject } = useCookieConsent();

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          key="cookie-banner"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          role="dialog"
          aria-modal="true"
          aria-label="Cookie-Einstellungen"
          className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6"
        >
          <div className="mx-auto max-w-4xl rounded-2xl border border-outline-variant/30 bg-surface-container-lowest/95 p-5 shadow-2xl backdrop-blur-md md:flex md:items-center md:gap-8 md:p-6">
            
            {/* Text-Bereich */}
            <div className="flex-1 text-sm leading-relaxed text-on-surface-variant">
              <p className="font-black text-primary text-base mb-1 tracking-tight">
                🍪 Cookies & Datenschutz
              </p>
              <p className="font-medium">
                Wir verwenden Cookies für eine optimale Webseiten-Erfahrung und zur reibungslosen Bearbeitung Ihrer Anfragen. Ohne Ihre Zustimmung werden keine Analyse-Cookies gesetzt.{" "}
                <Link
                  href="/datenschutz"
                  className="text-primary underline underline-offset-2 hover:text-primary/80 font-bold"
                >
                  Mehr erfahren
                </Link>
              </p>
            </div>

            {/* Button-Bereich */}
            <div className="mt-5 flex gap-3 md:mt-0 md:flex-shrink-0">
              <button
                onClick={reject}
                className="flex-1 rounded-full border border-outline-variant/50 bg-surface-container-lowest px-5 py-2.5 text-sm font-bold text-on-surface-variant transition-colors hover:bg-surface-container-low md:flex-none"
              >
                Ablehnen
              </button>

              <button
                onClick={accept}
                className="flex-1 rounded-full bg-primary-gradient text-on-primary px-5 py-2.5 text-sm font-black transition-all hover:scale-105 shadow-md shadow-primary/20 md:flex-none"
              >
                Akzeptieren
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
