import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Blocks, Rich } from "../Blocks";
import { CHAPTERS, sectionsOf } from "../content";

export const dynamicParams = false;

export function generateStaticParams() {
  return CHAPTERS.map((c) => ({ chapter: c.id }));
}

type Props = { params: Promise<{ chapter: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chapter } = await params;
  const c = CHAPTERS.find((x) => x.id === chapter);
  return {
    title: c
      ? `${c.label ? `${c.label}. ` : ""}${c.title} — Notas de Clase`
      : "Notas",
  };
}

export default async function Page({ params }: Props) {
  const { chapter } = await params;
  const idx = CHAPTERS.findIndex((c) => c.id === chapter);
  const c = CHAPTERS[idx];
  if (!c) notFound();
  const sections = sectionsOf(c.id);
  const prev = CHAPTERS[idx - 1];
  const next = CHAPTERS[idx + 1];
  const toc = sections.filter((s) => s.title);

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 text-zinc-800 dark:text-zinc-200">
      <header>
        <Link
          href="/notes"
          className="text-sm text-blue-700 hover:underline dark:text-blue-300"
        >
          ← Notas de Clase
        </Link>
        {c.label && (
          <p className="mt-3 text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
            {c.label}
          </p>
        )}
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          {c.title}
        </h1>
        {sections[0]?.epigraph && (
          <blockquote className="mt-3 border-l-2 border-zinc-300 pl-3 text-sm text-zinc-600 italic dark:border-zinc-700 dark:text-zinc-300">
            <Rich text={sections[0].epigraph.text} />
            {sections[0].epigraph.author && (
              <footer className="mt-1 not-italic">
                — {sections[0].epigraph.author}
              </footer>
            )}
          </blockquote>
        )}
        {toc.length > 1 && (
          <nav
            aria-label="Secciones"
            className="mt-4 rounded-lg border border-zinc-200 bg-white p-3 text-sm dark:border-zinc-800 dark:bg-zinc-900"
          >
            <ol className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
              {toc.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#s-${s.id}`}
                    className="text-zinc-700 hover:text-blue-700 dark:text-zinc-300 dark:hover:text-blue-300"
                  >
                    <span className="mr-1.5 text-zinc-400 dark:text-zinc-500">
                      {s.id}
                    </span>
                    <Rich text={s.title} />
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
      </header>

      {sections.map((s) => (
        <section key={s.id} className="flex flex-col gap-3">
          {s.title && (
            <h2
              id={`s-${s.id}`}
              className="mt-4 scroll-mt-14 border-b border-zinc-200 pb-1 text-2xl font-semibold text-zinc-900 dark:border-zinc-800 dark:text-zinc-100"
            >
              <span className="mr-2 text-zinc-400 dark:text-zinc-500">
                {s.id}
              </span>
              <Rich text={s.title} />
            </h2>
          )}
          <Blocks blocks={s.blocks} />
        </section>
      ))}

      <nav className="mt-6 flex justify-between gap-4 border-t border-zinc-200 pt-4 text-sm dark:border-zinc-800">
        {prev ? (
          <Link
            href={`/notes/${prev.id}`}
            className="text-blue-700 hover:underline dark:text-blue-300"
          >
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/notes/${next.id}`}
            className="text-right text-blue-700 hover:underline dark:text-blue-300"
          >
            {next.title} →
          </Link>
        )}
      </nav>
    </main>
  );
}
