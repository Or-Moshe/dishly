<div dir="rtl">

# Dishly: אפליקציית הווב

אתר רספונסיבי אחד שמשרת גם נייד וגם מחשב (Next.js + TypeScript), בנוי מקומפוננטות. כרגע רץ על נתוני דמו מקומיים, בלי שרת.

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
├── data/                   # נתוני דמו: יוצרים, מתכונים, סטוריז, קטגוריות
├── lib/                    # לוגיקה טהורה: חיפוש, סינון, פורמט כמויות
├── state/                  # AppStateProvider (שמירות, לייקים, מעקבים, תגובות), ToastProvider
└── types/                  # טיפוסי TypeScript משותפים
```

<div dir="rtl">

## עקרונות

- **קוד אחד לכל המסכים.** ההבדלים בין נייד למחשב נעשים ב-CSS (נקודת שבירה 900px, ועמודה צדדית מ-1200px), לא בקבצים נפרדים.
- **כל קומפוננטה עם קובץ CSS Module משלה** (`X.tsx` + `X.module.css`). משתני עיצוב משותפים (צבעים, רדיוסים) ב-`app/globals.css`.
- **נתונים מופרדים מתצוגה.** כל התוכן ב-`data/`; כשנחבר Supabase מחליפים את הפונקציות שם ואת `AppStateProvider`, בלי לגעת בקומפוננטות.
- **החיפוש החופשי** (`lib/search.ts`) הוא מילון מילים בינתיים, ויוחלף במודל שפה שמפענח את השאילתה.

</div>
