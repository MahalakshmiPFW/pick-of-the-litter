"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { PetId } from "@/lib/data";

export type Sponsorship = { petId: PetId; amount: number; since: string };

type Saved = { sponsorship: Sponsorship | null; seenIntro: boolean; email: string | null };

type Store = Saved & {
  ready: boolean; // false until we've read localStorage
  sponsor: (petId: PetId, amount: number) => void;
  stop: () => void;
  markSeen: () => void;
  signIn: (email: string) => void;
  signOut: () => void;
};

const KEY = "potl:v1";
const EMPTY: Saved = { sponsorship: null, seenIntro: false, email: null };

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [saved, setSaved] = useState<Saved>(EMPTY);
  const [ready, setReady] = useState(false);

  // 1. After the first render, read what's saved (localStorage only exists in the browser)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setSaved({ ...EMPTY, ...JSON.parse(raw) });
    } catch {
      // private mode or broken JSON: start fresh
    }
    setReady(true);
  }, []);

  // 2. Whenever it changes, write it back (but not before we've read it, or we'd wipe it)
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(saved));
    } catch {}
  }, [saved, ready]);

  const value: Store = {
    ...saved,
    ready,
    sponsor: (petId, amount) =>
      setSaved((s) => ({ ...s, sponsorship: { petId, amount, since: new Date().toISOString() } })),
    stop: () => setSaved((s) => ({ ...s, sponsorship: null })),
    markSeen: () => setSaved((s) => (s.seenIntro ? s : { ...s, seenIntro: true })),
    signIn: (email) => setSaved((s) => ({ ...s, email })),
    signOut: () => setSaved((s) => ({ ...s, email: null })),
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStore must be used inside <StoreProvider>");
  return store;
}