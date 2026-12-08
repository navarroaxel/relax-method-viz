import { describe, expect, it } from "vitest";

import { examDates, examHref } from "../ejercicios/examGroups";
import { EXERCISES } from "../ejercicios/exercises";
import { EXAM_PAGES } from "./exams";

const partials = EXERCISES.filter(
  (e) => e.group === "parciales" || e.group === "parciales1",
);
const GROUP = { "1p": "parciales1", "2p": "parciales" } as const;

describe("exam pages", () => {
  it("every exercise appears on the page of each exam its source names", () => {
    for (const e of partials) {
      const deck = e.group === "parciales1" ? "1p" : "2p";
      expect(examDates(e).length, e.id).toBeGreaterThan(0);
      for (const iso of examDates(e)) {
        const page = EXAM_PAGES[deck].find((x) => x.slug === iso);
        expect(page?.items.includes(e), `${e.id} @ ${deck}/${iso}`).toBe(true);
      }
    }
  });

  it("pages only hold exercises of their own partial, without duplicates", () => {
    for (const deck of ["1p", "2p"] as const) {
      const slugs = EXAM_PAGES[deck].map((x) => x.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
      expect(slugs).toEqual([...slugs].sort().reverse());
      for (const x of EXAM_PAGES[deck]) {
        expect(new Set(x.items).size).toBe(x.items.length);
        for (const e of x.items) {
          expect(e.group).toBe(GROUP[deck]);
          expect(examDates(e)).toContain(x.slug);
        }
      }
    }
  });

  it("the canonical href of an exercise is one of its exam pages", () => {
    for (const e of partials) {
      const href = examHref(e)!;
      const [, , deck, slug] = href.split("/");
      expect(
        EXAM_PAGES[deck as "1p" | "2p"].some((x) => x.slug === slug),
        e.id,
      ).toBe(true);
    }
  });
});

import { EXAM_CONTENT } from "./examContent";
import { getTopic } from "./theory";

describe("full exam content", () => {
  for (const [key, c] of Object.entries(EXAM_CONTENT)) {
    const [deck, slug] = key.split("/") as ["1p" | "2p", string];
    it(`${key}: exam exists, theory topics exist, guide ids exist`, () => {
      expect(EXAM_PAGES[deck].some((x) => x.slug === slug)).toBe(true);
      for (const t of c.theory)
        expect(getTopic(deck, t.topic), t.id).toBeDefined();
      for (const p of c.problems)
        if (p.guide)
          expect(
            EXERCISES.some((e) => e.id === p.guide),
            p.id,
          ).toBe(true);
    });
  }
});
