import { byExam } from "../ejercicios/examGroups";
import { EXERCISES, type Exercise } from "../ejercicios/exercises";
import type { DeckId } from "./theory";

export interface ExamPage {
  deck: DeckId;
  /** Fecha ISO del examen (sirve de slug: `/exams/1p/2024-12-09`). */
  slug: string;
  /** «1P · 9/12/2024». */
  label: string;
  items: Exercise[];
}

const GROUP_OF: Record<DeckId, Exercise["group"]> = {
  "1p": "parciales1",
  "2p": "parciales",
};

export const EXAM_PAGES: Record<DeckId, ExamPage[]> = {
  "1p": build("1p"),
  "2p": build("2p"),
};

function build(deck: DeckId): ExamPage[] {
  return byExam(EXERCISES.filter((e) => e.group === GROUP_OF[deck]))
    .filter((g) => g.slug && g.label)
    .map((g) => ({
      deck,
      slug: g.slug as string,
      label: g.label as string,
      items: g.items,
    }));
}

export const DATE_SLUG = /^\d{4}-\d{2}-\d{2}$/;

export const getExam = (deck: string, slug: string): ExamPage | undefined =>
  (EXAM_PAGES[deck as DeckId] ?? []).find((x) => x.slug === slug);
