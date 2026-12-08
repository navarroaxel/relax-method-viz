/**
 * Esquema de las "Notas de Clase" (Recchini · Muiño, 2023) transcriptas
 * desde `notas.pdf`. Todo es serializable: las páginas son server components.
 *
 * Texto: prosa en español con matemática en línea entre `$...$` (KaTeX).
 * Los `$` deben estar balanceados; no se admite `$$` (usar un bloque `eq`).
 */
export type Block =
  /** Párrafo. */
  | { t: "p"; text: string }
  /** Ecuación en display. `tex` puede usar `aligned`, `cases`, etc.
   *  `num` es el número impreso a la derecha, p. ej. "2.14". */
  | { t: "eq"; tex: string; num?: string }
  /** Subsección (p. ej. id "2.1.1", text "Campo de la carga puntual…"). */
  | { t: "h"; id: string; text: string }
  | { t: "list"; items: string[]; ordered?: boolean }
  /** Figura recortada del PDF, guardada en `public/notes/fig/`. */
  | { t: "fig"; src: string; num: string; caption: string }
  | { t: "table"; head: string[]; rows: string[][]; caption?: string }
  /** Recuadro destacado (definición, ejemplo, nota…) con bloques anidados. */
  | {
      t: "box";
      kind: "def" | "note" | "example" | "theorem";
      title?: string;
      blocks: Block[];
    }
  /** Nota al pie; va justo después del párrafo que la cita (marca `$^{n}$`). */
  | { t: "fn"; n: number; text: string };

export interface Section {
  /** "2.5", "A.2"; "2.0" para el texto previo a la 2.1. */
  id: string;
  /** Id del capítulo: "1".."7" | "a". */
  chapter: string;
  /** Título sin numeración. Vacío => no se dibuja encabezado. */
  title: string;
  /** Epígrafe del capítulo (solo en su primera sección). */
  epigraph?: { text: string; author?: string };
  blocks: Block[];
}

export interface Chapter {
  id: string;
  /** "Capítulo 2", "Apéndice A". */
  label: string;
  title: string;
}
