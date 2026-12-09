import styles from './ServingsStepper.module.css';

const MIN = 1;
const MAX = 40;

export function ServingsStepper({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <div className={styles.stepper}>
      <button type="button" className={styles.btn} aria-label="פחות מנות" disabled={value <= MIN} onClick={() => onChange(Math.max(MIN, value - 1))}>
        −
      </button>
      <span className={styles.value} aria-live="polite">{value} מנות</span>
      <button type="button" className={styles.btn} aria-label="יותר מנות" disabled={value >= MAX} onClick={() => onChange(Math.min(MAX, value + 1))}>
        +
      </button>
    </div>
  );
}
