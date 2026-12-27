import type { ChapterData, ComparisonHubItem } from '../types/study';
import { JEREMIAH_CHAPTERS } from './jeremiah';
import { DEUTERONOMY_CHAPTERS } from './deuteronomy';

export const ALL_CHAPTERS: ChapterData[] = [
  ...DEUTERONOMY_CHAPTERS,
  ...JEREMIAH_CHAPTERS,
];

export const COMPARISON_HUB_ITEMS: ComparisonHubItem[] = ALL_CHAPTERS.flatMap(
  (chapter) =>
    chapter.sections
      .filter((section) => Boolean(section.table))
      .map((section) => ({
        id: `hub-${section.table!.id}`,
        book: chapter.book,
        chapterId: chapter.id,
        chapterTitle: `${chapter.code} — ${chapter.title}`,
        table: section.table!,
      }))
);

export function getChapterById(id: string): ChapterData | undefined {
  return ALL_CHAPTERS.find((c) => c.id === id);
}
