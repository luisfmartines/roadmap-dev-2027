import type { ReactNode } from 'react';
import { ExternalIcon } from './icons';
import styles from './ExternalLink.module.css';

type Props = {
  href: string;
  /** Avisado a leitores de tela depois do texto do link. */
  newTabLabel: string;
  children: ReactNode;
};

/** Link de texto que abre em nova aba, com o aviso para leitores de tela. */
export function ExternalLink({ href, newTabLabel, children }: Props) {
  return (
    <a
      className={styles.link}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span className={styles.srOnly}> ({newTabLabel})</span>
      <ExternalIcon className={styles.icon} size={12} />
    </a>
  );
}
