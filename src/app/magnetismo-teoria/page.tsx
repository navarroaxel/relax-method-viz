import type { Metadata } from "next";

import { CARDS, ORDER_EXERCISES, PAIR_SETS, QUIZ } from "./content";
import { TeoriaPage } from "./TeoriaPage";

export const metadata: Metadata = {
  title: "Teoría — Parcial de electromagnetismo",
  description:
    "Resumen, tarjetas, deducciones para ordenar y ejercicios de emparejar para memorizar los postulados del electromagnetismo.",
};

export default function Page() {
  return (
    <TeoriaPage
      deck={{
        title: "Teoría — Parcial de electromagnetismo",
        intro:
          "Estudio activo de los postulados, teoremas y deducciones de la cátedra Teoría de los Campos (TdC 2P).",
        cards: CARDS,
        quiz: QUIZ,
        orders: ORDER_EXERCISES,
        pairSets: PAIR_SETS,
        storageKey: "relax-viz:teoria-boxes",
        siblingHref: "/electrostatica-teoria",
        siblingLabel: "Teoría de electrostática (TdC 1P) →",
      }}
    />
  );
}
