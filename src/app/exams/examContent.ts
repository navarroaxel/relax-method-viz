/**
 * Parciales completos: consignas teóricas (T) y prácticas (P) de cada examen,
 * transcriptas de los parciales de la cátedra. Cada examen es una entrada; el
 * enunciado de los P no se transcribe (la matemática no sobrevive a la
 * extracción): se enlaza al ejercicio resuelto que lo cubre.
 */
export interface ExamTheory {
  id: string;
  /** Consigna tal como figura en el parcial. */
  prompt: string;
  /** Tarjeta de teoría (`/exams/<deck>/<topic>`) que responde la consigna. */
  topic?: string;
  /** Aclaración cuando la tarjeta cubre solo parte de la consigna. */
  note?: string;
}

export interface ExamProblem {
  id: string;
  /**
   * Ejercicio resuelto que cubre el problema, cuando no es uno de los que
   * ya nombran este examen en su `source`: de la guía (se enlaza) o de otro
   * parcial (se muestra). Sin esto ni ejercicio propio: «sin resolver».
   */
  ref?: string;
  /** Aclaración sobre la equivalencia con el ejercicio. */
  note?: string;
}

export interface ExamContent {
  theory: ExamTheory[];
  problems: ExamProblem[];
}

const T = (
  id: string,
  prompt: string,
  topic?: string,
  note?: string,
): ExamTheory => ({
  id,
  prompt,
  topic,
  note,
});
const P = (id: string, ref?: string, note?: string): ExamProblem => ({
  id,
  ref,
  note,
});

const POYNTING =
  "Enuncie el teorema de Poynting. Describa conceptualmente cada término del mismo.";
const POSTULADOS_1P =
  "Enuncie los postulados del campo electrostático, y explique brevemente qué información brinda cada uno.";
const ONDA_CONDUCTOR =
  "Describir cómo son los vectores de campo eléctrico y magnético de una onda plana que se propaga en un material conductor. ¿Cuál es la fundamentación física de la diferencia para el caso de propagación en un dieléctrico?";
const FARADAY =
  "Ley de Faraday de la inducción electromagnética: Justifique la existencia de la fem cinética.";
const DESPLAZAMIENTO =
  "Demuestre la necesidad de incluir la corriente de desplazamiento en la ley de Ampère para que los postulados del electromagnetismo sean consistentes con el principio de conservación de la carga.";
const B_ESTACIONARIO =
  "Ecuaciones de campo magnético estacionario B, breve explicación.";
const EQUIPOTENCIALES =
  "¿Qué relación geométrica existe entre las líneas de campo y el potencial? Justifique su respuesta.";
const LAPLACE =
  "Deduzca la ecuación de Laplace para el potencial electrostático. Justifique su respuesta.";

/** Clave: `<1p|2p>/<YYYY-MM-DD>`. */
export const EXAM_CONTENT: Record<string, ExamContent> = {
  // ---------------------------------------------------------------- 1P
  "1p/2026-06-22": {
    theory: [
      T("T1", LAPLACE, "laplace"),
      T("T2", EQUIPOTENCIALES, "equipotenciales"),
    ],
    problems: [P("P1", "g4"), P("P2", "g22"), P("P3", "g10"), P("P4", "g23")],
  },
  "1p/2024-12-09": {
    theory: [
      T("T1", POSTULADOS_1P, "postulados-electrostatica"),
      T(
        "T2",
        "Resuelva la ecuación de continuidad para un medio isótropo, y defina el tiempo de relajación.",
        "continuidad",
      ),
    ],
    problems: [P("P1", "g21"), P("P2", "g10"), P("P3", "g5"), P("P4")],
  },
  "1p/2024-07-08": {
    theory: [
      T(
        "T1",
        "¿Qué relación geométrica existe entre las líneas de campo y el potencial? Justifique su respuesta.",
        "equipotenciales",
      ),
      T(
        "T2",
        "Deduzca la ecuación de Laplace para el potencial electrostático. Justifique su respuesta.",
        "laplace",
      ),
    ],
    problems: [P("P1", "g15"), P("P2", "g4"), P("P3", "g23"), P("P4")],
  },
  "1p/2023-07-10": {
    theory: [
      T(
        "T1",
        "Describir cómo es el comportamiento del campo electrostático en la superficie de separación conductor-espacio libre. Justifique su respuesta",
      ),
      T(
        "T2",
        "Deduzca la Ley de Coulomb a partir de los postulados de electrostática.",
      ),
    ],
    problems: [P("P1"), P("P2", "g10"), P("P3"), P("P4", "g21")],
  },
  "1p/2018-06-04": {
    theory: [
      T("T1", POSTULADOS_1P, "postulados-electrostatica"),
      T(
        "T2",
        "Demostrar la validez del principio de superposición de los efectos en la electrostática",
        "superposicion",
      ),
    ],
    problems: [P("P1"), P("P2"), P("P3"), P("P4")],
  },
  // ---------------------------------------------------------------- 2P
  "2p/2025-10-27": {
    theory: [
      T(
        "T1",
        "Describir el arreglo experimental para determinar el valor de la permeabilidad en el vacío y obtenga la expresión de cálculo del valor representativo y el error absoluto.",
        "permeabilidad",
      ),
      T("T2", FARADAY, "faraday"),
    ],
    problems: [P("P1", "g23"), P("P2", "g52"), P("P3"), P("P4", "g49")],
  },
  "2p/2024-12-16": {
    theory: [
      T("T1", ONDA_CONDUCTOR, "onda-conductor"),
      T("T2", POYNTING, "poynting"),
    ],
    problems: [
      P("P1"),
      P("P2"),
      P("P3", "g37"),
      P(
        "P4",
        "g31",
        "Es el caso particular z = 0 (centro de la espira) del campo en el eje.",
      ),
    ],
  },
  "2p/2023-12-11": {
    theory: [
      T("T1", POYNTING, "poynting"),
      T("T2", DESPLAZAMIENTO, "desplazamiento"),
    ],
    problems: [P("P1"), P("P2"), P("P3", "g37"), P("P4", "g31")],
  },
  "2p/2023-11-13": {
    theory: [
      T("T1", FARADAY, "faraday"),
      T(
        "T2",
        "Demuestre que dos conductores paralelos, rectos e infinitamente largos se repelen al circular por ellos corrientes en la misma dirección y sentido opuesto. Justifique su respuesta.",
        "paralelos",
      ),
    ],
    problems: [
      P("P1"),
      P("P2"),
      P(
        "P3",
        "g18",
        "Este tema se tomaba en el 2P y hoy corresponde al 1P: potencia óhmica (ley de Joule).",
      ),
      P("P4", "g36"),
    ],
  },
  "2p/2021-11-15": {
    theory: [
      T("T1", DESPLAZAMIENTO, "desplazamiento"),
      T("T2", POYNTING, "poynting"),
    ],
    problems: [
      P("P1"),
      P("P2"),
      P("P3", "p-helmholtz", "Mismo problema que el 2P 27/10/2025 (P3)."),
      P("P4", "p-atenuacion", "Mismo problema que el 2P 16/12/2024 (P1)."),
    ],
  },
  "2p/2020-11-16": {
    theory: [
      T("T1", ONDA_CONDUCTOR, "onda-conductor"),
      T("T2", B_ESTACIONARIO),
    ],
    problems: [P("P1"), P("P2", "g36"), P("P3", "g52"), P("P4", "g31")],
  },
  "2p/2017-09-04": {
    theory: [
      T("T1", B_ESTACIONARIO),
      T(
        "T2",
        "Deducir la ecuación de continuidad a partir del principio de conservación de la carga. Luego, utilizarla para demostrar la validez de la ecuación de Laplace para sistemas de corriente estacionaria. Justifique su respuesta.",
        "continuidad",
        "La tarjeta cubre la deducción de la ecuación de continuidad.",
      ),
    ],
    problems: [
      P("P1", "p-espira-fuerza", "Mismo problema que el 2P 16/12/2024 (P2)."),
      P("P2", "g23"),
      P("P3", "g31"),
      P("P4", "g36"),
    ],
  },
};
