'use client';

import Link from 'next/link';
import { useId, useState, type CSSProperties, type Ref } from 'react';
import type { Count } from '@/lib/progress';
import type { Part } from '@/lib/schema';
import { closeOnEscape } from '@/lib/closeOnEscape';
import { Collapse } from './Collapse';
import { CheckIcon, ChevronIcon } from './icons';
import styles from './PartNode.module.css';

type Props = Pick<Part, 'number' | 'label' | 'title' | 'tone' | 'summary'> & {
  /** Tópicos + projeto feitos. */
  count: Count;
  /**
   * false enquanto o progresso salvo ainda não foi lido: a parte que já
   * chega concluída do storage não pulsa, só a que o usuário concluir agora.
   */
  ready: boolean;
  /** Lido no botão quando a parte está concluída. */
  completeLabel: string;
  /** id do botão: a seção usa como rótulo (aria-labelledby). */
  id?: string;
  ref?: Ref<HTMLButtonElement>;
  /** Cursos da Alura da parte, mostrados no resumo que expande. */
  alura?: {
    /** Ex.: "6 cursos da Alura · 56h". */
    summary: string;
    href: string;
    linkLabel: string;
    /** Completa o link para leitores de tela, ex.: "da etapa 03". */
    linkDetail: string;
  };
};

export function PartNode({
  number,
  label,
  title,
  tone,
  summary,
  count,
  ready,
  completeLabel,
  id,
  ref,
  alura,
}: Props) {
  const [open, setOpen] = useState(false);
  const summaryId = useId();
  const complete = count.done === count.total;

  // Concluída agora (false → true depois de lido o storage): pulsa uma vez.
  // Ajuste de estado durante o render, a partir do valor anterior.
  const status = ready ? complete : null;
  const [previous, setPrevious] = useState(status);
  const [celebrate, setCelebrate] = useState(false);
  if (status !== previous) {
    setPrevious(status);
    setCelebrate(previous === false && status === true);
  }

  return (
    <div
      className={styles.wrap}
      data-tone={tone}
      onKeyDown={closeOnEscape(open, () => setOpen(false))}
    >
      <button
        ref={ref}
        id={id}
        type="button"
        className={styles.node}
        data-testid="part-node"
        data-complete={complete || undefined}
        data-celebrate={celebrate || undefined}
        aria-expanded={open}
        aria-controls={summaryId}
        onClick={() => setOpen((value) => !value)}
        style={{ '--progress': count.done / count.total } as CSSProperties}
      >
        <span className={styles.srOnly}>{label} </span>
        <span className={styles.chip}>{number}</span>
        <span className={styles.title}>{title}</span>
        {complete ? (
          <>
            <CheckIcon className={styles.done} size={14} />
            <span className={styles.srOnly}>, {completeLabel}</span>
          </>
        ) : (
          <ChevronIcon className={styles.chevron} size={14} />
        )}
        <span className={styles.bar} aria-hidden="true" />
      </button>
      <Collapse open={open} id={summaryId} gap={8} className={styles.collapse}>
        <div className={styles.summary}>
          <p>{summary}</p>
          {alura ? (
            <p className={styles.alura} data-testid="part-alura">
              <span>{alura.summary}</span>
              <Link className={styles.aluraLink} href={alura.href}>
                {alura.linkLabel}
                <span className={styles.srOnly}> {alura.linkDetail}</span>
              </Link>
            </p>
          ) : null}
        </div>
      </Collapse>
    </div>
  );
}
