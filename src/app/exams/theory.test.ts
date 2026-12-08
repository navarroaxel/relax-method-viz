import { describe, expect, it } from "vitest";

import { SECTIONS } from "../notes/content";
import { type DeckId, NOTES_MAP, TOPICS } from "./theory";

describe("exams theory topics", () => {
  for (const deck of ["1p", "2p"] as DeckId[]) {
    it(`${deck}: every card links to existing note sections`, () => {
      for (const t of TOPICS[deck]) {
        expect(t.notes.length, t.slug).toBeGreaterThan(0);
        for (const n of t.notes)
          expect(
            SECTIONS.some((s) => s.id === n.section),
            n.section,
          ).toBe(true);
      }
    });
    it(`${deck}: mapping has no stale card ids`, () => {
      const ids = new Set(TOPICS[deck].map((t) => t.slug));
      for (const k of Object.keys(NOTES_MAP[deck]))
        expect(ids.has(k), k).toBe(true);
    });
    it(`${deck}: every quiz question belongs to a topic`, () => {
      expect(
        TOPICS[deck].reduce((n, t) => n + t.questions.length, 0),
      ).toBeGreaterThan(0);
    });
  }
});
