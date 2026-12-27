export type BookId = 'jeremiah' | 'deuteronomy';

export interface StudyTable {
  id: string;
  title: string;
  subtitle?: string;
  headers: string[];
  rows: string[][];
}

export interface CommentatorPoint {
  name: string;
  topic: string;
  explanation: string;
}

export interface StudySection {
  id: string;
  title: string;
  verses?: string;
  paragraphs: string[];
  bullets?: string[];
  quote?: {
    text: string;
    source: string;
  };
  table?: StudyTable;
  commentators?: CommentatorPoint[];
}

export interface ReviewQuestion {
  id: string;
  question: string;
  answer: string;
  tip?: string;
}

export interface ChapterData {
  id: string;
  book: BookId;
  order: number;
  code: string;
  title: string;
  subtitle: string;
  era: string;
  keyTakeaways: string[];
  keywords: string[];
  sections: StudySection[];
  reviewQuestions: ReviewQuestion[];
}

export interface ComparisonHubItem {
  id: string;
  book: BookId;
  chapterId: string;
  chapterTitle: string;
  table: StudyTable;
}

export interface FlashcardItem {
  id: string;
  book: BookId;
  chapterId: string;
  category: string;
  front: string;
  back: string;
}

export interface QuizQuestionItem {
  id: string;
  book: BookId;
  chapterId: string;
  chapterLabel: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
