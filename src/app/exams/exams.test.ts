import { describe, expect, it } from "vitest";

import { examHref } from "../ejercicios/examGroups";
import { EXERCISES } from "../ejercicios/exercises";
import { EXAM_PAGES } from "./exams";

describe("exam pages", () => {
  it("every solved exam exercise appears in exactly one exam page", () => {
    const partials = EXERCISES.filter(
      (e) => e.group === "parciales" || e.group === "parciales1",
    );
    const listed = [...EXAM_PAGES["1p"], ...EXAM_PAGES["2p"]].flatMap((x) =>
      x.items.map((e) => e.id),
    );
    expect(listed.sort()).toEqual(partials.map((e) => e.id).sort());
  });

  it("slugs are unique per deck and match examHref", () => {
    for (const deck of ["1p", "2p"] as const) {
      const slugs = EXAM_PAGES[deck].map((x) => x.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
      for (const x of EXAM_PAGES[deck])
        for (const e of x.items)
          expect(examHref(e)).toBe(`/exams/${deck}/${x.slug}`);
    }
  });
});
