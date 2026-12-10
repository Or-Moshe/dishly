<div dir="rtl">

# Dishly: אפליקציית הווב

אתר רספונסיבי אחד שמשרת גם נייד וגם מחשב (Next.js + TypeScript), בנוי מקומפוננטות. הנתונים מגיעים מ-Supabase (Postgres) כשהוא מוגדר, ואם לא, האתר רץ על נתוני הדמו המקומיים.

הקמת מסד הנתונים, צעד אחר צעד: [supabase/README.md](supabase/README.md).

## הרצה

</div>

```bash
cd web
npm install
npm run dev        # http://localhost:3000
npm run build      # בדיקת build מלאה
npm run typecheck
```

<div dir="rtl">

## מבנה התיקיות

</div>

```
web/src/
├── app/                    # עמודים (Next.js App Router), כל עמוד דק ומרכיב קומפוננטות
│   ├── layout.tsx          # RTL, פונט, providers ו-AppShell
│   ├── page.tsx            # בית: סטוריז + קטגוריות + פיד
│   ├── search/             # חיפוש חופשי (?q=)
│   ├── recipe/[id]/        # עמוד מתכון
│   ├── saved/              # שמורים לפי קטגוריה
│   ├── me/                 # התוכן שלי
│   └── upload/             # מתכון חדש
├── components/
│   ├── layout/             # AppShell, Sidebar (מחשב), BottomNav (נייד), TopBar, RightRail
│   ├── feed/               # HomeFeed, StoriesRow, CategoryChips, FeedTabs, RecipeCard, RecipeActions, SuggestedCreators
│   ├── story/              # StoryViewer
│   ├── recipe/             # RecipeView, IngredientsPanel, ServingsStepper, StepsList, CookMode, CommentsSection, CookedItSection...
│   ├── search/             # SearchView, SearchInput, HeaderSearch, useSearchQuery
│   ├── saved/              # SavedView
│   ├── profile/            # ProfileHeader, MyContentView
│   ├── upload/             # UploadForm
│   └── ui/                 # רכיבים משותפים: Avatar, Pill, FollowButton, KashrutBadge, Toast, icons...
├── data/                   # נתוני דמו: יוצרים, מתכונים, סטוריז, קטגוריות (גם המקור ל-supabase/seed.sql)
├── lib/
│   ├── supabase/           # חיבור ל-Supabase: env, client לדפדפן, client לשרת, רענון session
│   ├── db/                 # שכבת הנתונים: catalog (פיד), recipes (מתכון + חיפוש), mappers, demo fallback
│   └── ...                 # לוגיקה טהורה: חיפוש, סינון, פורמט כמויות וזמנים
├── proxy.ts                # מרענן את ה-session של Supabase בכל בקשה
├── state/                  # CatalogProvider (הנתונים מהשרת), AppStateProvider (שמירות, לייקים, מעקבים, תגובות), ToastProvider
└── types/                  # טיפוסי TypeScript משותפים
```

<div dir="rtl">

## עקרונות

- **קוד אחד לכל המסכים.** ההבדלים בין נייד למחשב נעשים ב-CSS (נקודת שבירה 900px, ועמודה צדדית מ-1200px), לא בקבצים נפרדים.
- **כל קומפוננטה עם קובץ CSS Module משלה** (`X.tsx` + `X.module.css`). משתני עיצוב משותפים (צבעים, רדיוסים) ב-`app/globals.css`.
- **נתונים מופרדים מתצוגה.** הקומפוננטות מקבלות נתונים רק דרך `useCatalog()` או props, ולא יודעות אם הם מ-Supabase או מהדמו. כל הגישה למסד ב-`lib/db/`.
- **עדיין בזיכרון:** לייקים, שמירות, מעקבים ותגובות חדשות נשמרים בדפדפן בלבד עד שנוסיף התחברות. הטבלאות וההרשאות שלהם כבר מוכנות במסד.
- **החיפוש החופשי** (`lib/search.ts`) הוא מילון מילים בינתיים, ויוחלף במודל שפה שמפענח את השאילתה.

</div>
