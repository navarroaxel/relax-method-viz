"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useLanguage } from "@/contexts/LanguageContext";

interface Item {
  href: string;
  es: string;
  en: string;
}

interface Group {
  es: string;
  en: string;
  items: Item[];
}

const GROUPS: Group[] = [
  {
    es: "",
    en: "",
    items: [
      { href: "/", es: "Inicio", en: "Home" },
      { href: "/simulator", es: "Simulador", en: "Simulator" },
    ],
  },
  {
    es: "Teoría",
    en: "Theory",
    items: [
      {
        href: "/electrostatica-teoria",
        es: "Electrostática",
        en: "Electrostatics",
      },
      {
        href: "/magnetismo-teoria",
        es: "Electromagnetismo",
        en: "Electromagnetism",
      },
    ],
  },
  {
    es: "",
    en: "",
    items: [
      { href: "/notes", es: "Notas de clase", en: "Class notes" },
      { href: "/ejercicios", es: "Ejercicios", en: "Exercises" },
    ],
  },
  {
    es: "",
    en: "",
    items: [
      { href: "/lab1", es: "Lab 1", en: "Lab 1" },
      { href: "/lab2", es: "Lab 2", en: "Lab 2" },
    ],
  },
];

const normalize = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);

/** Barra de navegación común a todas las páginas del sitio. */
export function SiteNav() {
  const { language } = useLanguage();
  const path = normalize(usePathname() ?? "/");

  return (
    <nav
      aria-label={language === "es" ? "Secciones del sitio" : "Site sections"}
      className="sticky top-0 z-20 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90"
    >
      <div className="mx-auto flex max-w-4xl items-center gap-x-5 gap-y-1 overflow-x-auto px-4 py-2 text-sm whitespace-nowrap">
        {GROUPS.map((g, gi) => (
          <div key={gi} className="flex items-center gap-1">
            {g[language] && (
              <span className="mr-1 text-[11px] tracking-wide text-zinc-400 uppercase dark:text-zinc-500">
                {g[language]}
              </span>
            )}
            {g.items.map((it) => {
              const active =
                path === it.href ||
                (it.href !== "/" && path.startsWith(`${it.href}/`));
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-md px-2 py-1 ${
                    active
                      ? "bg-blue-50 font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                  }`}
                >
                  {it[language]}
                </Link>
              );
            })}
          </div>
        ))}
      </div>
    </nav>
  );
}
