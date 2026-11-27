'use client';

import type { ReactNode } from 'react';
import { CrearProvider } from '@features/crear';

export default function Layout({ children }: { children: ReactNode }) {
  return <CrearProvider>{children}</CrearProvider>;
}
