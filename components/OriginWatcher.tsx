'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { notifyOrigin } from '@/lib/useUrlOrigin';

/**
 * Relê ?origem= quando o Next troca a URL (ex.: clicar na aba Cursos com um
 * filtro ligado). Separado e dentro de Suspense porque useSearchParams tiraria
 * a lista de cursos da pré-renderização.
 */
export function OriginWatcher() {
  const params = useSearchParams();
  useEffect(() => notifyOrigin(), [params]);
  return null;
}
