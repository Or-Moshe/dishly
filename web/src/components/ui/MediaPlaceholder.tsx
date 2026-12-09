import { PlayIcon } from './icons';
import styles from './MediaPlaceholder.module.css';

interface Props {
  color: string;
  video: boolean;
  label?: string;
  className?: string;
}

/** Colored block standing in for a recipe photo/video until real media is uploaded. */
export function MediaPlaceholder({ color, video, label, className = '' }: Props) {
  return (
    <span className={`${styles.media} ${className}`} style={{ background: color }}>
      {video && (
        <span className={styles.play}>
          <PlayIcon size={24} />
        </span>
      )}
      {label && <span className={styles.label}>{label}</span>}
    </span>
  );
}
