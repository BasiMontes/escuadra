'use client';

import type { ReactNode } from 'react';
import { OnboardingProvider } from '@features/onboarding';

export default function Layout({ children }: { children: ReactNode }) {
  return <OnboardingProvider>{children}</OnboardingProvider>;
}
