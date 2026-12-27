import { ArrowLeft, CheckCircle2, BookOpen } from 'lucide-react';
import heroManuscript from '../assets/images/bible_study_hero_1798384763760.jpg';
import { JEREMIAH_CHAPTERS } from '../data/jeremiah';
import { DEUTERONOMY_CHAPTERS } from '../data/deuteronomy';
import { COMPARISON_HUB_ITEMS } from '../data/comparisons';
import { FLASHCARDS, QUIZ_QUESTIONS } from '../data/practice';
import type { ActiveView } from './Header';

interface OverviewViewProps {
  masteredIds: string[];
  knownFlashcardIds: string[];
  onOpenChapter: (chapterId: string) => void;
  onNavigate: (view: ActiveView) => void;
}

export function OverviewView({
  masteredIds,
  knownFlashcardIds,
  onOpenChapter,
  onNavigate,
}: OverviewViewProps) {
  const totalChapters = JEREMIAH_CHAPTERS.length + DEUTERONOMY_CHAPTERS.length;
  const masteredCount = masteredIds.length;
  const progressPct = Math.round((masteredCount / totalChapters) * 100);

  return (
    <div className="space-y-16">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pt-2">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
          <div className="text-xs font-medium text-[var(--ink-muted)] flex flex-wrap items-center gap-2">
            <span>בגרות בתנ״ך · שאלון 2575</span>
            <span aria-hidden="true">·</span>
            <span>חומש דברים</span>
            <span aria-hidden="true">·</span>
            <span>ספר ירמיהו</span>
          </div>

          <h1 className="font-serif-he text-4xl sm:text-5xl font-bold leading-[1.15] text-[var(--ink)] text-balance">
            סיכום ממוקד ושיטתי למבחן בתנ״ך
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[var(--ink-muted)] max-w-xl">
            כל הפרקים, הפרשנים, טבלאות ההשוואה והמילים המנחות מחומר הלימוד שהועלה —
            מאורגנים לקריאה בהירה, חזרה בכרטיסיות ותרגול שאלות מבחן.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onOpenChapter(DEUTERONOMY_CHAPTERS[0].id)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[var(--accent)] text-white dark:text-[#0F141A] text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
            >
              <span>התחלת לימוד בדברים</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenChapter(JEREMIAH_CHAPTERS[0].id)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink)] text-sm font-medium hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
            >
              מעבר לספר ירמיהו
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[360px] rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
          <img
            src={heroManuscript}
            alt="ספר לימוד עברי פתוח על שולחן אבן לצד ענף זית ומנורת קריאה"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="hidden" aria-hidden="true">
            <BookOpen className="w-8 h-8" />
          </div>
        </div>
      </section>

      {/* Full-width 4-column Progress Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 border-y border-[var(--border-hairline)] py-7 gap-y-6">
        <div className="px-4 sm:px-6 border-l border-[var(--border-hairline)]">
          <div className="text-xs text-[var(--ink-muted)] mb-1">התקדמות ביחידות</div>
          <div className="font-serif-he text-3xl font-bold text-[var(--ink)] tabular-nums">
            {masteredCount}/{totalChapters}
          </div>
          <div className="text-xs text-[var(--ink-muted)] mt-1 tabular-nums">
            {progressPct}% סומנו כנלמדים
          </div>
        </div>

        <div className="px-4 sm:px-6 lg:border-l border-[var(--border-hairline)]">
          <div className="text-xs text-[var(--ink-muted)] mb-1">טבלאות השוואה</div>
          <div className="font-serif-he text-3xl font-bold text-[var(--ink)] tabular-nums">
            {COMPARISON_HUB_ITEMS.length}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('comparisons')}
            className="text-xs text-[var(--accent)] hover:underline mt-1 cursor-pointer"
          >
            צפייה בכל ההשוואות
          </button>
        </div>

        <div className="px-4 sm:px-6 border-l border-[var(--border-hairline)]">
          <div className="text-xs text-[var(--ink-muted)] mb-1">כרטיסיות זיכרון</div>
          <div className="font-serif-he text-3xl font-bold text-[var(--ink)] tabular-nums">
            {knownFlashcardIds.length}/{FLASHCARDS.length}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('flashcards')}
            className="text-xs text-[var(--accent)] hover:underline mt-1 cursor-pointer"
          >
            חזרה מהירה בכרטיסיות
          </button>
        </div>

        <div className="px-4 sm:px-6">
          <div className="text-xs text-[var(--ink-muted)] mb-1">שאלות תרגול</div>
          <div className="font-serif-he text-3xl font-bold text-[var(--ink)] tabular-nums">
            {QUIZ_QUESTIONS.length}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="text-xs text-[var(--accent)] hover:underline mt-1 cursor-pointer"
          >
            מעבר לבוחן אינטראקטיבי
          </button>
        </div>
      </section>

      {/* Two-Book Chapter Curriculum */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Deuteronomy */}
        <div>
          <div className="pb-4 border-b border-[var(--border-hairline)] mb-2 flex items-baseline justify-between gap-4">
            <h2 className="font-serif-he text-2xl font-bold text-[var(--ink)]">
              חלק א׳: חומש דברים
            </h2>
            <span className="text-xs text-[var(--ink-muted)] tabular-nums">
              {DEUTERONOMY_CHAPTERS.length} יחידות לימוד
            </span>
          </div>

          <ul className="divide-y divide-[var(--border-hairline)]">
            {DEUTERONOMY_CHAPTERS.map((chapter) => {
              const done = masteredIds.includes(chapter.id);
              return (
                <li key={chapter.id}>
                  <button
                    type="button"
                    onClick={() => onOpenChapter(chapter.id)}
                    className="w-full text-right py-4 flex items-start justify-between gap-4 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
                  >
                    <div className="space-y-1">
                      <div className="text-xs text-[var(--ink-muted)] flex items-center gap-2">
                        <span>{chapter.code}</span>
                        {done && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[var(--accent)] font-medium inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              נלמד
                            </span>
                          </>
                        )}
                      </div>
                      <div className="font-serif-he text-lg font-bold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                        {chapter.title}
                      </div>
                      <p className="text-sm text-[var(--ink-muted)] leading-snug">
                        {chapter.subtitle}
                      </p>
                    </div>
                    <ArrowLeft className="w-4 h-4 mt-6 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent)] group-hover:-translate-x-1 transition-all" />
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Study Method Note */}
          <div className="mt-8 p-6 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)] space-y-2.5">
            <h3 className="font-serif-he text-lg font-bold text-[var(--ink)]">
              איך ללמוד בצורה האפקטיבית ביותר?
            </h3>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
              עברו תחילה על עיקרי הדברים והטבלאות בכל יחידה, פתחו את שאלות החזרה
              ונסחו תשובה עצמאית לפני חשיפת התשובה, וסיימו בסיבוב כרטיסיות זיכרון
              ובוחן תרגול ממוקד. ההתקדמות שלכם נשמרת אוטומטית בדפדפן.
            </p>
          </div>
        </div>

        {/* Jeremiah */}
        <div>
          <div className="pb-4 border-b border-[var(--border-hairline)] mb-2 flex items-baseline justify-between gap-4">
            <h2 className="font-serif-he text-2xl font-bold text-[var(--ink)]">
              חלק ב׳: ספר ירמיהו
            </h2>
            <span className="text-xs text-[var(--ink-muted)] tabular-nums">
              {JEREMIAH_CHAPTERS.length} יחידות לימוד
            </span>
          </div>

          <ul className="divide-y divide-[var(--border-hairline)]">
            {JEREMIAH_CHAPTERS.map((chapter) => {
              const done = masteredIds.includes(chapter.id);
              return (
                <li key={chapter.id}>
                  <button
                    type="button"
                    onClick={() => onOpenChapter(chapter.id)}
                    className="w-full text-right py-4 flex items-start justify-between gap-4 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
                  >
                    <div className="space-y-1">
                      <div className="text-xs text-[var(--ink-muted)] flex items-center gap-2">
                        <span>{chapter.code}</span>
                        {done && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[var(--accent)] font-medium inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              נלמד
                            </span>
                          </>
                        )}
                      </div>
                      <div className="font-serif-he text-lg font-bold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                        {chapter.title}
                      </div>
                      <p className="text-sm text-[var(--ink-muted)] leading-snug">
                        {chapter.subtitle}
                      </p>
                    </div>
                    <ArrowLeft className="w-4 h-4 mt-6 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent)] group-hover:-translate-x-1 transition-all" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
