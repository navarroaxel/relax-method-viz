import type { Exercise } from "./exercises";

const ISO_DATES = /\d{4}-\d{2}-\d{2}/g;

/**
 * Fechas de los exámenes que nombra el ejercicio. Un mismo ejercicio puede
 * figurar en varios: «1P 2024-12-09 · P4 / 2023-07-10 · P3».
 */
export const examDates = (e: Exercise): string[] =>
  e.source.match(ISO_DATES) ?? [];

/** «1P · 9/12/2024» a partir de la fecha ISO y el parcial del ejercicio. */
function labelFor(e: Exercise, iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${e.group === "parciales1" ? "1P" : "2P"} · ${Number(d)}/${Number(m)}/${y}`;
}

/**
 * Agrupa por examen: un ejercicio entra en el grupo de cada fecha que nombra.
 * Solo devuelve exámenes con fecha; los más recientes primero.
 */
export function byExam(
  list: Exercise[],
): { label: string; slug: string; items: Exercise[] }[] {
  const out = new Map<
    string,
    { label: string; slug: string; items: Exercise[] }
  >();
  for (const e of list) {
    for (const iso of examDates(e)) {
      const g = out.get(iso) ?? {
        label: labelFor(e, iso),
        slug: iso,
        items: [],
      };
      if (!g.items.includes(e)) g.items.push(e);
      out.set(iso, g);
    }
  }
  return [...out.values()].sort((a, b) => b.slug.localeCompare(a.slug));
}

/** Parcial del ejercicio: «1p» (electrostática) o «2p» (electromagnetismo). */
export const examDeck = (e: Exercise): "1p" | "2p" | undefined =>
  e.group === "parciales1" ? "1p" : e.group === "parciales" ? "2p" : undefined;

/** Página canónica del ejercicio: la del primer examen que nombra. */
export function examHref(e: Exercise): string | undefined {
  const deck = examDeck(e);
  const date = examDates(e)[0];
  return deck && date ? `/exams/${deck}/${date}` : undefined;
}
