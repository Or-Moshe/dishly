'use client';

import { useState, type FormEvent } from 'react';
import type { Comment } from '@/types';
import { useAppState } from '@/state/AppStateProvider';
import styles from './CommentsSection.module.css';

export function CommentsSection({ recipeId, initialComments }: { recipeId: string; initialComments: Comment[] }) {
  const { userComments, addComment } = useAppState();
  const [draft, setDraft] = useState('');
  const comments = [...initialComments, ...(userComments[recipeId] ?? [])];

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    addComment(recipeId, text);
    setDraft('');
  };

  return (
    <section id="comments">
      <h2 className={styles.heading}>תגובות</h2>
      <ul className={styles.list}>
        {comments.map((c, i) => (
          <li key={c.id ?? i} className={styles.comment}>
            <span className={styles.initial} aria-hidden="true">{c.author.slice(0, 1)}</span>
            <div>
              <div className={styles.author}>{c.author}</div>
              <div className={styles.text}>{c.text}</div>
            </div>
          </li>
        ))}
      </ul>
      <form className={styles.form} onSubmit={submit}>
        <label htmlFor={`comment-${recipeId}`} className="visually-hidden">תגובה חדשה</label>
        <input
          id={`comment-${recipeId}`}
          className={styles.input}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="כתבו תגובה..."
        />
        <button type="submit" className={styles.send}>שליחה</button>
      </form>
    </section>
  );
}
