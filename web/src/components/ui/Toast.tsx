import styles from './Toast.module.css';

export function Toast({ message }: { message: string }) {
  return (
    <div role="status" aria-live="polite" className={`${styles.toast} ${message ? styles.visible : ''}`}>
      {message}
    </div>
  );
}
