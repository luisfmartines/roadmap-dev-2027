import styles from './Placeholder.module.css';

type Props = { title: string; text: string };

/** Corpo das páginas que ainda não têm conteúdo. */
export function Placeholder({ title, text }: Props) {
  return (
    <main className={styles.main}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.text}>{text}</p>
    </main>
  );
}
