import { site } from '@/content/site';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <h1 className={styles.titulo}>{site.titulo}</h1>
      <p className={styles.subtitulo}>{site.subtitulo}</p>
    </main>
  );
}
