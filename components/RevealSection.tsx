'use client';

import type { ComponentProps } from 'react';
import { useRevealOnce } from '@/lib/useRevealOnce';
import styles from './RevealSection.module.css';

/**
 * <section> que sobe com rise-in na primeira vez que entra na tela, como as
 * seções do roadmap.
 */
export function RevealSection({
  className,
  ...props
}: ComponentProps<'section'>) {
  const { ref, revealed } = useRevealOnce<HTMLElement>();
  return (
    <section
      {...props}
      ref={ref}
      className={className ? `${styles.section} ${className}` : styles.section}
      data-revealed={revealed || undefined}
    />
  );
}
