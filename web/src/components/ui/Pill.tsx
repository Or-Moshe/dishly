import type { ButtonHTMLAttributes } from 'react';
import styles from './Pill.module.css';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

/** Rounded toggle chip used for categories, tabs and option pickers. */
export function Pill({ active = false, className = '', ...rest }: Props) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`${styles.pill} ${active ? styles.active : ''} ${className}`}
      {...rest}
    />
  );
}
