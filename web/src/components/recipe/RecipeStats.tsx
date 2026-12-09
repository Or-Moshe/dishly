import type { Recipe } from '@/types';
import styles from './RecipeStats.module.css';

export function RecipeStats({ recipe }: { recipe: Recipe }) {
  const stats = [
    { label: 'זמן', value: recipe.time },
    { label: 'קושי', value: recipe.difficulty },
    { label: 'כשרות', value: recipe.kashrut },
  ];
  return (
    <dl className={styles.grid}>
      {stats.map((s) => (
        <div key={s.label} className={styles.cell}>
          <dt className={styles.label}>{s.label}</dt>
          <dd className={styles.value}>{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
