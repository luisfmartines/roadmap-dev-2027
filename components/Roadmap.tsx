'use client';

import {
  Fragment,
  useEffect,
  useEffectEvent,
  useId,
  useMemo,
  useState,
} from 'react';
import {
  closeTopic,
  currentTopic,
  openTopic,
  openTopicOfPart,
  type OpenTopics,
} from '@/lib/openTopics';
import type { PartCourseSummary } from '@/lib/courses';
import { EXPAND_SETTLE_MS, prefersReducedMotion } from '@/lib/motion';
import { fillTemplate } from '@/lib/progress';
import type {
  ContinuousTrack as Track,
  CourseItem,
  Labels,
  Part,
} from '@/lib/schema';
import {
  DESKTOP_QUERY,
  MOBILE_QUERY,
  useMediaQuery,
} from '@/lib/useMediaQuery';
import { topicDomId, useUrlTopic } from '@/lib/useUrlTopic';
import { ContinuousTrack } from './ContinuousTrack';
import { PhaseHeading } from './PhaseHeading';
import { PartSection } from './PartSection';
import { SidePanel } from './SidePanel';
import { TopicDetails } from './TopicDetails';

type Props = {
  parts: Part[];
  labels: Labels;
  /** Número da parte → cursos e horas, para o resumo do nó. */
  coursesByPart?: Record<string, PartCourseSummary>;
  /** id do tópico → cursos de "Onde estudar". */
  studyByTopic?: Record<string, CourseItem[]>;
  /** Trilha contínua: o aviso aparece antes da parte em que ela começa. */
  track?: Track;
};

/**
 * Estado dos tópicos abertos de todas as partes: um por parte, o mais recente
 * espelhado em ?topic= e fechado pelo Esc.
 *
 * O mesmo estado serve às três larguras: abaixo de 768px o tópico atual
 * aparece no SidePanel (bottom sheet) em vez de expandir o cartão; a partir de
 * 1024px, "Ver detalhes" abre o tópico expandido também no drawer.
 */
export function Roadmap({
  parts,
  labels,
  coursesByPart = {},
  studyByTopic = {},
  track,
}: Props) {
  const [open, setOpen] = useState<OpenTopics>([]);
  const [details, setDetails] = useState<string | null>(null);
  const [shownId, setShownId] = useState<string | null>(null);
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const panelId = useId();
  const topics = useMemo(
    () => new Map(parts.flatMap((part) => part.topics.map((t) => [t.id, t]))),
    [parts],
  );

  let panelTopicId: string | null = null;
  if (isMobile) panelTopicId = currentTopic(open);
  else if (isDesktop && details && open.includes(details)) {
    panelTopicId = details;
  }
  // O painel mantém o último tópico enquanto desliza para fora.
  if (panelTopicId && panelTopicId !== shownId) setShownId(panelTopicId);
  const shown = shownId ? topics.get(shownId) : undefined;

  const setUrlTopic = useUrlTopic((topicId) => {
    if (!topics.has(topicId)) return false;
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

  /** Abre o tópico pedido pelo aviso da trilha e rola até ele já aberto. */
  function openFromTrack(topicId: string) {
    update(openTopic(open, topicId));
    const reduced = prefersReducedMotion();
    window.setTimeout(
      () => {
        document.getElementById(topicDomId(topicId))?.scrollIntoView({
          behavior: reduced ? 'instant' : 'smooth',
          block: 'center',
        });
      },
      reduced ? 0 : EXPAND_SETTLE_MS,
    );
  }

  const topicsPart = parts.find((part) => part.number === track?.topicsPart);

  function closePanel() {
    setDetails(null);
    // No celular o painel é o tópico: fecha todos, senão o aberto antes
    // (em outra parte, com a tela larga) apareceria no lugar.
    if (isMobile) update([]);
  }

  function returnFocus() {
    if (!shownId) return null;
    return document
      .getElementById(topicDomId(shownId))
      ?.querySelector<HTMLElement>(isDesktop ? '[data-details]' : 'h3 button');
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

  const panel = {
    id: panelId,
    sheet: isMobile,
    detailsOpen: panelTopicId !== null,
    detailsText: labels.painel.verDetalhes,
    detailsLabel: (titulo: string) =>
      fillTemplate(labels.painel.verDetalhesDe, { titulo }),
    onShowDetails: setDetails,
  };

  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={part.slug}>
          {parts[index - 1]?.phase !== part.phase ? (
            <PhaseHeading phase={part.phase} parts={parts} labels={labels} />
          ) : null}
          {track?.fromPart === part.number ? (
            <ContinuousTrack
              track={track}
              labels={labels}
              topicsPart={topicsPart}
              onOpenTopic={openFromTrack}
            />
          ) : null}
          <PartSection
            part={part}
            labels={labels}
            openTopicId={openTopicOfPart(open, part.number)}
            onToggleTopic={toggle}
            panel={panel}
            courses={coursesByPart[part.number]}
            studyByTopic={studyByTopic}
          />
        </Fragment>
      ))}
      <SidePanel
        id={panelId}
        open={panelTopicId !== null}
        onClose={closePanel}
        sheet={isMobile}
        title={shown?.title ?? ''}
        closeLabel={labels.painel.fechar}
        returnFocus={returnFocus}
      >
        {shown ? (
          <TopicDetails
            topic={shown}
            study={studyByTopic[shown.id]}
            labels={labels}
          />
        ) : null}
      </SidePanel>
    </>
  );
}
