import { useState } from 'react';
import type { ReactNode } from 'react';
import { OnboardingCtx } from './onboardingState';
import type { OnboardingDraft } from './onboardingState';

/** Guarda las elecciones del onboarding mientras se recorren sus pantallas. */
export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<OnboardingDraft>({ competitions: [], difficulty: 'medio', hintsPerDay: 2 });
  return (
    <OnboardingCtx.Provider value={{ draft, update: p => setDraft(d => ({ ...d, ...p })) }}>
      {children}
    </OnboardingCtx.Provider>
  );
}
