import type { Category } from '@/types';
import { Pill } from '@/components/ui/Pill';
import styles from './CategoryChips.module.css';

interface Props {
  categories: Category[];
  activeId: string;
  onChange: (id: string) => void;
}

export function CategoryChips({ categories, activeId, onChange }: Props) {
  return (
    <div className={styles.chips} aria-label="קטגוריות">
      {categories.map((c) => (
        <Pill key={c.id} active={c.id === activeId} onClick={() => onChange(c.id)}>
          {c.label}
        </Pill>
      ))}
    </div>
  );
}
