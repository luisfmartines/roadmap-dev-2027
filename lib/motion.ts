/**
 * Tempo para um acordeão terminar de abrir ou fechar: --dur-expand (260ms)
 * com folga para o último quadro. Usado para as curvas acompanharem e para
 * rolar até um tópico só depois que ele termina de abrir.
 */
export const EXPAND_SETTLE_MS = 300;

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}
