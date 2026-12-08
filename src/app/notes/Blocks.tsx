import katex from "katex";
import type { ReactNode } from "react";

import type { Block } from "./types";

const tex = (src: string, display: boolean) =>
  katex.renderToString(src, {
    displayMode: display,
    throwOnError: false,
    strict: "ignore",
  });

/** Texto con matemática en línea entre `$...$` (renderizado en el servidor). */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/\$([^$]+)\$/)
        .map((part, i) =>
          i % 2 === 1 ? (
            <span
              key={i}
              dangerouslySetInnerHTML={{ __html: tex(part, false) }}
            />
          ) : (
            <span key={i}>{part}</span>
          ),
        )}
    </>
  );
}

const BOX: Record<string, { label: string; cls: string }> = {
  def: {
    label: "Definición",
    cls: "border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950/40",
  },
  theorem: {
    label: "Teorema",
    cls: "border-violet-200 bg-violet-50 dark:border-violet-900 dark:bg-violet-950/40",
  },
  example: {
    label: "Ejemplo",
    cls: "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/40",
  },
  note: {
    label: "Nota",
    cls: "border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/40",
  },
};

export function Blocks({ blocks }: { blocks: Block[] }): ReactNode {
  return blocks.map((b, i) => {
    switch (b.t) {
      case "p":
        return (
          <p key={i} className="leading-relaxed">
            <Rich text={b.text} />
          </p>
        );
      case "eq":
        return (
          <div key={i} className="flex items-center gap-3">
            <div
              className="min-w-0 flex-1 overflow-x-auto py-1 text-center"
              dangerouslySetInnerHTML={{ __html: tex(b.tex, true) }}
            />
            {b.num && (
              <span className="shrink-0 text-sm text-zinc-500 dark:text-zinc-400">
                ({b.num})
              </span>
            )}
          </div>
        );
      case "h":
        return (
          <h3
            key={i}
            id={`s-${b.id}`}
            className="mt-2 scroll-mt-14 text-lg font-semibold text-zinc-900 dark:text-zinc-100"
          >
            <span className="mr-2 text-zinc-400 dark:text-zinc-500">
              {b.id}
            </span>
            <Rich text={b.text} />
          </h3>
        );
      case "list": {
        const L = b.ordered ? "ol" : "ul";
        return (
          <L
            key={i}
            className={`space-y-1 pl-6 leading-relaxed ${b.ordered ? "list-decimal" : "list-disc"}`}
          >
            {b.items.map((it, j) => (
              <li key={j}>
                <Rich text={it} />
              </li>
            ))}
          </L>
        );
      }
      case "fig":
        return (
          <figure key={i} className="my-2 flex flex-col items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={b.src}
              alt={`Figura ${b.num}: ${b.caption}`}
              loading="lazy"
              className="h-auto max-h-[28rem] w-auto max-w-full rounded-md bg-white p-2"
            />
            <figcaption className="text-center text-sm text-zinc-600 dark:text-zinc-300">
              <span className="font-medium">Figura {b.num}.</span>{" "}
              <Rich text={b.caption} />
            </figcaption>
          </figure>
        );
      case "table":
        return (
          <div key={i} className="overflow-x-auto">
            <table className="mx-auto border-collapse text-sm">
              {b.caption && (
                <caption className="mb-1 text-zinc-600 dark:text-zinc-300">
                  <Rich text={b.caption} />
                </caption>
              )}
              <thead>
                <tr>
                  {b.head.map((h, j) => (
                    <th
                      key={j}
                      className="border border-zinc-300 px-3 py-1 dark:border-zinc-700"
                    >
                      <Rich text={h} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r, j) => (
                  <tr key={j}>
                    {r.map((c, k) => (
                      <td
                        key={k}
                        className="border border-zinc-300 px-3 py-1 dark:border-zinc-700"
                      >
                        <Rich text={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case "box": {
        const s = BOX[b.kind]!;
        return (
          <aside
            key={i}
            className={`flex flex-col gap-3 rounded-lg border p-4 ${s.cls}`}
          >
            <p className="text-xs font-semibold tracking-wide text-zinc-600 uppercase dark:text-zinc-300">
              {s.label}
              {b.title && (
                <>
                  {" · "}
                  <Rich text={b.title} />
                </>
              )}
            </p>
            <Blocks blocks={b.blocks} />
          </aside>
        );
      }
      case "fn":
        return (
          <p
            key={i}
            className="border-l-2 border-zinc-300 pl-3 text-xs leading-relaxed text-zinc-500 dark:border-zinc-700 dark:text-zinc-400"
          >
            <sup>{b.n}</sup> <Rich text={b.text} />
          </p>
        );
    }
  });
}
