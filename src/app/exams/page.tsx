import type { Metadata } from "next";
import Link from "next/link";

import { Rich } from "../notes/Blocks";
import { EXAM_PAGES, exerciseFor } from "./exams";
import { DECKS, type DeckId, TOPICS } from "./theory";

export const metadata: Metadata = {
  title: "Exámenes",
  description:
    "Material para el 1P y el 2P de Teoría de los Campos: teoría para estudiar y parciales resueltos paso a paso.",
};

const CARD =
  "rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-blue-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-blue-600";

const PARTIALS: { id: string; deck: DeckId }[] = [
  { id: "parciales1", deck: "1p" },
  { id: "parciales", deck: "2p" },
];

/** Temas y problemas del examen, en una línea. */
function summary(x: (typeof EXAM_PAGES)["1p"][number]): string {
  if (!x.content) return x.items.map((e) => e.title).join(" · ");
  const theory = x.content.theory.flatMap((t) => {
    const topic = t.topic
      ? TOPICS[x.deck].find((c) => c.slug === t.topic)
      : undefined;
    return topic ? [topic.card.title] : [];
  });
  const problems = x.content.problems.flatMap((p) => {
    const e = exerciseFor(x, p.id, p.ref);
    return e ? [e.title] : [];
  });
  return [...theory, ...problems].join(" · ");
}

export default function ExamsIndex() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
        Exámenes
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
        Todo lo del parcial en un lugar: la teoría para estudiar y los problemas
        de exámenes anteriores resueltos paso a paso.
      </p>

      {PARTIALS.map((p) => {
        const exams = EXAM_PAGES[p.deck];
        return (
          <section key={p.id} className="mt-8" aria-labelledby={`h-${p.id}`}>
            <h2
              id={`h-${p.id}`}
              className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100"
            >
              {DECKS[p.deck].name} · {DECKS[p.deck].subject}
            </h2>
            <h3 className="mb-2 text-sm font-semibold text-zinc-500 uppercase dark:text-zinc-400">
              Teoría
            </h3>
            <div className="mb-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {TOPICS[p.deck].map((t) => (
                <Link
                  key={t.slug}
                  href={`/exams/${p.deck}/${t.slug}`}
                  className={CARD}
                >
                  <h4 className="font-semibold">{t.card.title}</h4>
                  <p className="mt-1 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-300">
                    <Rich text={t.card.question} />
                  </p>
                </Link>
              ))}
            </div>
            <p className="mb-5 text-sm">
              <Link
                href={DECKS[p.deck].studyHref}
                className="text-blue-700 hover:underline dark:text-blue-300"
              >
                Practicar con tarjetas, ordenar y emparejar →
              </Link>
            </p>
            <h3 className="mb-2 text-sm font-semibold text-zinc-500 uppercase dark:text-zinc-400">
              Parciales resueltos
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {exams.map((x) => {
                return (
                  <Link
                    key={x.slug}
                    href={`/exams/${p.deck}/${x.slug}`}
                    className={CARD}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-xl font-semibold">
                        {x.label.replace(" · ", " ")}
                      </h3>
                      <span className="shrink-0 rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                        {x.content
                          ? `${x.content.theory.length} T · ${x.content.problems.length} P`
                          : `${x.items.length} problemas`}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-3 text-sm text-zinc-600 dark:text-zinc-300">
                      {summary(x)}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Guía de ejercicios
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link href="/ejercicios#guia1" className={CARD}>
            <h3 className="text-xl font-semibold">Guía resuelta</h3>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
              Los problemas de la guía de TdC con datos variables, del 1 al 52.
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}
