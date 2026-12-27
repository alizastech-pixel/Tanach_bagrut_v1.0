import { useState, useEffect } from 'react';
import { Search, Moon, Sun } from 'lucide-react';
import { Header, type ActiveView } from './components/Header';
import { OverviewView } from './components/OverviewView';
import { ChapterView } from './components/ChapterView';
import { ComparisonsView } from './components/ComparisonsView';
import { FlashcardsView } from './components/FlashcardsView';
import { QuizView } from './components/QuizView';
import { SearchModal } from './components/SearchModal';
import { ALL_CHAPTERS, getChapterById } from './data/comparisons';

const STORAGE_MASTERED = 'tanach_mastered_chapters_v1';
const STORAGE_FLASHCARDS = 'tanach_known_flashcards_v1';
const STORAGE_THEME = 'tanach_theme_v1';

function readStringArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('overview');
  const [selectedChapterId, setSelectedChapterId] = useState<string>(ALL_CHAPTERS[0].id);
  const [searchOpen, setSearchOpen] = useState(false);

  const [masteredIds, setMasteredIds] = useState<string[]>(() =>
    readStringArray(STORAGE_MASTERED)
  );
  const [knownFlashcardIds, setKnownFlashcardIds] = useState<string[]>(() =>
    readStringArray(STORAGE_FLASHCARDS)
  );
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_THEME) === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_THEME, darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_MASTERED, JSON.stringify(masteredIds));
    } catch {
      // ignore storage errors
    }
  }, [masteredIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FLASHCARDS, JSON.stringify(knownFlashcardIds));
    } catch {
      // ignore storage errors
    }
  }, [knownFlashcardIds]);

  const handleNavigate = (view: ActiveView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenChapter = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    setActiveView('summaries');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleMastered = (chapterId: string) => {
    setMasteredIds((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId]
    );
  };

  const handleToggleKnownCard = (cardId: string) => {
    setKnownFlashcardIds((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
  };

  const activeChapter = getChapterById(selectedChapterId) ?? ALL_CHAPTERS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--canvas)] text-[var(--ink)]">
      <Header activeView={activeView} onNavigate={handleNavigate} />

      {/* Workspace Utility Bar (Search & Theme toggle live outside header) */}
      <div className="mt-3 border-b border-[var(--border-hairline)] bg-[var(--canvas)]">
        <div className="max-w-6xl mx-auto px-6 h-11 flex items-center justify-between gap-4 text-xs text-[var(--ink-muted)]">
          <div className="truncate">
            סיכום תנ״ך לבגרות (שאלון 2575) · חומש דברים וספר ירמיהו
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-1.5 hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5" />
              <span>חיפוש</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? 'מעבר למצב בהיר' : 'מעבר למצב כהה'}
              className="inline-flex items-center gap-1.5 hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{darkMode ? 'בהיר' : 'כהה'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-10 sm:py-12">
        {activeView === 'overview' && (
          <OverviewView
            masteredIds={masteredIds}
            knownFlashcardIds={knownFlashcardIds}
            onOpenChapter={handleOpenChapter}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'summaries' && (
          <ChapterView
            chapter={activeChapter}
            masteredIds={masteredIds}
            onToggleMastered={handleToggleMastered}
            onSelectChapter={handleOpenChapter}
          />
        )}

        {activeView === 'comparisons' && (
          <ComparisonsView onOpenChapter={handleOpenChapter} />
        )}

        {activeView === 'flashcards' && (
          <FlashcardsView
            knownIds={knownFlashcardIds}
            onToggleKnown={handleToggleKnownCard}
            onResetKnown={() => setKnownFlashcardIds([])}
          />
        )}

        {activeView === 'quiz' && <QuizView onOpenChapter={handleOpenChapter} />}
      </main>

      <footer className="border-t border-[var(--border-hairline)] mt-12 pb-24 md:pb-0">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
          <div>
            מבוסס על קובצי הסיכום לבגרות בתנ״ך (שאלון 2575): חומש דברים וספר ירמיהו (מתוך &ldquo;ללמוד וללמד&rdquo;, מפמ״ר תנ״ך).
          </div>
          <div>ההתקדמות נשמרת מקומית בדפדפן</div>
        </div>
      </footer>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectChapter={handleOpenChapter}
      />
    </div>
  );
}
