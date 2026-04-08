"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

export type ConsentStatus = "accepted" | "rejected" | null;

interface CookieConsentContextType {
  consent: ConsentStatus;
  accept: () => void;
  reject: () => void;
  showBanner: boolean;
}

const STORAGE_KEY = "cookie_consent";
const CONSENT_VALIDITY_DAYS = 180;

const CookieConsentContext = createContext<CookieConsentContextType | null>(null);

function loadConsentFromStorage(): ConsentStatus {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as { status: ConsentStatus; timestamp: number };

    const expiresAt = parsed.timestamp + CONSENT_VALIDITY_DAYS * 24 * 60 * 60 * 1000;
    if (Date.now() > expiresAt) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return parsed.status;
  } catch {
    return null;
  }
}

function saveConsentToStorage(status: ConsentStatus) {
  if (!status) return;
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ status, timestamp: Date.now() })
  );
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<ConsentStatus>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = loadConsentFromStorage();
    setConsent(saved);
    setHydrated(true);
  }, []);

  const accept = () => {
    setConsent("accepted");
    saveConsentToStorage("accepted");
    // @ts-ignore
    window.dataLayer?.push({ event: "cookie_consent_accepted" });
  };

  const reject = () => {
    setConsent("rejected");
    saveConsentToStorage("rejected");
  };

  const showBanner = hydrated && consent === null;

  return (
    <CookieConsentContext.Provider value={{ consent, accept, reject, showBanner }}>
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent(): CookieConsentContextType {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) throw new Error("useCookieConsent muss innerhalb von CookieConsentProvider verwendet werden");
  return ctx;
}
