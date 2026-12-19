'use client';

import { createContext, useCallback, useEffect, useRef, useState } from 'react';
import {
  computeConnectorPaths,
  type ConnectorPath,
  type TopicBox,
} from './connectors';
import { prefersReducedMotion } from './motion';

type Side = TopicBox['side'];
type TopicEntry = { side: Side; card?: HTMLElement; header?: HTMLElement };
type RefCallback<T> = (element: T | null) => void;

/**
 * `animateFor` da parte em volta. Componentes que mudam de tamanho (ex.:
 * Collapse) chamam para as curvas acompanharem a transição.
 */
export const ConnectorsContext = createContext<((ms: number) => void) | null>(
  null,
);

function samePaths(a: ConnectorPath[], b: ConnectorPath[]): boolean {
  return (
    a.length === b.length &&
    a.every((path, i) => path.key === b[i]!.key && path.d === b[i]!.d)
  );
}

/**
 * Mede o nó, os cabeçalhos dos tópicos e o projeto de uma parte e devolve os
 * caminhos SVG que os ligam, sempre relativos ao container.
 *
 * Recalcula quando o container ou um cartão muda de tamanho, no resize da
 * janela e quando as fontes terminam de carregar. `animateFor(ms)` mantém o
 * recálculo a cada quadro durante uma transição (ex.: cartão expandindo).
 */
export function useConnectors<
  C extends HTMLElement = HTMLElement,
  N extends HTMLElement = HTMLElement,
  P extends HTMLElement = HTMLElement,
>() {
  const containerRef = useRef<C>(null);
  const nodeRef = useRef<N>(null);
  const projectRef = useRef<P>(null);
  const topicsRef = useRef(new Map<string, TopicEntry>());
  const refCallbacks = useRef(new Map<string, RefCallback<HTMLElement>>());
  const observerRef = useRef<ResizeObserver | null>(null);
  const frameRef = useRef<number | null>(null);
  const animationRef = useRef<{ frame?: number; timer?: number } | null>(null);
  const [paths, setPaths] = useState<ConnectorPath[]>([]);

  const measure = useCallback(() => {
    const container = containerRef.current;
    const node = nodeRef.current;
    if (!container || !node) return;

    const topics: TopicBox[] = [];
    for (const [id, entry] of topicsRef.current) {
      if (entry.header) {
        topics.push({
          id,
          side: entry.side,
          rect: entry.header.getBoundingClientRect(),
        });
      }
    }

    const next = computeConnectorPaths(
      container.getBoundingClientRect(),
      node.getBoundingClientRect(),
      topics,
      projectRef.current?.getBoundingClientRect() ?? null,
    );
    setPaths((current) => (samePaths(current, next) ? current : next));
  }, []);

  /** Junta vários pedidos no mesmo quadro em uma única medição. */
  const schedule = useCallback(() => {
    if (frameRef.current !== null) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      measure();
    });
  }, [measure]);

  const stopAnimation = useCallback(() => {
    const animation = animationRef.current;
    if (!animation) return;
    if (animation.frame !== undefined) cancelAnimationFrame(animation.frame);
    if (animation.timer !== undefined) clearTimeout(animation.timer);
    animationRef.current = null;
  }, []);

  /**
   * Recalcula a cada quadro durante `ms` milissegundos. Com
   * prefers-reduced-motion, recalcula uma única vez, ao fim do intervalo.
   */
  const animateFor = useCallback(
    (ms: number) => {
      stopAnimation();

      if (prefersReducedMotion()) {
        const timer = window.setTimeout(() => {
          animationRef.current = null;
          measure();
        }, ms);
        animationRef.current = { timer };
        return;
      }

      const end = performance.now() + ms;
      const animation: { frame?: number } = {};
      const tick = (now: number) => {
        measure();
        if (now < end) {
          animation.frame = requestAnimationFrame(tick);
        } else {
          animationRef.current = null;
        }
      };
      animation.frame = requestAnimationFrame(tick);
      animationRef.current = animation;
    },
    [measure, stopAnimation],
  );

  /**
   * Ref do cartão (observado pelo ResizeObserver) ou do seu cabeçalho
   * (medido). A função é estável por tópico para o React não religar o ref
   * a cada render.
   */
  const topicRef = useCallback(
    (id: string, side: Side, part: 'card' | 'header') => {
      const key = `${part}:${id}`;
      let callback = refCallbacks.current.get(key);
      if (!callback) {
        callback = (element) => {
          const entries = topicsRef.current;
          const entry = entries.get(id) ?? { side };
          entry.side = side;
          const previous = entry[part];

          if (part === 'card' && previous && previous !== element) {
            observerRef.current?.unobserve(previous);
          }
          entry[part] = element ?? undefined;
          if (part === 'card' && element) {
            observerRef.current?.observe(element);
          }

          if (entry.card || entry.header) entries.set(id, entry);
          else entries.delete(id);
          schedule();
        };
        refCallbacks.current.set(key, callback);
      }
      return callback;
    },
    [schedule],
  );

  useEffect(() => {
    let active = true;

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(schedule);
      observerRef.current = observer;
      if (containerRef.current) observer.observe(containerRef.current);
      for (const entry of topicsRef.current.values()) {
        if (entry.card) observer.observe(entry.card);
      }
    }

    window.addEventListener('resize', schedule);
    document.fonts?.ready.then(() => {
      if (active) schedule();
    });
    schedule();

    return () => {
      active = false;
      observerRef.current?.disconnect();
      observerRef.current = null;
      window.removeEventListener('resize', schedule);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
      stopAnimation();
    };
  }, [schedule, stopAnimation]);

  return { paths, containerRef, nodeRef, projectRef, topicRef, animateFor };
}
