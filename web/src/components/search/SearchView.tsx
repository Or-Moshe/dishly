'use client';

import Link from 'next/link';
import { recipes } from '@/data/recipes';
import { getCreator } from '@/data/creators';
import { filterLabel, searchRecipes, searchSuggestions } from '@/lib/search';
import { RecipeTile } from '@/components/ui/RecipeTile';
import { SearchInput } from './SearchInput';
import { useSearchQuery } from './useSearchQuery';
import styles from './SearchView.module.css';

/** Free-text search: detected filters, suggestions and results. */
export function SearchView() {
  const [query, setQuery] = useSearchQuery();
  const hasQuery = query.trim().length > 0;
  const { filters, results } = searchRecipes(recipes, query);

  return (
    <div className={styles.page}>
      <h1 className={`${styles.title} desktop-only`}>חיפוש מתכונים</h1>

      <div className="mobile-only">
        <SearchInput
          id="search-page"
          label="מה בא לכם לבשל?"
          showLabel
          value={query}
          onChange={setQuery}
          placeholder="למשל: חפש לי סלט מטבוחה חריף"
        />
      </div>

      {!hasQuery && (
        <>
          <p className={styles.hint}>
            <span className="mobile-only">נסו חיפוש:</span>
            <span className="desktop-only">כתבו בשורת החיפוש למעלה מה בא לכם לבשל, או נסו:</span>
          </p>
          <div className={styles.suggestions}>
            {searchSuggestions.map((s) => (
              <button key={s} type="button" className={styles.suggestion} onClick={() => setQuery(s)}>
                {s}
              </button>
            ))}
          </div>
        </>
      )}

      {filters.length > 0 && (
        <div className={styles.detected}>
          <span className={styles.hint}>הבנו שאתם מחפשים:</span>
          {filters.map((f) => (
            <span key={f.kind + f.value} className={styles.filter}>{filterLabel(f)}</span>
          ))}
        </div>
      )}

      {hasQuery && (
        <p className={styles.count}>
          {results.length ? `${results.length} מתכונים נמצאו` : 'לא נמצאו מתכונים. נסו מילה אחרת או הסירו מסנן'}
        </p>
      )}

      {/* Mobile: compact list. Desktop: tile grid. */}
      <ul className={`${styles.list} mobile-only`}>
        {results.map((r) => (
          <li key={r.id}>
            <Link href={`/recipe/${r.id}`} className={styles.row}>
              <span className={styles.thumb} style={{ background: r.color }} />
              <span className={styles.rowText}>
                <span className={styles.rowTitle}>{r.title}</span>
                <span className={styles.rowMeta}>
                  {getCreator(r.creatorId).name} · {r.kashrut} · {r.time}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className={`${styles.grid} desktop-only`}>
        {results.map((r) => (
          <RecipeTile key={r.id} recipe={r} showMeta />
        ))}
      </div>
    </div>
  );
}
