import katex from "katex";

import { Rich } from "../notes/Blocks";
import type { Card } from "../magnetismo-teoria/content";

import "katex/dist/katex.min.css";

export const tex = (src: string, display = false) =>
  katex.renderToString(src, {
    displayMode: display,
    throwOnError: false,
    strict: "ignore",
  });

/** Los pasos de una tarjeta de teoría, como respuesta ya resuelta. */
export function TheoryAnswer({ card }: { card: Card }) {
  return (
    <ol className="flex flex-col gap-3">
      {card.steps.map((s, k) => (
        <li
          key={k}
          className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900"
        >
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            {k + 1}. <Rich text={s.hint} />
          </p>
          {s.body && (
            <p className="mt-1">
              <Rich text={s.body} />
            </p>
          )}
          {s.tex && (
            <div
              className="mt-1 overflow-x-auto text-center"
              dangerouslySetInnerHTML={{ __html: tex(s.tex, true) }}
            />
          )}
        </li>
      ))}
    </ol>
  );
}
