import katex from "katex";
import { describe, expect, it } from "vitest";

import { CARDS, ORDER_EXERCISES, PAIR_SETS, QUIZ } from "./content";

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

  it("el quiz referencia tarjetas existentes y tiene 4 opciones distintas", () => {
    const cards = new Set(CARDS.map((c) => c.id));
    expect(new Set(QUIZ.map((q) => q.id)).size).toBe(QUIZ.length);
    for (const q of QUIZ) {
      expect(cards.has(q.cardId), q.id).toBe(true);
      expect(q.options, q.id).toHaveLength(4);
      const keys = q.options.map((o) => o.tex ?? o.text ?? "");
      expect(
        keys.every((k) => k.length > 0),
        q.id,
      ).toBe(true);
      expect(new Set(keys).size, q.id).toBe(4);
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
    for (const q of QUIZ) {
      texts.push(q.prompt, q.explain);
      for (const o of q.options) {
        if (o.tex) tex.push(o.tex);
        else texts.push(o.text ?? "");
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
