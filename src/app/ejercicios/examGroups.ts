import type { Exercise } from "./exercises";

/** Parciales: «1P 2024-12-09 · P4 / …» → «1P · 9/12/2024». Guía: sin rótulo. */
export function examLabel(e: Exercise): string | undefined {
  const m = /^(\dP) (\d{4})-(\d{2})-(\d{2})/.exec(e.source);
  return m ? `${m[1]} · ${Number(m[4])}/${Number(m[3])}/${m[2]}` : undefined;
}

const isoDate = (e: Exercise) => /\d{4}-\d{2}-\d{2}/.exec(e.source)?.[0] ?? "";

/** Agrupa (conservando el orden) por examen; los más recientes primero. */
export function byExam(
  list: Exercise[],
): { label?: string; slug?: string; items: Exercise[] }[] {
  const out: { label?: string; slug?: string; items: Exercise[] }[] = [];
  for (const e of list) {
    const label = examLabel(e);
    const g = out.find((x) => x.label === label);
    if (g) g.items.push(e);
    else out.push({ label, slug: isoDate(e) || undefined, items: [e] });
  }
  return out.some((g) => g.label)
    ? out.sort((a, b) =>
        isoDate(b.items[0]!).localeCompare(isoDate(a.items[0]!)),
      )
    : out;
}

/** Parcial del ejercicio: «1p» (electrostática) o «2p» (electromagnetismo). */
export const examDeck = (e: Exercise): "1p" | "2p" | undefined =>
  e.group === "parciales1" ? "1p" : e.group === "parciales" ? "2p" : undefined;

/** Ruta de la página del examen al que pertenece el ejercicio. */
export function examHref(e: Exercise): string | undefined {
  const deck = examDeck(e);
  const date = isoDate(e);
  return deck && date ? `/exams/${deck}/${date}` : undefined;
}
