import type { ReactNode } from 'react';
import styles from './RoadmapCanvas.module.css';

export function RoadmapCanvas({ children }: { children: ReactNode }) {
  return <div className={styles.canvas}>{children}</div>;
}
