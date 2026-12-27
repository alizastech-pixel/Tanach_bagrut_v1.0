import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Shuffle,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { FLASHCARDS } from '../data/practice';

interface FlashcardsViewProps {
  knownIds: string[];
  onToggleKnown: (cardId: string) => void;
  onResetKnown: () => void;
}

type BookFilter = 'all' | 'jeremiah' | 'deuteronomy' | 'unmastered';

export function FlashcardsView({
  knownIds,
  onToggleKnown,
  onResetKnown,
}: FlashcardsViewProps) {
  const [filter, setFilter] = useState<BookFilter>('all');
  const [seed, setSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(() => {
    const filtered = FLASHCARDS.filter((card) => {
      if (filter === 'all') return true;
      if (filter === 'unmastered') return !knownIds.includes(card.id);
      return card.book === filter;
    });

    if (seed === 0) return filtered;
    const copy = [...filtered];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.abs(Math.sin(seed * 9301 + i * 49297) * 10000) % (i + 1);
      const swapIdx = Math.floor(j);
      [copy[i], copy[swapIdx]] = [copy[swapIdx], copy[i]];
    }
    return copy;
  }, [filter, seed, knownIds]);

  const safeIndex = deck.length > 0 ? Math.min(index, deck.length - 1) : 0;
  const currentCard = deck[safeIndex];
  const isKnown = currentCard ? knownIds.includes(currentCard.id) : false;

  const goNext = useCallback(() => {
    if (deck.length === 0) return;
    setFlipped(false);
    setIndex((prev) => (prev + 1) % deck.length);
  }, [deck.length]);

  const goPrev = useCallback(() => {
    if (deck.length === 0) return;
    setFlipped(false);
    setIndex((prev) => (prev - 1 + deck.length) % deck.length);
  }, [deck.length]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.code === 'ArrowLeft') {
        goNext();
      } else if (e.code === 'ArrowRight') {
        goPrev();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev]);

  const handleFilterChange = (next: BookFilter) => {
    setFilter(next);
    setIndex(0);
    setFlipped(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="pb-6 border-b border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="text-xs text-[var(--ink-muted)] tabular-nums">
            שליטה: {knownIds.length}/{FLASHCARDS.length} כרטיסיות סומנו כ״זוכר״
          </div>
          <h1 className="font-serif-he text-3xl sm:text-4xl font-bold text-[var(--ink)]">
            כרטיסיות זיכרון
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSeed((s) => s + 1);
              setIndex(0);
              setFlipped(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[var(--border-hairline)] bg-[var(--surface)] text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>ערבוב</span>
          </button>

          {knownIds.length > 0 && (
            <button
              type="button"
              onClick={() => {
                onResetKnown();
                setIndex(0);
                setFlipped(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[var(--border-hairline)] bg-[var(--surface)] text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>איפוס סימונים</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Segmented Control */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)]">
          {(
            [
              { id: 'all', label: 'הכל' },
              { id: 'deuteronomy', label: 'דברים' },
              { id: 'jeremiah', label: 'ירמיהו' },
              { id: 'unmastered', label: 'לחזרה' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleFilterChange(opt.id)}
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

        <span className="text-xs text-[var(--ink-muted)] tabular-nums">
          {deck.length > 0 ? `כרטיסייה ${safeIndex + 1} מתוך ${deck.length}` : '0 כרטיסיות'}
        </span>
      </div>

      {currentCard ? (
        <>
          {/* Interactive Flip Card */}
          <div className="perspective-1200">
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              aria-label={flipped ? 'החזרה לשאלה' : 'חשיפת התשובה'}
              className={`relative w-full min-h-[300px] sm:min-h-[320px] transition-transform duration-500 preserve-3d cursor-pointer text-right block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-xl ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front */}
              <div className="absolute inset-0 backface-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-8 sm:p-10 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                  <span>{currentCard.category}</span>
                  <span>שאלה</span>
                </div>

                <div className="font-serif-he text-2xl sm:text-3xl font-bold leading-snug text-[var(--ink)] text-center px-2">
                  {currentCard.front}
                </div>

                <div className="text-xs text-[var(--ink-muted)] flex items-center justify-center gap-1.5">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>לחצו או הקישו רווח להצגת התשובה</span>
                </div>
              </div>

              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-xl border border-[var(--accent)] bg-[var(--surface-subtle)] p-8 sm:p-10 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                  <span>{currentCard.category}</span>
                  <span className="font-semibold text-[var(--accent)]">תשובה</span>
                </div>

                <div className="text-base sm:text-lg leading-relaxed text-[var(--ink)] whitespace-pre-line text-center px-2">
                  {currentCard.back}
                </div>

                <div className="text-xs text-[var(--ink-muted)] text-center">
                  לחצו שוב כדי לחזור לשאלה
                </div>
              </div>
            </button>
          </div>

          {/* Card Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--surface)] text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>הקודמת</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleKnown(currentCard.id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-medium border transition-colors cursor-pointer ${
                isKnown
                  ? 'bg-[var(--accent)] border-[var(--accent)] text-white dark:text-[#0F141A]'
                  : 'bg-[var(--surface)] border-[var(--border-hairline)] text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isKnown ? 'סומנה כ״זוכר״' : 'אני זוכר את זה'}</span>
            </button>

            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--surface)] text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
            >
              <span>הבאה</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-center text-[var(--ink-muted)]">
            קיצורי מקלדת: רווח להפיכת הכרטיסייה · חצים למעבר בין כרטיסיות
          </p>
        </>
      ) : (
        <div className="p-12 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] text-center space-y-4">
          <div className="font-serif-he text-2xl font-bold text-[var(--ink)]">
            כל הכבוד — אין כרגע כרטיסיות לחזרה בקבוצה זו
          </div>
          <p className="text-sm text-[var(--ink-muted)]">
            סימנתם את כל הכרטיסיות כ״זוכר״. אפשר לחזור לתצוגת הכל או לאפס את הסימונים.
          </p>
          <button
            type="button"
            onClick={() => handleFilterChange('all')}
            className="px-5 py-2.5 rounded-md bg-[var(--accent)] text-white dark:text-[#0F141A] text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
          >
            הצג את כל הכרטיסיות
          </button>
        </div>
      )}
    </div>
  );
}
