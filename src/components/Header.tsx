import {
  Home,
  BookOpen,
  Scale,
  Layers,
  ClipboardCheck,
} from 'lucide-react';

export type ActiveView = 'overview' | 'summaries' | 'comparisons' | 'flashcards' | 'quiz';

interface HeaderProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
}

const NAV_ITEMS: { id: ActiveView; label: string; icon: typeof Home }[] = [
  { id: 'overview', label: 'סקירה', icon: Home },
  { id: 'summaries', label: 'סיכומים', icon: BookOpen },
  { id: 'comparisons', label: 'השוואות', icon: Scale },
  { id: 'flashcards', label: 'כרטיסיות', icon: Layers },
];

export function Header({ activeView, onNavigate }: HeaderProps) {
  return (
    <>
      {/* Floating Pill Top Bar */}
      <header className="sticky top-3 z-40 px-4 sm:px-6 pt-1 pointer-events-none">
        <div className="pointer-events-auto max-w-4xl mx-auto h-13 sm:h-14 px-4 sm:px-5 rounded-full bg-[var(--surface)]/92 backdrop-blur-md border border-[var(--border-hairline)] shadow-[0_8px_28px_-12px_rgba(15,23,42,0.16)] dark:shadow-[0_8px_28px_-12px_rgba(0,0,0,0.55)] flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="font-serif-he text-lg sm:text-xl font-bold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0 px-2 py-1 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            עיוני תנ״ך
          </button>

          {/* Zone 2: 4 clean single-line pill nav links (desktop) */}
          <nav
            aria-label="ניווט ראשי"
            className="hidden md:flex items-center gap-1 text-sm font-medium text-[var(--ink-muted)]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`px-4 py-1.5 rounded-full whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    isActive
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                      : 'hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary pill action */}
          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="inline-flex items-center justify-center px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium rounded-full bg-[var(--accent)] text-white dark:text-[#0F141A] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent)]"
          >
            בוחן תרגול
          </button>
        </div>
      </header>

      {/* Mobile Floating Pill Bottom Navigation Bar */}
      <nav
        aria-label="ניווט תחתון"
        className="md:hidden fixed bottom-3 inset-x-3 z-40 rounded-full bg-[var(--surface)]/95 backdrop-blur-md border border-[var(--border-hairline)] shadow-[0_10px_30px_-10px_rgba(15,23,42,0.22)] dark:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.65)] px-1.5 py-1.5"
      >
        <div className="grid grid-cols-5 items-center gap-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center justify-center min-h-[46px] rounded-full px-1 py-1 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="text-[10.5px] leading-tight mt-0.5 whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className={`flex flex-col items-center justify-center min-h-[46px] rounded-full px-1 py-1 transition-colors cursor-pointer ${
              activeView === 'quiz'
                ? 'bg-[var(--accent)] text-white dark:text-[#0F141A] font-semibold'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            <ClipboardCheck className="w-4 h-4 shrink-0" />
            <span className="text-[10.5px] leading-tight mt-0.5 whitespace-nowrap">
              בוחן
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}
