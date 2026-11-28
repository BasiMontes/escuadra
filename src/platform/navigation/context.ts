import { createContext } from 'react';

/** `key` identifica la entrada del historial; vale `default` en la primera que abre la app. */
export const NavigationContext = createContext({ key: 'default', revisit: (_to: string) => {}, keepFirst: () => {} });
