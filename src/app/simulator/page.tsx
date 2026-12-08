import type { Metadata } from "next";

import { SimulatorRoot } from "@/components/SimulatorRoot";

export const metadata: Metadata = {
  title: "Simulador — Campo Eléctrico, Método de Relax",
  description:
    "Simulador interactivo 2D y 3D del campo electrostático por el método relax (SOR).",
};

export default function Page() {
  return <SimulatorRoot />;
}
