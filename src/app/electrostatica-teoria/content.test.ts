import katex from "katex";
import { describe, expect, it } from "vitest";

import { CARDS, ORDER_EXERCISES, PAIR_SETS } from "./content";

const balanced = (s: string) => (s.match(/\$/g)?.length ?? 0) % 2 === 0;

describe("teoría de electrostática", () => {
  it("las tarjetas tienen ids únicos y pasos con contenido", () => {
    expect(new Set(CARDS.map((c) => c.id)).size).toBe(CARDS.length);
    for (const c of CARDS) {
      expect(c.question.length, c.id).toBeGreaterThan(0);
      expect(c.steps.length, c.id).toBeGreaterThan(0);
      for (const s of c.steps) {
        expect(s.tex || s.body, `${c.id}: paso vacío`).toBeTruthy();
      }
    }
  });

  it("los ejercicios de ordenar y emparejar tienen ids únicos y datos", () => {
    const ids = [...ORDER_EXERCISES, ...PAIR_SETS].map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const o of ORDER_EXERCISES) {
      expect(o.items.length, o.id).toBeGreaterThanOrEqual(2);
    }
    for (const p of PAIR_SETS) {
      expect(p.pairs.length, p.id).toBeGreaterThanOrEqual(2);
      expect(new Set(p.pairs.map((x) => x.term)).size, p.id).toBe(
        p.pairs.length,
      );
    }
  });

  it("todo el texto tiene `$` balanceados y todo el TeX compila", () => {
    const texts: string[] = [];
    const tex: string[] = [];
    for (const c of CARDS) {
      texts.push(c.question);
      for (const s of c.steps) {
        texts.push(s.hint, s.body ?? "");
        if (s.tex) tex.push(s.tex);
      }
    }
    for (const o of ORDER_EXERCISES) {
      for (const i of o.items) {
        texts.push(i.why);
        tex.push(i.tex);
      }
    }
    for (const p of PAIR_SETS) {
      for (const x of p.pairs) {
        texts.push(x.meaning);
        tex.push(x.term);
      }
    }
    for (const t of texts) expect(balanced(t), t).toBe(true);
    for (const t of [
      ...tex,
      ...texts.flatMap((x) => x.split("$").filter((_, i) => i % 2 === 1)),
    ]) {
      expect(
        () => katex.renderToString(t, { throwOnError: true }),
        t,
      ).not.toThrow();
    }
  });
});
