"use client";

import { useEffect, useMemo, useState } from "react";

import { GitHubLink } from "@/components/GitHubLink";
import { checkAnswer, parseNumber } from "@/lib/teoriaExercises";
import { shuffleSeeded } from "@/lib/teoriaStudy";

import { Rich, Tex } from "../magnetismo-teoria/Tex";
import { EXERCISES, type Exercise, type Params } from "./exercises";
import { ExerciseFigure, SolutionFigure } from "./Figures";

const CARD =
  "rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-900";
const BTN =
  "rounded-md border border-zinc-300 px-3 py-1.5 text-sm text-zinc-700 hover:bg-zinc-100 disabled:opacity-40 dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-800";
const BTN_PRIMARY =
  "rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-40";
const BODY = "text-sm leading-relaxed text-zinc-600 dark:text-zinc-300";

type Group = Exercise["group"];

/** Los de la guía llevan su número: «#32 Autoinductancia…». */
function chipLabel(e: Exercise): string {
  const num =
    e.group === "guia" || e.group === "guia1"
      ? /^g(\d+)$/.exec(e.id)?.[1]
      : undefined;
  return num ? `#${num} ${e.title}` : e.title;
}

/** Dos niveles: de dónde salen los ejercicios y de qué parte de la materia. */
const SECTIONS: {
  id: "guia" | "parciales";
  label: string;
  groups: { id: Group; label: string }[];
}[] = [
  {
    id: "guia",
    label: "Guía de ejercicios",
    groups: [
      { id: "guia1", label: "Electrostática (1 al 24)" },
      { id: "guia", label: "Electromagnetismo (25 en adelante)" },
    ],
  },
  {
    id: "parciales",
    label: "Parciales resueltos",
    groups: [
      { id: "parciales1", label: "1P · Electrostática" },
      { id: "parciales", label: "2P · Electromagnetismo" },
    ],
  },
];
const GROUPS = SECTIONS.flatMap((s) => s.groups);
const sectionOf = (g: Group) =>
  SECTIONS.find((s) => s.groups.some((x) => x.id === g)) ?? SECTIONS[0]!;

/** Parciales: «1P 2024-12-09 · P4 / …» → «1P · 9/12/2024». Guía: sin rótulo. */
function examLabel(e: Exercise): string | undefined {
  const m = /^(\dP) (\d{4})-(\d{2})-(\d{2})/.exec(e.source);
  return m ? `${m[1]} · ${Number(m[4])}/${Number(m[3])}/${m[2]}` : undefined;
}

const isoDate = (e: Exercise) => /\d{4}-\d{2}-\d{2}/.exec(e.source)?.[0] ?? "";

/** Agrupa (conservando el orden) por examen; los más recientes primero. */
function byExam(list: Exercise[]): { label?: string; items: Exercise[] }[] {
  const out: { label?: string; items: Exercise[] }[] = [];
  for (const e of list) {
    const label = examLabel(e);
    const g = out.find((x) => x.label === label);
    if (g) g.items.push(e);
    else out.push({ label, items: [e] });
  }
  return out.some((g) => g.label)
    ? out.sort((a, b) =>
        isoDate(b.items[0]!).localeCompare(isoDate(a.items[0]!)),
      )
    : out;
}

function ExerciseView({ exercise }: { exercise: Exercise }) {
  const [params, setParams] = useState<Params>(exercise.original);
  const [variant, setVariant] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [inputs, setInputs] = useState<string[]>([]);
  const [results, setResults] = useState<boolean[] | null>(null);
  const [revealed, setRevealed] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  const fields = useMemo(() => exercise.fields(params), [exercise, params]);
  const steps = useMemo(() => exercise.steps(params), [exercise, params]);
  const strategyOrder = useMemo(
    () =>
      shuffleSeeded(
        exercise.strategy.options.map((_, i) => i),
        variant * 13 + exercise.id.length + 5,
      ),
    [exercise, variant],
  );

  const allOk = results !== null && results.every(Boolean);

  const newVariant = () => {
    setParams(exercise.vary(Math.random));
    setVariant((v) => v + 1);
    setPicked(null);
    setInputs([]);
    setResults(null);
    setRevealed(0);
    setShowSolution(false);
  };
  const original = () => {
    setParams(exercise.original);
    setVariant(0);
    setPicked(null);
    setInputs([]);
    setResults(null);
    setRevealed(0);
    setShowSolution(false);
  };
  const check = () => {
    setResults(
      fields.map((f, i) =>
        checkAnswer(inputs[i] ?? "", {
          value: f.value,
          alt: f.alt,
          relTol: f.relTol,
          absTol: f.absTol,
        }),
      ),
    );
  };

  return (
    <section className={`${CARD} flex flex-col gap-3`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          {exercise.source}
        </span>
        <div className="flex gap-2">
          <button type="button" className={BTN} onClick={newVariant}>
            Cambiar datos
          </button>
          {variant > 0 && (
            <button type="button" className={BTN} onClick={original}>
              Datos originales
            </button>
          )}
        </div>
      </div>

      <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
        {exercise.title}
      </h2>
      <p className={BODY}>
        <Rich text={exercise.statement(params)} />
      </p>
      <ExerciseFigure id={exercise.id} params={params} />
      {exercise.note && (
        <p className="rounded-md bg-amber-50 p-2 text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          <Rich text={exercise.note} />
        </p>
      )}

      <div className="flex flex-col gap-2 rounded-md border border-zinc-200 p-2 dark:border-zinc-700">
        <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          Antes de calcular: <Rich text={exercise.strategy.prompt} />
        </div>
        {strategyOrder.map((o) => {
          const answered = picked !== null;
          const right = o === 0;
          const style = !answered
            ? "border-zinc-300 hover:bg-zinc-50 dark:border-zinc-600 dark:hover:bg-zinc-800"
            : right
              ? "border-green-400 bg-green-50 dark:border-green-700 dark:bg-green-950/40"
              : o === picked
                ? "border-red-400 bg-red-50 dark:border-red-700 dark:bg-red-950/40"
                : "border-zinc-200 opacity-60 dark:border-zinc-700";
          return (
            <button
              key={o}
              type="button"
              disabled={answered}
              onClick={() => setPicked(o)}
              className={`rounded-md border p-2 text-left text-sm text-zinc-700 dark:text-zinc-200 ${style}`}
            >
              <Rich text={exercise.strategy.options[o] ?? ""} />
            </button>
          );
        })}
        {picked !== null && (
          <p className={BODY}>
            <strong>{picked === 0 ? "¡Correcto! " : "No era esa. "}</strong>
            <Rich text={exercise.strategy.explain} />
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        {fields.map((f, i) => (
          <label
            key={f.label}
            className="flex flex-wrap items-center gap-2 text-sm"
          >
            <span className="min-w-48 text-zinc-700 dark:text-zinc-200">
              <Rich text={f.label} />
            </span>
            <input
              inputMode="text"
              value={inputs[i] ?? ""}
              onChange={(e) => {
                const next = [...inputs];
                next[i] = e.target.value;
                setInputs(next);
                setResults(null);
              }}
              className={`w-36 rounded-md border bg-white px-2 py-1 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 ${
                results === null
                  ? "border-zinc-300 dark:border-zinc-600"
                  : results[i]
                    ? "border-green-500"
                    : "border-red-500"
              }`}
              placeholder="tu resultado"
            />
            <span className="text-zinc-500 dark:text-zinc-400">{f.unit}</span>
            {results !== null &&
              (results[i] ? (
                <span className="text-green-600 dark:text-green-400">✓</span>
              ) : (
                <span className="text-xs text-red-600 dark:text-red-400">
                  {parseNumber(inputs[i] ?? "") === null
                    ? "ingresá un número"
                    : "no coincide"}
                </span>
              ))}
          </label>
        ))}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className={BTN_PRIMARY}
            onClick={check}
            disabled={fields.length === 0}
          >
            Comprobar
          </button>
          <button
            type="button"
            className={BTN}
            onClick={() => setShowSolution((s) => !s)}
          >
            {showSolution ? "Ocultar resolución" : "Ver resolución"}
          </button>
          {allOk && (
            <span className="text-sm font-medium text-green-700 dark:text-green-400">
              ¡Bien resuelto!
            </span>
          )}
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Se acepta un 3 % de diferencia. Podés usar coma decimal o notación
          científica (1e-3).
        </p>
      </div>

      {showSolution && <SolutionFigure id={exercise.id} params={params} />}
      {showSolution && (
        <ol className="flex flex-col gap-2">
          {steps.map((s, i) => {
            const shown = i < revealed;
            return (
              <li
                key={i}
                className={`rounded-md border p-2 ${
                  shown
                    ? "border-zinc-200 dark:border-zinc-700"
                    : "border-dashed border-zinc-300 dark:border-zinc-600"
                }`}
              >
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {i + 1}. <Rich text={s.hint} />
                </div>
                {shown ? (
                  <div className="mt-1 flex flex-col gap-1">
                    {s.tex && <Tex tex={s.tex} block />}
                    {s.body && (
                      <p className={BODY}>
                        <Rich text={s.body} />
                      </p>
                    )}
                  </div>
                ) : i === revealed ? (
                  <button
                    type="button"
                    onClick={() => setRevealed(i + 1)}
                    className="mt-1 text-xs text-blue-700 hover:underline dark:text-blue-400"
                  >
                    Revelar paso
                  </button>
                ) : null}
              </li>
            );
          })}
          {revealed < steps.length && (
            <li>
              <button
                type="button"
                className={BTN}
                onClick={() => setRevealed(steps.length)}
              >
                Revelar todo
              </button>
            </li>
          )}
        </ol>
      )}
    </section>
  );
}

export function EjerciciosPage() {
  const [group, setGroup] = useState<Group>("guia1");
  const list = EXERCISES.filter((e) => e.group === group);
  const [id, setId] = useState(list[0]?.id ?? "");
  const exercise = list.find((e) => e.id === id) ?? list[0];
  const section = sectionOf(group);

  const select = (g: Group, exId?: string) => {
    setGroup(g);
    const first = EXERCISES.find((e) => e.group === g)?.id ?? "";
    const next = EXERCISES.some((e) => e.group === g && e.id === exId)
      ? (exId as string)
      : first;
    setId(next);
    // Enlace compartible: #parciales1 o #parciales1/p3 (sin recargar la página).
    history.replaceState(null, "", `#${g}${next === first ? "" : `/${next}`}`);
  };

  // Deep links: /ejercicios#parciales1 or #parciales1/<id>.
  useEffect(() => {
    const fromHash = () => {
      const [gid, exId] = window.location.hash.slice(1).split("/");
      const g = GROUPS.find((x) => x.id === gid);
      if (!g) return;
      setGroup(g.id);
      const first = EXERCISES.find((e) => e.group === g.id)?.id ?? "";
      setId(
        EXERCISES.some((e) => e.group === g.id && e.id === exId)
          ? (exId as string)
          : first,
      );
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-3 p-4">
      <header className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
            Ejercicios — práctica para el parcial
          </h1>
          <GitHubLink />
        </div>
        <p className={BODY}>
          Problemas de la guía de TdC y de parciales 1P y 2P (solo los
          resueltos). Cambiá los datos para no memorizar la cuenta: resolvelo,
          comprobá el resultado y mirá la resolución paso a paso.
        </p>
      </header>

      <div
        role="tablist"
        aria-label="Origen de los ejercicios"
        className="flex gap-2"
      >
        {SECTIONS.map((sec) => (
          <button
            key={sec.id}
            type="button"
            role="tab"
            aria-selected={section.id === sec.id}
            onClick={() => select(sec.groups[0]!.id)}
            className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${
              section.id === sec.id
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-zinc-300 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-800"
            }`}
          >
            {sec.label}
          </button>
        ))}
      </div>

      <nav className="flex gap-1 border-b border-zinc-200 dark:border-zinc-700">
        {section.groups.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => select(g.id)}
            className={`-mb-px border-b-2 px-3 py-2 text-sm ${
              group === g.id
                ? "border-blue-600 font-medium text-blue-700 dark:text-blue-400"
                : "border-transparent text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            }`}
          >
            {g.label}{" "}
            <span className="text-xs text-zinc-400">
              {EXERCISES.filter((e) => e.group === g.id).length}
            </span>
          </button>
        ))}
      </nav>

      <div className="flex flex-col gap-2">
        {byExam(list).map((grp) => (
          <div
            key={grp.label ?? "all"}
            className="flex flex-wrap items-center gap-1.5"
          >
            {grp.label && (
              <span className="mr-1 w-28 shrink-0 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                {grp.label}
              </span>
            )}
            {grp.items.map((e) => (
              <button
                key={e.id}
                type="button"
                onClick={() => select(group, e.id)}
                className={`rounded-full border px-2.5 py-1 text-xs ${
                  e.id === exercise?.id
                    ? "border-blue-500 bg-blue-50 text-blue-800 dark:bg-blue-950 dark:text-blue-200"
                    : "border-zinc-300 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
                }`}
              >
                {chipLabel(e)}
              </button>
            ))}
          </div>
        ))}
      </div>

      {exercise && <ExerciseView key={exercise.id} exercise={exercise} />}
    </main>
  );
}
