import styles from './FeedTabs.module.css';

export type FeedMode = 'foryou' | 'following';

const TABS: { id: FeedMode; label: string }[] = [
  { id: 'foryou', label: 'בשבילך' },
  { id: 'following', label: 'נעקבים' },
];

export function FeedTabs({ mode, onChange }: { mode: FeedMode; onChange: (m: FeedMode) => void }) {
  return (
    <div className={styles.tabs} role="tablist">
      {TABS.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          aria-selected={mode === t.id}
          className={`${styles.tab} ${mode === t.id ? styles.active : ''}`}
          onClick={() => onChange(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
