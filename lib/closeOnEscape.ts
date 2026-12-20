import type { KeyboardEvent } from 'react';

/**
 * onKeyDown do bloco que envolve um botão de abrir/fechar (filho direto) e o
 * conteúdo dele. Com o foco em qualquer ponto do bloco, Esc fecha, devolve o
 * foco ao botão (o conteúdo fechado fica inert) e marca o evento como
 * tratado, para o Esc global do roadmap não fechar também o tópico aberto.
 */
export function closeOnEscape(open: boolean, close: () => void) {
  return (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Escape' || !open || event.defaultPrevented) return;
    event.preventDefault();
    close();
    event.currentTarget
      .querySelector<HTMLButtonElement>(':scope > button[aria-expanded]')
      ?.focus();
  };
}
