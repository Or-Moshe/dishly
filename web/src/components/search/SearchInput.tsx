import { SearchIcon } from '@/components/ui/icons';
import styles from './SearchInput.module.css';

interface Props {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
  /** Show the label above the field instead of hiding it. */
  showLabel?: boolean;
  autoFocus?: boolean;
}

export function SearchInput({ id, value, onChange, placeholder, label, showLabel = false, autoFocus }: Props) {
  return (
    <div>
      <label htmlFor={id} className={showLabel ? styles.label : 'visually-hidden'}>{label}</label>
      <div className={styles.field}>
        <SearchIcon size={20} className={styles.icon} />
        <input
          id={id}
          type="search"
          className={styles.input}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoFocus={autoFocus}
          autoComplete="off"
        />
      </div>
    </div>
  );
}
