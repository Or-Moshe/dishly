'use client';

import { useEffect, useState } from 'react';
import { useToast } from '@/state/ToastProvider';
import { CloseIcon } from '@/components/ui/icons';
import styles from './CookMode.module.css';

interface Props {
  title: string;
  steps: string[];
  onClose: () => void;
}

/** Step-by-step full-screen cooking view that keeps the screen awake. */
export function CookMode({ title, steps, onClose }: Props) {
  const [step, setStep] = useState(0);
  const toast = useToast();
  const isLast = step + 1 >= steps.length;

  // Keep the screen on while cooking (where the browser supports it).
  useEffect(() => {
    let lock: { release: () => Promise<void> } | undefined;
    const nav = navigator as Navigator & { wakeLock?: { request: (t: 'screen') => Promise<{ release: () => Promise<void> }> } };
    nav.wakeLock?.request('screen').then((l) => (lock = l)).catch(() => {});
    return () => {
      lock?.release().catch(() => {});
    };
  }, []);

  const next = () => {
    if (!isLast) return setStep(step + 1);
    onClose();
    toast('בתיאבון! אל תשכחו לשתף "הכנתי את זה"');
  };

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="מצב בישול">
      <div className={styles.inner}>
        <div className={styles.top}>
          <span className={styles.progress}>
            <span className="desktop-only">{title} · </span>
            שלב {step + 1} מתוך {steps.length}
          </span>
          <button type="button" className={styles.close} onClick={onClose} aria-label="יציאה ממצב בישול">
            <CloseIcon />
            <span className="desktop-only">יציאה ממצב בישול</span>
          </button>
        </div>
        <div className={`${styles.title} mobile-only`}>{title}</div>
        <p className={styles.text}>{steps[step]}</p>
        <div className={styles.hint}>המסך נשאר דולק כל זמן שמצב הבישול פתוח</div>
        <div className={styles.controls}>
          <button type="button" className={styles.prev} onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}>
            הקודם
          </button>
          <button type="button" className={styles.next} onClick={next}>
            {isLast ? 'סיימתי' : 'השלב הבא'}
          </button>
        </div>
      </div>
    </div>
  );
}
