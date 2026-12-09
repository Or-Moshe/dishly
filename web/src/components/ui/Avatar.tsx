import type { Creator } from '@/types';
import styles from './Avatar.module.css';

interface Props {
  creator: Pick<Creator, 'initial' | 'color'>;
  size?: number;
}

export function Avatar({ creator, size = 40 }: Props) {
  return (
    <span
      className={styles.avatar}
      style={{ width: size, height: size, flexBasis: size, background: creator.color, fontSize: Math.round(size * 0.42) }}
      aria-hidden="true"
    >
      {creator.initial}
    </span>
  );
}
