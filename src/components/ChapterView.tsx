import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import type { ChapterData } from '../types/study';
import { ALL_CHAPTERS } from '../data/comparisons';
import { JEREMIAH_CHAPTERS } from '../data/jeremiah';
import { DEUTERONOMY_CHAPTERS } from '../data/deuteronomy';
import { TableBlock } from './TableBlock';

interface ChapterViewProps {
  chapter: ChapterData;
  masteredIds: string[];
  onToggleMastered: (chapterId: string) => void;
  onSelectChapter: (chapterId: string) => void;
}

export function ChapterView({
  chapter,
  masteredIds,
  onToggleMastered,
  onSelectChapter,
}: ChapterViewProps) {
  const [openQuestionIds, setOpenQuestionIds] = useState<string[]>([]);

  const isMastered = masteredIds.includes(chapter.id);
  const currentIndex = ALL_CHAPTERS.findIndex((c) => c.id === chapter.id);
  const prevChapter = currentIndex > 0 ? ALL_CHAPTERS[currentIndex - 1] : null;
  const nextChapter =
    currentIndex < ALL_CHAPTERS.length - 1 ? ALL_CHAPTERS[currentIndex + 1] : null;

  const toggleQuestion = (qId: string) => {
    setOpenQuestionIds((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* Sidebar Chapter Navigation */}
      <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-6">
        <div className="space-y-2">
          <div className="text-xs font-semibold text-[var(--ink-muted)] pb-2 border-b border-[var(--border-hairline)]">
            חומש דברים
          </div>
          <nav className="space-y-1">
            {DEUTERONOMY_CHAPTERS.map((c) => {
              const active = c.id === chapter.id;
              const done = masteredIds.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectChapter(c.id)}
                  className={`w-full text-right px-3 py-2 rounded-md text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                      : 'text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span className="truncate">{c.code.replace('דברים — ', '').replace('דברים ', '')}</span>
                  {done && <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-[var(--accent)]" />}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold text-[var(--ink-muted)] pb-2 border-b border-[var(--border-hairline)]">
            ספר ירמיהו
          </div>
          <nav className="space-y-1">
            {JEREMIAH_CHAPTERS.map((c) => {
              const active = c.id === chapter.id;
              const done = masteredIds.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectChapter(c.id)}
                  className={`w-full text-right px-3 py-2 rounded-md text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                      : 'text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span className="truncate">{c.code.replace('ירמיהו ', '')}</span>
                  {done && <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-[var(--accent)]" />}
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Reading Column */}
      <article className="lg:col-span-9 max-w-[780px]">
        {/* Header Metadata */}
        <div className="pb-6 border-b border-[var(--border-hairline)] space-y-4">
          <div className="text-xs text-[var(--ink-muted)] flex flex-wrap items-center gap-2">
            <span>{chapter.book === 'jeremiah' ? 'ספר ירמיהו' : 'חומש דברים'}</span>
            <span aria-hidden="true">·</span>
            <span>{chapter.code}</span>
            <span aria-hidden="true">·</span>
            <span>{chapter.era}</span>
          </div>

          <h1 className="font-serif-he text-3xl sm:text-4xl font-bold leading-tight text-[var(--ink)] text-balance">
            {chapter.title}
          </h1>

          <p className="text-base text-[var(--ink-muted)] leading-relaxed">
            {chapter.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onToggleMastered(chapter.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium border transition-colors cursor-pointer ${
                isMastered
                  ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]'
                  : 'bg-[var(--surface)] border-[var(--border-hairline)] text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
              }`}
            >
              {isMastered ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                <Circle className="w-4 h-4" />
              )}
              <span>{isMastered ? 'סומן כנלמד' : 'סמן כנלמד'}</span>
            </button>
          </div>
        </div>

        {/* Key Takeaways */}
        <section className="my-8 p-6 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)] space-y-3">
          <h2 className="font-serif-he text-xl font-bold text-[var(--ink)]">
            עיקרי הפרק למבחן
          </h2>
          <ul className="space-y-2 text-sm sm:text-[15px] leading-relaxed text-[var(--ink)] list-disc list-inside">
            {chapter.keyTakeaways.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
          <div className="pt-3 border-t border-[var(--border-hairline)] text-xs text-[var(--ink-muted)] flex flex-wrap items-center gap-2">
            <span className="font-semibold text-[var(--ink)]">מושגים ומילים מנחות:</span>
            {chapter.keywords.map((kw, idx) => (
              <span key={idx} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span>{kw}</span>
              </span>
            ))}
          </div>
        </section>

        {/* Detailed Study Sections */}
        <div className="space-y-12">
          {chapter.sections.map((section) => (
            <section key={section.id} className="space-y-4">
              <h2 className="font-serif-he text-2xl font-bold text-[var(--ink)] pb-2 border-b border-[var(--border-hairline)]">
                {section.title}
              </h2>

              <div className="space-y-3.5 text-[15.5px] leading-[1.8] text-[var(--ink)]">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2.5 text-[15px] leading-relaxed text-[var(--ink)] list-disc list-inside pt-1">
                  {section.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              )}

              {section.table && <TableBlock table={section.table} />}

              {section.commentators && section.commentators.length > 0 && (
                <div className="pt-3 space-y-3">
                  <h3 className="text-sm font-semibold text-[var(--ink-muted)]">
                    פרשנים מרכזיים
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {section.commentators.map((c, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] space-y-1.5"
                      >
                        <div className="flex items-baseline justify-between gap-2 text-xs text-[var(--ink-muted)]">
                          <span className="font-serif-he text-base font-bold text-[var(--ink)]">
                            {c.name}
                          </span>
                          <span className="truncate">{c.topic}</span>
                        </div>
                        <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                          {c.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Review Questions */}
        {chapter.reviewQuestions.length > 0 && (
          <section className="mt-14 pt-8 border-t border-[var(--border-hairline)] space-y-4">
            <h2 className="font-serif-he text-2xl font-bold text-[var(--ink)]">
              שאלות חזרה לבגרות
            </h2>
            <p className="text-sm text-[var(--ink-muted)]">
              נסו לענות לעצמכם לפני שתלחצו להצגת התשובה המלאה.
            </p>

            <div className="divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)] rounded-lg bg-[var(--surface)]">
              {chapter.reviewQuestions.map((rq, idx) => {
                const isOpen = openQuestionIds.includes(rq.id);
                return (
                  <div key={rq.id}>
                    <button
                      type="button"
                      onClick={() => toggleQuestion(rq.id)}
                      className="w-full text-right p-4 sm:p-5 flex items-start justify-between gap-4 hover:bg-[var(--canvas)] transition-colors cursor-pointer"
                    >
                      <div className="space-y-1">
                        <div className="text-xs text-[var(--ink-muted)] tabular-nums">
                          שאלה {idx + 1}
                        </div>
                        <div className="font-medium text-[var(--ink)] leading-snug">
                          {rq.question}
                        </div>
                      </div>
                      <span className="shrink-0 mt-1 text-[var(--ink-muted)]">
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    {(isOpen) && (
                      <div className="px-4 sm:px-5 pb-5 pt-1 text-sm leading-relaxed text-[var(--ink-muted)] border-t border-[var(--border-hairline)] bg-[var(--canvas)]">
                        <span className="font-semibold text-[var(--ink)] ml-1">תשובה:</span>
                        {rq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Prev / Next Chapter Footer */}
        <nav
          aria-label="מעבר בין פרקים"
          className="mt-12 pt-6 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
        >
          {prevChapter ? (
            <button
              type="button"
              onClick={() => onSelectChapter(prevChapter.id)}
              className="flex items-center gap-3 text-right px-4 py-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4 text-[var(--ink-muted)] shrink-0" />
              <div>
                <div className="text-xs text-[var(--ink-muted)]">ליחידה הקודמת</div>
                <div className="text-sm font-semibold text-[var(--ink)]">{prevChapter.code}</div>
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextChapter ? (
            <button
              type="button"
              onClick={() => onSelectChapter(nextChapter.id)}
              className="flex items-center justify-between sm:justify-end gap-3 text-right px-4 py-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
            >
              <div>
                <div className="text-xs text-[var(--ink-muted)]">ליחידה הבאה</div>
                <div className="text-sm font-semibold text-[var(--ink)]">{nextChapter.code}</div>
              </div>
              <ArrowLeft className="w-4 h-4 text-[var(--ink-muted)] shrink-0" />
            </button>
          ) : (
            <div />
          )}
        </nav>
      </article>
    </div>
  );
}
