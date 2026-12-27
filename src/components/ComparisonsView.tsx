import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { COMPARISON_HUB_ITEMS } from '../data/comparisons';
import { TableBlock } from './TableBlock';

interface ComparisonsViewProps {
  onOpenChapter: (chapterId: string) => void;
}

type BookFilter = 'all' | 'deuteronomy' | 'jeremiah';

export function ComparisonsView({ onOpenChapter }: ComparisonsViewProps) {
  const [filter, setFilter] = useState<BookFilter>('all');

  const items = COMPARISON_HUB_ITEMS.filter(
    (item) => filter === 'all' || item.book === filter
  );

  return (
    <div className="space-y-10">
      <div className="pb-6 border-b border-[var(--border-hairline)] flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs text-[var(--ink-muted)]">
            ריכוז מהיר לפני המבחן · {items.length} טבלאות
          </div>
          <h1 className="font-serif-he text-3xl sm:text-4xl font-bold text-[var(--ink)]">
            טבלאות השוואה מרכזיות
          </h1>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
            כל טבלאות ההשוואה מחומש דברים ומספר ירמיהו במקום אחד — להשוואה חדה
            בין מראות, נבואות, פרשנים וסוגי מלחמות.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)]">
            {(
              [
                { id: 'all', label: 'הכל' },
                { id: 'deuteronomy', label: 'דברים' },
                { id: 'jeremiah', label: 'ירמיהו' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === opt.id
                    ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-12">
        {items.map((item) => (
          <section
            key={item.id}
            className="pb-10 border-b border-[var(--border-hairline)] last:border-b-0"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <div className="text-xs text-[var(--ink-muted)]">
                {item.book === 'jeremiah' ? 'ספר ירמיהו' : 'חומש דברים'} · {item.chapterTitle}
              </div>
              <button
                type="button"
                onClick={() => onOpenChapter(item.chapterId)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline cursor-pointer"
              >
                <span>מעבר לפרק המלא</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>
            <TableBlock table={item.table} />
          </section>
        ))}
      </div>
    </div>
  );
}
