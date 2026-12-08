import type { Metadata } from "next";
import Link from "next/link";

import { CHAPTERS, sectionsOf } from "./content";

export const metadata: Metadata = {
  title: "Notas de Clase — Teoría de los Campos",
  description:
    "Electromagnetismo clásico: notas de clase de Teoría de los Campos (UTN FRBA), de Jorge Recchini y Federico Muiño.",
};

export default function Page() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8">
      <header>
        <p className="text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
          Teoría de los Campos · UTN · FRBA
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Electromagnetismo clásico
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-300">
          Notas de Clase (4 de julio de 2023).
        </p>
      </header>
      <ul className="grid gap-3 sm:grid-cols-2">
        {CHAPTERS.map((c) => {
          const sections = sectionsOf(c.id).filter((s) => s.title);
          return (
            <li key={c.id}>
              <Link
                href={`/notes/${c.id}`}
                className="group block h-full rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-blue-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-blue-600"
              >
                {c.label && (
                  <span className="text-xs font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
                    {c.label}
                  </span>
                )}
                <span className="block font-semibold text-zinc-900 group-hover:text-blue-700 dark:text-zinc-100 dark:group-hover:text-blue-300">
                  {c.title}
                </span>
                {sections.length > 1 && (
                  <span className="mt-1 block text-sm text-zinc-600 dark:text-zinc-300">
                    {sections.map((s) => s.title).join(" · ")}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
