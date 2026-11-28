import { useCallback, useContext } from 'react';
import { useParams as useNextParams, useSearchParams as useNextSearchParams, usePathname, useRouter } from 'next/navigation';
import { NavigationContext } from './context';

export function useNavigate() {
  const router = useRouter();
  const { revisit, keepFirst } = useContext(NavigationContext);
  return useCallback(
    (to: string | -1, options?: { replace?: boolean }) => {
      if (to === -1) { return router.back(); }
      revisit(to);
      if (options?.replace) {
        keepFirst();
        router.replace(to);
      }
      else { router.push(to); }
    },
    [router, revisit, keepFirst],
  );
}

export const useParams = () => useNextParams<Record<string, string>>();

export function useLocation() {
  const pathname = usePathname();
  const { key } = useContext(NavigationContext);
  return { pathname, key };
}

export function useSearchParams() {
  const params = useNextSearchParams();
  const pathname = usePathname();
  const { keepFirst } = useContext(NavigationContext);
  // Con la API del historial Next actualiza los parámetros sin pedir la página al servidor
  const setParams = useCallback(
    (next: Record<string, string>, options: { replace: true }) => {
      const query = new URLSearchParams(next).toString();
      if (options.replace) { keepFirst(); }
      history[options.replace ? 'replaceState' : 'pushState'](null, '', query ? `${pathname}?${query}` : pathname);
    },
    [pathname, keepFirst],
  );
  return [params, setParams] as const;
}
