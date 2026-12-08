import katex from "katex";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SECTIONS } from "../../../notes/content";
import { Rich } from "../../../notes/Blocks";
import { ExamExercises } from "../../ExamExercises";
import { DATE_SLUG, EXAM_PAGES, getExam } from "../../exams";
import { DECKS, type DeckId, getTopic, noteHref, TOPICS } from "../../theory";

import "katex/dist/katex.min.css";

type Params = Promise<{ deck: string; topic: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return (Object.keys(TOPICS) as DeckId[]).flatMap((deck) => [
    ...TOPICS[deck].map((t) => ({ deck, topic: t.slug })),
    ...EXAM_PAGES[deck].map((x) => ({ deck, topic: x.slug })),
  ]);
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { deck, topic } = await params;
  const exam = getExam(deck, topic);
  if (exam) return { title: `Parcial ${exam.label}` };
  const t = getTopic(deck, topic);
  return t ? { title: `${t.card.title} · Teoría ${DECKS[t.deck].name}` } : {};
}

const tex = (src: string, display = false) =>
  katex.renderToString(src, {
    displayMode: display,
    throwOnError: false,
    strict: "ignore",
  });

const LINK = "text-blue-700 hover:underline dark:text-blue-300";

export default async function TopicPage({ params }: { params: Params }) {
  const { deck, topic } = await params;
  if (DATE_SLUG.test(topic)) return <ExamView deck={deck} slug={topic} />;
  const t = getTopic(deck, topic);
  if (!t) notFound();
  const list = TOPICS[t.deck];
  const i = list.indexOf(t);
  const prev = list[i - 1];
  const next = list[i + 1];
  const d = DECKS[t.deck];

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-5 px-4 py-8">
      <header>
        <p className="text-xs tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
          <Link href="/exams" className="hover:underline">
            Exámenes
          </Link>{" "}
          · Teoría {d.name} · {d.subject}
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
          <Rich text={t.card.question} />
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          <Rich text={t.card.title} />
        </p>
      </header>

      <section aria-labelledby="res">
        <h2 id="res" className="mb-2 text-lg font-semibold">
          Respuesta
        </h2>
        <ol className="flex flex-col gap-3">
          {t.card.steps.map((s, k) => (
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
      </section>

      {t.notes.length > 0 && (
        <aside className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm dark:border-blue-900 dark:bg-blue-950/40">
          <span className="font-medium">
            Para profundizar, este tema corresponde en las notas a:
          </span>
          <ul className="mt-1 flex flex-col gap-0.5">
            {t.notes.map((n) => {
              const s = SECTIONS.find((x) => x.id === n.section);
              return (
                <li key={n.section}>
                  <Link href={noteHref(n.section)} className={LINK}>
                    {n.section} {s ? <Rich text={s.title} /> : null} →
                  </Link>
                </li>
              );
            })}
          </ul>
        </aside>
      )}

      <p className="text-sm">
        ¿Querés practicarlo?{" "}
        <Link href={d.studyHref} className={LINK}>
          Abrir tarjetas, ordenar y emparejar de {d.name} →
        </Link>
      </p>

      <nav className="flex justify-between gap-4 border-t border-zinc-200 pt-4 text-sm dark:border-zinc-800">
        {prev ? (
          <Link href={`/exams/${t.deck}/${prev.slug}`} className={LINK}>
            ← {prev.card.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/exams/${t.deck}/${next.slug}`}
            className={`${LINK} text-right`}
          >
            {next.card.title} →
          </Link>
        )}
      </nav>
    </main>
  );
}

function ExamView({ deck, slug }: { deck: string; slug: string }) {
  const exam = getExam(deck, slug);
  if (!exam) notFound();
  const list = EXAM_PAGES[exam.deck];
  const i = list.indexOf(exam);
  const prev = list[i + 1]; // la lista va del más reciente al más antiguo
  const next = list[i - 1];
  const d = DECKS[exam.deck];
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-5 px-4 py-8">
      <header>
        <p className="text-xs tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
          <Link href="/exams" className="hover:underline">
            Exámenes
          </Link>{" "}
          · Parcial {d.name} · {d.subject}
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
          {exam.label.replace(" · ", " ")}
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          {exam.items.length}{" "}
          {exam.items.length === 1
            ? "problema resuelto"
            : "problemas resueltos"}
          . Cambiá los datos, resolvelo y comprobá el resultado.
        </p>
      </header>

      <ExamExercises ids={exam.items.map((e) => e.id)} />

      <nav className="flex justify-between gap-4 border-t border-zinc-200 pt-4 text-sm dark:border-zinc-800">
        {prev ? (
          <Link href={`/exams/${exam.deck}/${prev.slug}`} className={LINK}>
            ← {prev.label.replace(" · ", " ")}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/exams/${exam.deck}/${next.slug}`}
            className={`${LINK} text-right`}
          >
            {next.label.replace(" · ", " ")} →
          </Link>
        )}
      </nav>
    </main>
  );
}
