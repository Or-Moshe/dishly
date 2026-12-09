import type { Kashrut } from '@/types';
import styles from './Badge.module.css';

const VARIANT: Record<Kashrut, string> = {
  'חלבי': styles.dairy,
  'בשרי': styles.meat,
  'פרווה': styles.parve,
};

export function KashrutBadge({ kashrut }: { kashrut: Kashrut }) {
  return <span className={`${styles.badge} ${styles.strong} ${VARIANT[kashrut]}`}>{kashrut}</span>;
}

export function Tag({ children }: { children: React.ReactNode }) {
  return <span className={`${styles.badge} ${styles.neutral}`}>{children}</span>;
}
