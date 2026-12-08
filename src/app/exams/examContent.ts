/**
 * Parcial completo: consignas teóricas (T) y prácticas (P) de cada examen,
 * transcriptas de los parciales. Es opcional por examen: sin entrada, la
 * página muestra solo los problemas resueltos disponibles.
 */
export interface ExamTheory {
  id: string;
  /** Consigna tal como figura en el parcial. */
  prompt: string;
  /** Tarjeta de teoría (`/exams/<deck>/<topic>`) que responde la consigna. */
  topic: string;
}

export interface ExamProblem {
  id: string;
  /**
   * Id de un ejercicio de la guía que resuelve el mismo problema (o un caso
   * particular), cuando el parcial no tiene el suyo propio.
   */
  guide?: string;
  /** Aclaración sobre la equivalencia con el ejercicio de la guía. */
  note?: string;
}

export interface ExamContent {
  theory: ExamTheory[];
  problems: ExamProblem[];
}

/** Clave: `<1p|2p>/<YYYY-MM-DD>`. */
export const EXAM_CONTENT: Record<string, ExamContent> = {
  "2p/2024-12-16": {
    theory: [
      {
        id: "T1",
        prompt:
          "Describir cómo son los vectores de campo eléctrico y magnético de una onda plana que se propaga en un material conductor. ¿Cuál es la fundamentación física de la diferencia para el caso de propagación en un dieléctrico?",
        topic: "onda-conductor",
      },
      {
        id: "T2",
        prompt:
          "Enuncie el teorema de Poynting. Describa conceptualmente cada término del mismo.",
        topic: "poynting",
      },
    ],
    problems: [
      { id: "P1" },
      { id: "P2" },
      { id: "P3", guide: "g37" },
      {
        id: "P4",
        guide: "g31",
        note: "Es el caso particular z = 0 (centro de la espira) del campo en el eje.",
      },
    ],
  },
};
