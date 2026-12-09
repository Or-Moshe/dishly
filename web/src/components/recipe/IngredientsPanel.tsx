import type { Recipe } from '@/types';
import { scaledIngredient } from '@/lib/format';
import { ServingsStepper } from './ServingsStepper';
import styles from './IngredientsPanel.module.css';

interface Props {
  recipe: Recipe;
  servings: number;
  onServingsChange: (n: number) => void;
  checked: Record<number, boolean>;
  onToggle: (index: number) => void;
}

/** Ingredient checklist, scaled to the chosen number of servings. */
export function IngredientsPanel({ recipe, servings, onServingsChange, checked, onToggle }: Props) {
  const factor = servings / recipe.baseServings;
  return (
    <div>
      <div className={styles.head}>
        <h2 className={styles.heading}>מצרכים</h2>
        <ServingsStepper value={servings} onChange={onServingsChange} />
      </div>
      <ul className={styles.list}>
        {recipe.ingredients.map((ing, i) => {
          const on = !!checked[i];
          return (
            <li key={i}>
              <button type="button" className={styles.item} aria-pressed={on} onClick={() => onToggle(i)}>
                <span className={`${styles.box} ${on ? styles.boxOn : ''}`} />
                <span className={on ? styles.done : undefined}>
                  <b className={styles.qty}>{scaledIngredient(ing.qty, ing.unit, factor)}</b> {ing.name}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
