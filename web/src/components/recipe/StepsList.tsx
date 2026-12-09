import styles from './StepsList.module.css';

export function StepsList({ steps }: { steps: string[] }) {
  return (
    <section>
      <h2 className={styles.heading}>אופן ההכנה</h2>
      <ol className={styles.list}>
        {steps.map((text, i) => (
          <li key={i} className={styles.step}>
            <span className={styles.num}>{i + 1}</span>
            <p className={styles.text}>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
