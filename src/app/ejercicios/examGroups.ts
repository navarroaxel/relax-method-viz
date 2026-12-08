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
): { label?: string; items: Exercise[] }[] {
  const out: { label?: string; items: Exercise[] }[] = [];
  for (const e of list) {
    const label = examLabel(e);
    const g = out.find((x) => x.label === label);
    if (g) g.items.push(e);
    else out.push({ label, items: [e] });
  }
  return out.some((g) => g.label)
    ? out.sort((a, b) =>
        isoDate(b.items[0]!).localeCompare(isoDate(a.items[0]!)),
      )
    : out;
}
