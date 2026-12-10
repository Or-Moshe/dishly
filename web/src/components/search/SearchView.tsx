'use client';

import Link from 'next/link';
import { useCatalog } from '@/state/CatalogProvider';
import { filterLabel, searchRecipes, searchSuggestions } from '@/lib/search';
import { RecipeTile } from '@/components/ui/RecipeTile';
import { SearchInput } from './SearchInput';
import { useSearchQuery } from './useSearchQuery';
import styles from './SearchView.module.css';

interface Props {
  /** Results from Postgres for serverQuery, best first. Null when searching the demo data in the browser. */
  serverResultIds: string[] | null;
  serverQuery: string;
}

/** Free-text search: detected filters, suggestions and results. */
export function SearchView({ serverResultIds, serverQuery }: Props) {
  const [query, setQuery] = useSearchQuery();
  const { recipes, getRecipe, getCreator } = useCatalog();
  const hasQuery = query.trim().length > 0;
  const local = searchRecipes(recipes, query);
  const filters = local.filters;
  // While the server catches up with what was just typed, show local results.
  const results =
    serverResultIds && serverQuery === query
      ? serverResultIds.map(getRecipe).filter((r) => r !== undefined)
      : local.results;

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
