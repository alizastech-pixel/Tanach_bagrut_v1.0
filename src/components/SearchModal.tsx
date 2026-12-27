import { useState, useEffect, useMemo, useRef } from 'react';
import { Search, X, ArrowLeft } from 'lucide-react';
import { ALL_CHAPTERS } from '../data/comparisons';

interface SearchResult {
  chapterId: string;
  chapterCode: string;
  bookLabel: string;
  title: string;
  snippet: string;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectChapter: (chapterId: string) => void;
}

export function SearchModal({ open, onClose, onSelectChapter }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim();
    if (!q) return [];
    const out: SearchResult[] = [];

    for (const ch of ALL_CHAPTERS) {
      const bookLabel = ch.book === 'jeremiah' ? 'ירמיהו' : 'דברים';

      if (
        ch.title.includes(q) ||
        ch.subtitle.includes(q) ||
        ch.code.includes(q) ||
        ch.keywords.some((k) => k.includes(q))
      ) {
        out.push({
          chapterId: ch.id,
          chapterCode: ch.code,
          bookLabel,
          title: ch.title,
          snippet: ch.subtitle,
        });
        continue;
      }

      for (const sec of ch.sections) {
        const commentatorMatch = sec.commentators?.find(
          (c) =>
            c.name.includes(q) ||
            c.topic.includes(q) ||
            c.explanation.includes(q)
        );
        if (commentatorMatch) {
          out.push({
            chapterId: ch.id,
            chapterCode: ch.code,
            bookLabel,
            title: `${commentatorMatch.name} — ${commentatorMatch.topic}`,
            snippet: commentatorMatch.explanation,
          });
          break;
        }

        const paragraphMatch = sec.paragraphs.find((p) => p.includes(q));
        if (paragraphMatch || sec.title.includes(q)) {
          out.push({
            chapterId: ch.id,
            chapterCode: ch.code,
            bookLabel,
            title: sec.title,
            snippet: paragraphMatch ?? ch.subtitle,
          });
          break;
        }
      }
    }

    return out;
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/40 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="חיפוש בחומר הלימוד"
        className="w-full max-w-xl rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-hairline)]">
          <Search className="w-4 h-4 text-[var(--ink-muted)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="חפשו פרק, פרשן (רד״ק, רש״י, שד״ל) או מושג (שילה, עמלק)..."
            className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="סגירת חיפוש"
            className="p-1 rounded hover:bg-[var(--surface-subtle)] text-[var(--ink-muted)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[380px] overflow-y-auto divide-y divide-[var(--border-hairline)]">
          {query.trim() === '' ? (
            <div className="p-6 text-sm text-[var(--ink-muted)] text-center">
              הקלידו מילת חיפוש — למשל: <span className="text-[var(--ink)] font-medium">חנניה</span>,{' '}
              <span className="text-[var(--ink)] font-medium">מקל שקד</span>,{' '}
              <span className="text-[var(--ink)] font-medium">יפת תואר</span> או{' '}
              <span className="text-[var(--ink)] font-medium">שד״ל</span>.
            </div>
          ) : results.length === 0 ? (
            <div className="p-6 text-sm text-[var(--ink-muted)] text-center">
              לא נמצאו תוצאות עבור &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((r, idx) => (
              <button
                key={`${r.chapterId}-${idx}`}
                type="button"
                onClick={() => {
                  onSelectChapter(r.chapterId);
                  onClose();
                }}
                className="w-full text-right p-4 hover:bg-[var(--canvas)] transition-colors flex items-start justify-between gap-4 cursor-pointer"
              >
                <div className="space-y-1 min-w-0">
                  <div className="text-xs text-[var(--ink-muted)]">
                    {r.bookLabel} · {r.chapterCode}
                  </div>
                  <div className="font-semibold text-sm text-[var(--ink)] truncate">
                    {r.title}
                  </div>
                  <p className="text-xs text-[var(--ink-muted)] line-clamp-2 leading-relaxed">
                    {r.snippet}
                  </p>
                </div>
                <ArrowLeft className="w-4 h-4 shrink-0 mt-4 text-[var(--ink-muted)]" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
