import { useState, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowLeft,
  RotateCcw,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/practice';
import type { QuizQuestionItem } from '../types/study';

interface QuizViewProps {
  onOpenChapter: (chapterId: string) => void;
}

type BookScope = 'all' | 'jeremiah' | 'deuteronomy';
type QuizStage = 'setup' | 'running' | 'summary';

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function QuizView({ onOpenChapter }: QuizViewProps) {
  const [scope, setScope] = useState<BookScope>('all');
  const [questionLimit, setQuestionLimit] = useState<number>(12);
  const [stage, setStage] = useState<QuizStage>('setup');
  const [questions, setQuestions] = useState<QuizQuestionItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const availablePool = useMemo(() => {
    return QUIZ_QUESTIONS.filter((q) => scope === 'all' || q.book === scope);
  }, [scope]);

  const startQuiz = (customList?: QuizQuestionItem[]) => {
    const source = customList ?? shuffleArray(availablePool).slice(0, questionLimit);
    setQuestions(source);
    setCurrentIdx(0);
    setSelectedOption(null);
    setAnswers({});
    setStage('running');
  };

  const handleSelectOption = (optIdx: number) => {
    if (selectedOption !== null) return;
    const current = questions[currentIdx];
    setSelectedOption(optIdx);
    setAnswers((prev) => ({ ...prev, [current.id]: optIdx }));
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      setStage('summary');
    }
  };

  const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const wrongQuestions = questions.filter((q) => answers[q.id] !== q.correctIndex);
  const scorePct =
    questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

  if (stage === 'setup') {
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="space-y-2 pb-6 border-b border-[var(--border-hairline)]">
          <div className="text-xs text-[var(--ink-muted)] tabular-nums">
            מאגר שאלות: {QUIZ_QUESTIONS.length} שאלות רב-ברירה מנומקות
          </div>
          <h1 className="font-serif-he text-3xl sm:text-4xl font-bold text-[var(--ink)]">
            בוחן תרגול למבחן
          </h1>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
            בחרו את תחום הלימוד ואת אורך הבוחן. לאחר כל תשובה יוצג הסבר קצר ומדויק
            מתוך חומר הלימוד.
          </p>
        </div>

        <div className="p-6 sm:p-8 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] space-y-7">
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-[var(--ink)]">
              תחום התרגול
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'all', label: 'הכל יחד' },
                  { id: 'deuteronomy', label: 'חומש דברים' },
                  { id: 'jeremiah', label: 'ספר ירמיהו' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setScope(opt.id)}
                  className={`py-2.5 px-3 rounded-md text-sm font-medium border transition-colors cursor-pointer ${
                    scope === opt.id
                      ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]'
                      : 'bg-[var(--canvas)] border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-semibold text-[var(--ink)]">
              מספר שאלות ({Math.min(questionLimit, availablePool.length)} מתוך{' '}
              {availablePool.length} זמינות)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[8, 12, 24].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setQuestionLimit(num)}
                  className={`py-2.5 px-3 rounded-md text-sm font-medium border transition-colors tabular-nums cursor-pointer ${
                    questionLimit === num
                      ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]'
                      : 'bg-[var(--canvas)] border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {num === 24 ? 'כל המאגר' : `${num} שאלות`}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => startQuiz()}
            className="w-full py-3 rounded-md bg-[var(--accent)] text-white dark:text-[#0F141A] text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
          >
            התחלת הבוחן
          </button>
        </div>
      </div>
    );
  }

  if (stage === 'running') {
    const q = questions[currentIdx];
    const progress = ((currentIdx + 1) / questions.length) * 100;
    const hasAnswered = selectedOption !== null;
    const isCorrect = selectedOption === q.correctIndex;

    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-[var(--ink-muted)] tabular-nums">
            <span>
              שאלה {currentIdx + 1} מתוך {questions.length} · {q.chapterLabel}
            </span>
            <button
              type="button"
              onClick={() => setStage('setup')}
              className="hover:text-[var(--ink)] underline cursor-pointer"
            >
              יציאה להגדרות
            </button>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[var(--surface-subtle)] overflow-hidden">
            <div
              className="h-full bg-[var(--accent)] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="p-6 sm:p-8 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] space-y-6">
          <h2 className="font-serif-he text-2xl font-bold leading-snug text-[var(--ink)]">
            {q.question}
          </h2>

          <div className="space-y-2.5">
            {q.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isRightOption = idx === q.correctIndex;

              let styleClass =
                'border-[var(--border-hairline)] bg-[var(--canvas)] text-[var(--ink)] hover:bg-[var(--surface-subtle)]';

              if (hasAnswered) {
                if (isRightOption) {
                  styleClass =
                    'border-emerald-600 dark:border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 text-[var(--ink)]';
                } else if (isSelected && !isRightOption) {
                  styleClass =
                    'border-rose-600 dark:border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-[var(--ink)]';
                } else {
                  styleClass =
                    'border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink-muted)] opacity-70';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  disabled={hasAnswered}
                  className={`w-full text-right p-4 rounded-lg border text-sm sm:text-[15px] leading-relaxed flex items-start justify-between gap-3 transition-colors ${
                    hasAnswered ? 'cursor-default' : 'cursor-pointer'
                  } ${styleClass}`}
                >
                  <span>{opt}</span>
                  {hasAnswered && isRightOption && (
                    <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-700 dark:text-emerald-400 mt-0.5" />
                  )}
                  {hasAnswered && isSelected && !isRightOption && (
                    <XCircle className="w-5 h-5 shrink-0 text-rose-700 dark:text-rose-400 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {hasAnswered && (
            <div className="p-4 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)] space-y-2">
              <div className="text-sm font-semibold text-[var(--ink)] flex items-center gap-2">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                    <span>תשובה נכונה</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-700 dark:text-rose-400" />
                    <span>לא מדויק — כדאי לזכור:</span>
                  </>
                )}
              </div>
              <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                {q.explanation}
              </p>
              <button
                type="button"
                onClick={() => onOpenChapter(q.chapterId)}
                className="text-xs font-medium text-[var(--accent)] hover:underline cursor-pointer pt-1"
              >
                לחזרה לסיכום של {q.chapterLabel}
              </button>
            </div>
          )}

          {hasAnswered && (
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[var(--accent)] text-white dark:text-[#0F141A] text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
              >
                <span>
                  {currentIdx + 1 < questions.length ? 'לשאלה הבאה' : 'סיום וצפייה בתוצאה'}
                </span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="p-8 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] text-center space-y-4">
        <div className="text-xs text-[var(--ink-muted)]">סיכום הבוחן</div>
        <div className="font-serif-he text-5xl font-bold text-[var(--ink)] tabular-nums">
          {scorePct}%
        </div>
        <p className="text-sm text-[var(--ink-muted)] tabular-nums">
          עניתם נכון על {correctCount} מתוך {questions.length} שאלות.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          {wrongQuestions.length > 0 && (
            <button
              type="button"
              onClick={() => startQuiz(wrongQuestions)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[var(--accent)] text-white dark:text-[#0F141A] text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>תרגול {wrongQuestions.length} השאלות שטעיתם בהן</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setStage('setup')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--canvas)] text-[var(--ink)] text-sm font-medium hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
          >
            בוחן חדש
          </button>
        </div>
      </div>

      {wrongQuestions.length > 0 && (
        <div className="space-y-4">
          <h2 className="font-serif-he text-2xl font-bold text-[var(--ink)]">
            שאלות שכדאי לעבור עליהן שוב
          </h2>
          <div className="space-y-3">
            {wrongQuestions.map((q) => (
              <div
                key={q.id}
                className="p-5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] space-y-2"
              >
                <div className="text-xs text-[var(--ink-muted)]">{q.chapterLabel}</div>
                <div className="font-medium text-[var(--ink)]">{q.question}</div>
                <div className="text-sm text-emerald-700 dark:text-emerald-400">
                  התשובה הנכונה: {q.options[q.correctIndex]}
                </div>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                  {q.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
