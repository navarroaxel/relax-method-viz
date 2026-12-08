import { byExam } from "../ejercicios/examGroups";
import { EXERCISES, type Exercise } from "../ejercicios/exercises";
import { EXAM_CONTENT, type ExamContent } from "./examContent";
import type { DeckId } from "./theory";

export interface ExamPage {
  deck: DeckId;
  /** Fecha ISO del examen (sirve de slug: `/exams/1p/2024-12-09`). */
  slug: string;
  /** «1P · 9/12/2024». */
  label: string;
  /** Ejercicios resueltos que nombran este examen en su `source`. */
  items: Exercise[];
  /** Parcial completo (T + P), si está transcripto. */
  content?: ExamContent;
}

const GROUP_OF: Record<DeckId, Exercise["group"]> = {
  "1p": "parciales1",
  "2p": "parciales",
};

const labelOf = (deck: DeckId, iso: string): string => {
  const [y, m, d] = iso.split("-");
  return `${deck.toUpperCase()} · ${Number(d)}/${Number(m)}/${y}`;
};

function build(deck: DeckId): ExamPage[] {
  const pages = new Map<string, ExamPage>();
  for (const g of byExam(EXERCISES.filter((e) => e.group === GROUP_OF[deck])))
    pages.set(g.slug, { deck, slug: g.slug, label: g.label, items: g.items });
  for (const [key, content] of Object.entries(EXAM_CONTENT)) {
    const [d, slug] = key.split("/") as [DeckId, string];
    if (d !== deck) continue;
    const page = pages.get(slug) ?? {
      deck,
      slug,
      label: labelOf(deck, slug),
      items: [],
    };
    pages.set(slug, { ...page, content });
  }
  // Los más recientes primero.
  return [...pages.values()].sort((a, b) => b.slug.localeCompare(a.slug));
}

export const EXAM_PAGES: Record<DeckId, ExamPage[]> = {
  "1p": build("1p"),
  "2p": build("2p"),
};

export const DATE_SLUG = /^\d{4}-\d{2}-\d{2}$/;

export const getExam = (deck: string, slug: string): ExamPage | undefined =>
  (EXAM_PAGES[deck as DeckId] ?? []).find((x) => x.slug === slug);

/** «P4» del examen `iso` según el `source` del ejercicio («… 2023-07-10 · P3»). */
export function problemOf(e: Exercise, iso: string): string | undefined {
  return new RegExp(`${iso} · (P\\d)`).exec(e.source)?.[1];
}

/** Ejercicio que cubre el problema `p` del examen: el propio o el referido. */
export function exerciseFor(
  exam: ExamPage,
  problemId: string,
  ref?: string,
): Exercise | undefined {
  return (
    exam.items.find((e) => problemOf(e, exam.slug) === problemId) ??
    (ref ? EXERCISES.find((e) => e.id === ref) : undefined)
  );
}
