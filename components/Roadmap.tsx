'use client';

import { useEffect, useEffectEvent, useMemo, useState } from 'react';
import {
  closeTopic,
  currentTopic,
  openTopic,
  openTopicOfPart,
  type OpenTopics,
} from '@/lib/openTopics';
import type { PartAluraSummary } from '@/lib/alura';
import type { Labels, Part } from '@/lib/schema';
import { topicDomId, useUrlTopic } from '@/lib/useUrlTopic';
import { PartSection } from './PartSection';

type Props = {
  parts: Part[];
  labels: Labels;
  /** Número da parte → cursos e horas da Alura, para o resumo do nó. */
  aluraByPart?: Record<string, PartAluraSummary>;
};

/**
 * Estado dos tópicos abertos de todas as partes: um por parte, o mais recente
 * espelhado em ?topic= e fechado pelo Esc.
 */
export function Roadmap({ parts, labels, aluraByPart = {} }: Props) {
  const [open, setOpen] = useState<OpenTopics>([]);
  const topicIds = useMemo(
    () => new Set(parts.flatMap((part) => part.topics.map((t) => t.id))),
    [parts],
  );

  const setUrlTopic = useUrlTopic((topicId) => {
    if (!topicIds.has(topicId)) return false;
    setOpen((current) => openTopic(current, topicId));
    return true;
  });

  function update(next: OpenTopics) {
    setOpen(next);
    if (currentTopic(next) !== currentTopic(open)) {
      setUrlTopic(currentTopic(next));
    }
  }

  function toggle(topicId: string) {
    update(
      open.includes(topicId)
        ? closeTopic(open, topicId)
        : openTopic(open, topicId),
    );
  }

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    const topicId = currentTopic(open);
    if (event.key !== 'Escape' || event.defaultPrevented || !topicId) return;
    update(closeTopic(open, topicId));

    // O conteúdo fechado fica inert: se o foco estava nele, volta ao botão.
    const card = document.getElementById(topicDomId(topicId));
    if (card?.contains(document.activeElement)) {
      card.querySelector<HTMLButtonElement>('h3 button')?.focus();
    }
  });

  useEffect(() => {
    const listener = (event: KeyboardEvent) => onKeyDown(event);
    document.addEventListener('keydown', listener);
    return () => document.removeEventListener('keydown', listener);
  }, []);

  return parts.map((part) => (
    <PartSection
      key={part.slug}
      part={part}
      labels={labels}
      openTopicId={openTopicOfPart(open, part.number)}
      onToggleTopic={toggle}
      alura={aluraByPart[part.number]}
    />
  ));
}
