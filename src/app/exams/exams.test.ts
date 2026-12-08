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
import { exerciseFor, problemOf } from "./exams";
import { getTopic } from "./theory";

describe("full exam content", () => {
  it("has one page per transcribed exam, 4 problems and 2 theory prompts each", () => {
    expect(Object.keys(EXAM_CONTENT).length).toBeGreaterThanOrEqual(12);
    for (const [key, c] of Object.entries(EXAM_CONTENT)) {
      const [deck, slug] = key.split("/") as ["1p" | "2p", string];
      expect(
        EXAM_PAGES[deck].some((x) => x.slug === slug),
        key,
      ).toBe(true);
      expect(
        c.theory.map((t) => t.id),
        key,
      ).toEqual(["T1", "T2"]);
      expect(
        c.problems.map((p) => p.id),
        key,
      ).toEqual(["P1", "P2", "P3", "P4"]);
    }
  });

  it("theory topics and referenced exercises exist", () => {
    for (const [key, c] of Object.entries(EXAM_CONTENT)) {
      const deck = key.split("/")[0] as "1p" | "2p";
      for (const t of c.theory)
        if (t.topic)
          expect(getTopic(deck, t.topic), `${key} ${t.id}`).toBeDefined();
      for (const p of c.problems)
        if (p.ref)
          expect(
            EXERCISES.some((e) => e.id === p.ref),
            `${key} ${p.id}`,
          ).toBe(true);
    }
  });

  it("every exercise that names an exam sits at its own P number there", () => {
    for (const e of partials) {
      for (const iso of examDates(e)) {
        const deck = e.group === "parciales1" ? "1p" : "2p";
        const page = EXAM_PAGES[deck].find((x) => x.slug === iso)!;
        const pid = problemOf(e, iso);
        expect(pid, `${e.id} @ ${iso}`).toBeDefined();
        expect(exerciseFor(page, pid!)?.id, `${e.id} @ ${iso}`).toBe(e.id);
      }
    }
  });
});
