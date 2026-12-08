import { existsSync } from "node:fs";
import { join } from "node:path";

import katex from "katex";
import { describe, expect, it } from "vitest";

import { CHAPTERS, PARTS, SECTIONS } from "./content";
import type { Block } from "./types";

const balanced = (s: string) => (s.match(/\$/g)?.length ?? 0) % 2 === 0;

/** Recorre bloques (incluidos los anidados en recuadros). */
function* walk(blocks: Block[]): Generator<Block> {
  for (const b of blocks) {
    yield b;
    if (b.t === "box") yield* walk(b.blocks);
  }
}

function strings(b: Block): string[] {
  switch (b.t) {
    case "p":
    case "fn":
      return [b.text];
    case "h":
      return [b.text];
    case "list":
      return b.items;
    case "fig":
      return [b.caption];
    case "table":
      return [...b.head, ...b.rows.flat(), b.caption ?? ""];
    case "box":
      return [b.title ?? ""];
    default:
      return [];
  }
}

describe.each(Object.entries(PARTS))("notas — %s", (_name, sections) => {
  it("las secciones apuntan a capítulos existentes", () => {
    const chapters = new Set(CHAPTERS.map((c) => c.id));
    for (const s of sections) expect(chapters.has(s.chapter), s.id).toBe(true);
  });

  it("todo el texto tiene `$` balanceados", () => {
    for (const s of sections) {
      const texts = [s.title, s.epigraph?.text ?? ""];
      for (const b of walk(s.blocks)) texts.push(...strings(b));
      for (const t of texts) expect(balanced(t), `${s.id}: ${t}`).toBe(true);
    }
  });

  it("todo el TeX compila (sin errores de KaTeX)", () => {
    for (const s of sections) {
      for (const b of walk(s.blocks)) {
        if (b.t === "eq") {
          expect(
            () =>
              katex.renderToString(b.tex, {
                displayMode: true,
                throwOnError: true,
                strict: "ignore",
              }),
            `${s.id}: ${b.tex}`,
          ).not.toThrow();
        }
        for (const t of strings(b)) {
          t.split(/\$([^$]+)\$/).forEach((part, i) => {
            if (i % 2 === 1) {
              expect(
                () =>
                  katex.renderToString(part, {
                    throwOnError: true,
                    strict: "ignore",
                  }),
                `${s.id}: ${part}`,
              ).not.toThrow();
            }
          });
        }
      }
    }
  });

  it("las figuras existen en public/ y los bloques no están vacíos", () => {
    for (const s of sections) {
      expect(s.blocks.length, s.id).toBeGreaterThan(0);
      for (const b of walk(s.blocks)) {
        if (b.t === "fig") {
          expect(b.src.startsWith("/notes/fig/"), b.src).toBe(true);
          expect(b.src.endsWith(".svg"), b.src).toBe(true);
          expect(existsSync(join("public", b.src)), b.src).toBe(true);
        }
        if (b.t === "eq") expect(b.tex.trim().length).toBeGreaterThan(0);
      }
    }
  });
});

describe("notas — global", () => {
  it("los ids de sección y de subsección son únicos", () => {
    const ids = SECTIONS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    const hs = SECTIONS.flatMap((s) =>
      [...walk(s.blocks)]
        .filter((b) => b.t === "h")
        .map((b) => (b as { id: string }).id),
    );
    expect(new Set(hs).size).toBe(hs.length);
  });
});
