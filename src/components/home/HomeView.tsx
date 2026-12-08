"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { GitHubLink } from "@/components/GitHubLink";
import { SettingsPanel } from "@/components/SettingsPanel";
import { useLanguage, type TranslationKey } from "@/contexts/LanguageContext";

interface Entry {
  href: string;
  title: TranslationKey;
  desc?: TranslationKey;
}

interface Section {
  id: string;
  heading: TranslationKey;
  desc: TranslationKey;
  entries: Entry[];
}

const SECTIONS: Section[] = [
  {
    id: "theory",
    heading: "home.theory.heading",
    desc: "home.theory.desc",
    entries: [
      {
        href: "/electrostatica-teoria",
        title: "home.theory.es",
        desc: "home.theory.es_desc",
      },
      {
        href: "/magnetismo-teoria",
        title: "home.theory.em",
        desc: "home.theory.em_desc",
      },
    ],
  },
  {
    id: "exercises",
    heading: "home.ex.heading",
    desc: "home.ex.desc",
    entries: [
      {
        href: "/ejercicios#parciales1",
        title: "home.ex.p1",
        desc: "home.ex.p1_desc",
      },
      {
        href: "/ejercicios#parciales",
        title: "home.ex.p2",
        desc: "home.ex.p2_desc",
      },
    ],
  },
  {
    id: "labs",
    heading: "home.labs.heading",
    desc: "home.labs.desc",
    entries: [
      { href: "/lab1", title: "home.labs.lab1", desc: "home.labs.lab1_desc" },
      { href: "/lab2", title: "home.labs.lab2", desc: "home.labs.lab2_desc" },
    ],
  },
  {
    id: "notes",
    heading: "home.notes.heading",
    desc: "home.notes.desc",
    entries: [
      {
        href: "/notes",
        title: "home.notes.link",
        desc: "home.notes.link_desc",
      },
    ],
  },
];

const card =
  "group block rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-blue-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-blue-600";

interface HomeViewProps {
  /** Solved theory questions (1P + 2P quizzes). */
  theoryCount: number;
  /** Solved exercises across every group. */
  exerciseCount: number;
}

export function HomeView({ theoryCount, exerciseCount }: HomeViewProps) {
  const { t } = useLanguage();
  const router = useRouter();

  // Shared simulator links used to live at "/?mode=…"; forward them.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("mode")) {
      router.replace(`/simulator${window.location.search}`);
    }
  }, [router]);

  const stats: [string, string][] = [
    [String(theoryCount), t("home.stat_theory")],
    [String(exerciseCount), t("home.stat_exercises")],
    ["2", t("home.stat_labs")],
  ];

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-4 py-8">
      <section>
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
            {t("home.eyebrow")}
          </p>
          <div className="flex items-center gap-2">
            <GitHubLink />
            <SettingsPanel />
          </div>
        </div>
        <h1 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-100">
          {t("home.title")}
        </h1>
        <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-300">
          {t("home.intro")}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/simulator"
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            {t("home.cta_sim")} →
          </Link>
          <Link
            href="/ejercicios#guia1"
            className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            {t("home.cta_study")}
          </Link>
        </div>
        <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
          {stats.map(([value, label]) => (
            <div key={label} className="flex items-baseline gap-2">
              <dt className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                {value}
              </dt>
              <dd className="text-sm text-zinc-500 dark:text-zinc-400">
                {label}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="home-sim">
        <Link
          href="/simulator"
          className="flex flex-col gap-1 rounded-xl border border-blue-200 bg-blue-50 p-5 transition-colors hover:bg-blue-100 sm:flex-row sm:items-center sm:justify-between sm:gap-6 dark:border-blue-900 dark:bg-blue-950/40 dark:hover:bg-blue-950"
        >
          <div>
            <h2
              id="home-sim"
              className="text-lg font-semibold text-blue-800 dark:text-blue-200"
            >
              {t("home.sim.heading")}
            </h2>
            <p className="mt-1 text-sm text-blue-900/80 dark:text-blue-100/70">
              {t("home.sim.desc")}
            </p>
          </div>
          <span className="shrink-0 text-sm font-medium text-blue-700 dark:text-blue-300">
            {t("home.open")} →
          </span>
        </Link>
      </section>

      {SECTIONS.map((s) => (
        <section key={s.id} aria-labelledby={`home-${s.id}`}>
          <h2
            id={`home-${s.id}`}
            className="text-sm font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400"
          >
            {t(s.heading)}
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            {t(s.desc)}
          </p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {s.entries.map((e) => (
              <li key={e.href}>
                <Link href={e.href} className={card}>
                  <span className="font-semibold text-zinc-900 group-hover:text-blue-700 dark:text-zinc-100 dark:group-hover:text-blue-300">
                    {t(e.title)}
                  </span>
                  {e.desc && (
                    <span className="mt-1 block text-sm text-zinc-600 dark:text-zinc-300">
                      {t(e.desc)}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
