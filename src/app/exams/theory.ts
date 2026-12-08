import {
  CARDS as CARDS_1P,
  QUIZ as QUIZ_1P,
} from "../electrostatica-teoria/content";
import {
  CARDS as CARDS_2P,
  QUIZ as QUIZ_2P,
  type Card,
  type QuizQuestion,
} from "../magnetismo-teoria/content";

export type DeckId = "1p" | "2p";

/** Sección de las notas de clase que explica el tema (`/notes/<cap>#s-<id>`). */
export interface NoteRef {
  section: string;
}

export interface Topic {
  deck: DeckId;
  slug: string;
  card: Card;
  questions: QuizQuestion[];
  notes: NoteRef[];
}

export const DECKS: Record<
  DeckId,
  { name: string; subject: string; studyHref: string }
> = {
  "1p": {
    name: "1P",
    subject: "Electrostática",
    studyHref: "/electrostatica-teoria",
  },
  "2p": {
    name: "2P",
    subject: "Electromagnetismo",
    studyHref: "/magnetismo-teoria",
  },
};

/** Tema (id de tarjeta) → secciones de las notas. */
const NOTES: Record<DeckId, Record<string, string[]>> = {
  "1p": {
    "postulados-electrostatica": ["2.1"],
    superposicion: ["2.1"],
    equipotenciales: ["2.2"],
    laplace: ["2.4"],
    continuidad: ["3.3", "3.4"],
  },
  "2p": {
    poynting: ["6.5"],
    desplazamiento: ["6.1"],
    faraday: ["5.2", "5.3"],
    "onda-conductor": ["6.4"],
    paralelos: ["4.7"],
    permeabilidad: ["4.7"],
    postulados: ["1.2", "6.2"],
    "velocidad-luz": ["6.3"],
    continuidad: ["3.3"],
    atenuacion: ["6.4"],
    "factor-medio": ["6.4"],
    "corriente-lineal": ["4.6"],
  },
};

function build(deck: DeckId, cards: Card[], quiz: QuizQuestion[]): Topic[] {
  return cards.map((card) => ({
    deck,
    slug: card.id,
    card,
    questions: quiz.filter((q) => q.cardId === card.id),
    notes: (NOTES[deck][card.id] ?? []).map((section) => ({ section })),
  }));
}

export const TOPICS: Record<DeckId, Topic[]> = {
  "1p": build("1p", CARDS_1P, QUIZ_1P),
  "2p": build("2p", CARDS_2P, QUIZ_2P),
};

export const NOTES_MAP = NOTES;

export const getTopic = (deck: string, slug: string): Topic | undefined =>
  (TOPICS[deck as DeckId] ?? []).find((t) => t.slug === slug);

/** `/notes/2#s-2.1` a partir del id de sección. */
export const noteHref = (section: string): string =>
  `/notes/${section.split(".")[0]}#s-${section}`;
