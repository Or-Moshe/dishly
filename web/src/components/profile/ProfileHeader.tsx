import { myProfile } from '@/data/myContent';
import styles from './ProfileHeader.module.css';

export function ProfileHeader() {
  return (
    <div className={styles.header}>
      <span className={styles.avatar} aria-hidden="true">{myProfile.initial}</span>
      <div>
        <h1 className={styles.name}>{myProfile.name}</h1>
        <div className={styles.stats}>{myProfile.stats}</div>
      </div>
    </div>
  );
}
