'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import type { Kashrut } from '@/types';
import { Pill } from '@/components/ui/Pill';
import { MediaAddIcon } from '@/components/ui/icons';
import { useToast } from '@/state/ToastProvider';
import styles from './UploadForm.module.css';

const KASHRUT: Kashrut[] = ['חלבי', 'בשרי', 'פרווה'];

/** New recipe form. Publishing is a demo until the backend exists. */
export function UploadForm() {
  const router = useRouter();
  const toast = useToast();
  const [kashrut, setKashrut] = useState<Kashrut>('פרווה');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    toast('המתכון פורסם (דמו)');
    router.push('/');
  };

  return (
    <form className={styles.form} onSubmit={submit}>
      <h1 className={styles.title}>מתכון חדש</h1>

      <label className={styles.drop}>
        <MediaAddIcon size={28} />
        <span className="mobile-only">הוסיפו תמונות או סרטון</span>
        <span className="desktop-only">גררו לכאן תמונות או סרטון, או לחצו לבחירה</span>
        <input type="file" accept="image/*,video/*" multiple className="visually-hidden" />
      </label>

      <label className={styles.field}>
        שם המתכון
        <input className={styles.input} placeholder="למשל: סלט מטבוחה של אמא" />
      </label>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>כשרות</legend>
        <div className={styles.pills}>
          {KASHRUT.map((k) => (
            <Pill key={k} active={kashrut === k} onClick={() => setKashrut(k)}>
              {k}
            </Pill>
          ))}
        </div>
      </fieldset>

      <div className={styles.columns}>
        <label className={styles.field}>
          מצרכים (שורה לכל מצרך)
          <textarea className={styles.input} rows={5} placeholder={'6 עגבניות בשלות\n2 פלפלים אדומים'} />
        </label>
        <label className={styles.field}>
          שלבי הכנה
          <textarea className={styles.input} rows={5} placeholder="1. קולים את הפלפלים..." />
        </label>
      </div>

      <button type="submit" className={styles.submit}>פרסום</button>
    </form>
  );
}
