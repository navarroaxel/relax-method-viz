import type { Chapter, Section } from "../types";
import { PART_1 } from "./part1";
import { PART_2 } from "./part2";
import { PART_3 } from "./part3";
import { PART_4 } from "./part4";
import { PART_5 } from "./part5";
import { PART_6 } from "./part6";

export const CHAPTERS: Chapter[] = [
  { id: "1", label: "Capítulo 1", title: "Definiciones" },
  { id: "2", label: "Capítulo 2", title: "El campo eléctrico" },
  { id: "3", label: "Capítulo 3", title: "La corriente eléctrica" },
  { id: "4", label: "Capítulo 4", title: "El campo magnético" },
  { id: "5", label: "Capítulo 5", title: "Campos variables en el tiempo" },
  { id: "6", label: "Capítulo 6", title: "Ecuaciones de Maxwell" },
  { id: "7", label: "Capítulo 7", title: "Teoría de la relatividad" },
  { id: "a", label: "Apéndice A", title: "Resumen de análisis vectorial" },
];

/** Cada parte la transcribe por separado; se concatenan en orden de lectura. */
export const PARTS: Record<string, Section[]> = {
  part1: PART_1,
  part2: PART_2,
  part3: PART_3,
  part4: PART_4,
  part5: PART_5,
  part6: PART_6,
};

export const SECTIONS: Section[] = Object.values(PARTS).flat();

export const sectionsOf = (chapterId: string): Section[] =>
  SECTIONS.filter((s) => s.chapter === chapterId);
