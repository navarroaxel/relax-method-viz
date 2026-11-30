import type { Metadata } from "next";

import { TeoriaPage } from "../magnetismo-teoria/TeoriaPage";
import { CARDS, ORDER_EXERCISES, PAIR_SETS } from "./content";

export const metadata: Metadata = {
  title: "Teoría de electrostática — repaso para el parcial",
  description:
    "Resumen, tarjetas, deducciones para ordenar y ejercicios de emparejar para memorizar los postulados del campo electrostático.",
};

export default function Page() {
  return (
    <TeoriaPage
      deck={{
        title: "Teoría de electrostática — repaso para el parcial",
        intro:
          "Estudio activo de los postulados y deducciones de electrostática de la cátedra Teoría de los Campos (TdC 1P).",
        cards: CARDS,
        quiz: [],
        orders: ORDER_EXERCISES,
        pairSets: PAIR_SETS,
        storageKey: "relax-viz:teoria1p-boxes",
        siblingHref: "/magnetismo-teoria",
        siblingLabel: "Teoría de magnetismo (TdC 2P) →",
      }}
    />
  );
}
