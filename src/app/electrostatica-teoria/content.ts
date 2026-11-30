/** Contenido del apunte de TdC 1P (electrostática). Texto con `$...$` = matemática en línea. */

import type {
  Card,
  OrderExercise,
  PairSet,
} from "../magnetismo-teoria/content";

const r = String.raw;

export const CARDS: Card[] = [
  {
    id: "postulados-electrostatica",
    title: "Postulados del campo electrostático",
    question:
      "Enuncie los postulados del campo electrostático, y explique brevemente qué información brinda cada uno.",
    steps: [
      {
        hint: "Primer postulado: ley de Gauss (divergencia)",
        tex: r`\nabla\cdot\vec E=\frac{\rho_v}{\varepsilon_0}\;\Rightarrow\;\oint_{S}\vec E\cdot d\vec s=\frac{Q_e}{\varepsilon_0}`,
        body: "Las cargas son las fuentes del campo electrostático. El flujo de $\\vec E$ a través de una superficie cerrada $S$ es proporcional a la carga encerrada $Q_e$.",
      },
      {
        hint: "Segundo postulado: campo conservativo (rotacional)",
        tex: r`\nabla\times\vec E=0\;\Rightarrow\;\oint_{C}\vec E\cdot d\vec l=0`,
        body: 'El campo electrostático es irrotacional: la circulación de $\\vec E$ a lo largo de cualquier trayectoria cerrada es cero. Informa que el campo no tiene componente "rotante", lo que garantiza que el trabajo realizado por $\\vec E$ al mover una carga entre dos puntos es independiente del camino.',
      },
      {
        hint: "Qué permite el segundo postulado",
        tex: r`\vec E=-\nabla V`,
        body: "Como $\\vec E$ es irrotacional, existe el potencial eléctrico $V$, una función escalar de la que se obtiene el campo mediante el gradiente.",
      },
      {
        hint: "Consecuencia de los dos postulados juntos",
        tex: r`\nabla^2V=-\frac{\rho_v}{\varepsilon}`,
        body: "Sustituyendo $\\vec E=-\\nabla V$ en la ley de Gauss se obtiene la ecuación de Poisson.",
      },
      {
        hint: "Regiones sin carga",
        tex: r`\rho_v=0\;\Rightarrow\;\nabla^2V=0`,
        body: "En regiones sin carga la ecuación de Poisson se reduce a la ecuación de Laplace.",
      },
    ],
  },
  {
    id: "superposicion",
    title: "Principio de superposición",
    question:
      "Demostrar la validez del principio de superposición de los efectos en la electrostática.",
    steps: [
      {
        hint: "Punto de partida: ecuación de Poisson",
        tex: r`\nabla^2V=-\frac{\rho}{\varepsilon_0}`,
        body: "En regiones sin carga ($\\rho=0$) se reduce a la ecuación de Laplace: $\\nabla^2V=0$.",
      },
      {
        hint: "Linealidad del laplaciano",
        tex: r`\nabla^2(\alpha f+\beta g)=\alpha\nabla^2f+\beta\nabla^2g`,
        body: "Es la propiedad matemática en la que se apoya toda la demostración.",
      },
      {
        hint: "Dos distribuciones de carga",
        tex: r`\nabla^2V_1=-\frac{\rho_1}{\varepsilon_0}\qquad\nabla^2V_2=-\frac{\rho_2}{\varepsilon_0}`,
        body: "$\\rho_1$ y $\\rho_2$ tienen potenciales $V_1$ y $V_2$ que satisfacen Poisson.",
      },
      {
        hint: "Potencial de la distribución combinada $\\rho=\\rho_1+\\rho_2$: se propone $V=V_1+V_2$",
        tex: r`\nabla^2V=\nabla^2V_1+\nabla^2V_2=-\frac{\rho_1+\rho_2}{\varepsilon_0}=-\frac{\rho}{\varepsilon_0}`,
        body: "$V=V_1+V_2$ satisface la ecuación de Poisson para la fuente $\\rho_1+\\rho_2$.",
      },
      {
        hint: "Por qué es una demostración",
        body: "El teorema de unicidad de Poisson garantiza que la solución es única dadas las condiciones de contorno: si $V_1+V_2$ cumple la ecuación y el contorno, es el potencial.",
      },
      {
        hint: "Superposición del campo",
        tex: r`\vec E=-\nabla V=-\nabla(V_1+V_2)=-\nabla V_1-\nabla V_2=\vec E_1+\vec E_2`,
        body: "El gradiente también es un operador lineal, así que el campo se superpone igual que el potencial.",
      },
    ],
  },
  {
    id: "equipotenciales",
    title: "Líneas de campo y equipotenciales",
    question:
      "¿Qué relación geométrica existe entre las líneas de campo y el potencial? Justifique su respuesta.",
    steps: [
      {
        hint: "Partir del postulado de irrotacionalidad",
        tex: r`\nabla\times\vec E=0\;\Rightarrow\;\vec E=-\nabla V`,
        body: "Como $\\vec E$ es irrotacional, se puede escribir como el gradiente de un campo escalar.",
      },
      {
        hint: "Diferencia de potencial",
        tex: r`V_a-V_b=\int_a^b\vec E\cdot d\vec l`,
      },
      {
        hint: "Desplazamiento sobre una equipotencial",
        tex: r`V_a-V_b=0\;\Rightarrow\;\int_a^b\vec E\cdot d\vec l=0`,
        body: "Si la carga se desplaza sobre una línea equipotencial, el trabajo del campo es nulo.",
      },
      {
        hint: "Conclusión geométrica",
        body: "$\\vec E\\cdot d\\vec l=0$ para todo $d\\vec l$ tangente a la equipotencial: el campo electrostático es perpendicular a las líneas (superficies) equipotenciales.",
      },
    ],
  },
  {
    id: "laplace",
    title: "Ecuación de Laplace",
    question:
      "Deduzca la ecuación de Laplace para el potencial electrostático.",
    steps: [
      {
        hint: "Primer postulado en forma diferencial",
        tex: r`\nabla\cdot\vec E=\frac{\rho_v}{\varepsilon}`,
      },
      {
        hint: "Segundo postulado: existe el potencial",
        tex: r`\vec E=-\nabla V`,
      },
      {
        hint: "Reemplazo: ecuación de Poisson",
        tex: r`\nabla\cdot(-\nabla V)=-\nabla^2V=\frac{\rho_v}{\varepsilon}\;\Rightarrow\;\nabla^2V=-\frac{\rho_v}{\varepsilon}`,
      },
      {
        hint: "Región sin carga",
        tex: r`\rho_v=0\;\Rightarrow\;\nabla^2V=0`,
        body: "Ecuación de Laplace.",
      },
    ],
  },
  {
    id: "continuidad",
    title: "Ecuación de continuidad y tiempo de relajación",
    question:
      "Resuelva la ecuación de continuidad para un medio isótropo, y defina el tiempo de relajación.",
    steps: [
      {
        hint: "Conservación de la carga",
        tex: r`I=\oint_S\vec J\cdot d\vec s=-\frac{dQ}{dt}=-\frac{d}{dt}\int_V\rho_v\,dV`,
        body: "La corriente que sale por la superficie cerrada $S$ es la disminución de carga dentro de $V$.",
      },
      {
        hint: "Teorema de la divergencia (con $V$ fijo)",
        tex: r`I=\int_V\nabla\cdot\vec J\,dV=-\int_V\frac{\partial\rho_v}{\partial t}\,dV`,
      },
      {
        hint: "Forma diferencial",
        tex: r`\nabla\cdot\vec J+\frac{\partial\rho_v}{\partial t}=0`,
        body: "Ecuación de continuidad: vale para cualquier volumen, así que se iguala el integrando.",
      },
      {
        hint: "Medio isótropo: $\\vec J=\\sigma\\vec E$ y Gauss",
        tex: r`\sigma\nabla\cdot\vec E+\frac{\partial\rho_v}{\partial t}=0\;\Rightarrow\;\frac{\sigma}{\varepsilon}\rho_v+\frac{\partial\rho_v}{\partial t}=0`,
        body: "Es una EDO de primer orden en $t$ para $\\rho_v$.",
      },
      {
        hint: "Solución",
        tex: r`\rho_v(x,y,z,t)=\rho_0(x,y,z)\,e^{-t/\tau}`,
        body: "$\\rho_0$ es la densidad inicial en cada punto.",
      },
      {
        hint: "Tiempo de relajación",
        tex: r`\tau=\frac{\varepsilon}{\sigma}`,
        body: 'Mide la velocidad con que el medio se aproxima al equilibrio electrostático: la carga libre en el interior decae exponencialmente. En un buen conductor $\\tau$ es muy chico (la carga "desaparece" casi instantáneamente hacia la superficie).',
      },
    ],
  },
];

export const ORDER_EXERCISES: OrderExercise[] = [
  {
    id: "o-poisson",
    title: "De los postulados a Poisson y Laplace",
    items: [
      {
        tex: r`\nabla\times\vec E=0`,
        why: "Segundo postulado: el campo electrostático es irrotacional.",
      },
      {
        tex: r`\vec E=-\nabla V`,
        why: "Al ser irrotacional, existe un potencial escalar $V$ del que deriva $\\vec E$.",
      },
      {
        tex: r`\nabla\cdot\vec E=\frac{\rho_v}{\varepsilon_0}`,
        why: "Primer postulado: ley de Gauss en forma diferencial.",
      },
      {
        tex: r`\nabla\cdot(-\nabla V)=\frac{\rho_v}{\varepsilon_0}`,
        why: "Se reemplaza $\\vec E$ por $-\\nabla V$ en Gauss.",
      },
      {
        tex: r`\nabla^2V=-\frac{\rho_v}{\varepsilon_0}`,
        why: "Ecuación de Poisson.",
      },
      {
        tex: r`\rho_v=0\;\Rightarrow\;\nabla^2V=0`,
        why: "En regiones sin carga: ecuación de Laplace.",
      },
    ],
  },
  {
    id: "o-superposicion",
    title: "Principio de superposición",
    items: [
      {
        tex: r`\nabla^2V_1=-\frac{\rho_1}{\varepsilon_0}\quad\nabla^2V_2=-\frac{\rho_2}{\varepsilon_0}`,
        why: "Dos distribuciones de carga, cada una con su potencial, que cumplen Poisson.",
      },
      {
        tex: r`V=V_1+V_2`,
        why: "Se propone como potencial de la distribución combinada $\\rho=\\rho_1+\\rho_2$.",
      },
      {
        tex: r`\nabla^2V=\nabla^2V_1+\nabla^2V_2`,
        why: "Linealidad del operador laplaciano.",
      },
      {
        tex: r`\nabla^2V=-\frac{\rho_1+\rho_2}{\varepsilon_0}=-\frac{\rho}{\varepsilon_0}`,
        why: "$V_1+V_2$ satisface Poisson para la fuente $\\rho_1+\\rho_2$; por unicidad es la solución.",
      },
      {
        tex: r`\vec E=-\nabla(V_1+V_2)=\vec E_1+\vec E_2`,
        why: "El gradiente es lineal: el campo también se superpone.",
      },
    ],
  },
  {
    id: "o-continuidad",
    title: "Continuidad y tiempo de relajación",
    items: [
      {
        tex: r`\oint_S\vec J\cdot d\vec s=-\frac{d}{dt}\int_V\rho_v\,dV`,
        why: "Conservación de la carga: lo que sale por $S$ es lo que disminuye adentro.",
      },
      {
        tex: r`\int_V\nabla\cdot\vec J\,dV=-\int_V\frac{\partial\rho_v}{\partial t}\,dV`,
        why: "Teorema de la divergencia, con $V$ fijo para derivar dentro de la integral.",
      },
      {
        tex: r`\nabla\cdot\vec J+\frac{\partial\rho_v}{\partial t}=0`,
        why: "Ecuación de continuidad (forma diferencial).",
      },
      {
        tex: r`\sigma\nabla\cdot\vec E+\frac{\partial\rho_v}{\partial t}=0`,
        why: "Medio isótropo: $\\vec J=\\sigma\\vec E$.",
      },
      {
        tex: r`\frac{\sigma}{\varepsilon}\rho_v+\frac{\partial\rho_v}{\partial t}=0`,
        why: "Gauss: $\\nabla\\cdot\\vec E=\\rho_v/\\varepsilon$. Queda una EDO en $\\rho_v$.",
      },
      {
        tex: r`\rho_v=\rho_0\,e^{-t/\tau},\quad\tau=\frac{\varepsilon}{\sigma}`,
        why: "Solución exponencial; $\\tau$ es el tiempo de relajación.",
      },
    ],
  },
];

export const PAIR_SETS: PairSet[] = [
  {
    id: "p-postulados-electrostatica",
    title: "Postulados y consecuencias",
    pairs: [
      {
        term: r`\nabla\cdot\vec E=\frac{\rho_v}{\varepsilon_0}`,
        meaning:
          "Gauss: las cargas son las fuentes de $\\vec E$; el flujo por una superficie cerrada es proporcional a $Q_e$",
      },
      {
        term: r`\nabla\times\vec E=0`,
        meaning:
          "$\\vec E$ es irrotacional: la circulación en un camino cerrado es nula y el trabajo no depende del camino",
      },
      {
        term: r`\vec E=-\nabla V`,
        meaning:
          "Existe el potencial escalar $V$ (consecuencia de ser irrotacional)",
      },
      {
        term: r`\nabla^2V=-\frac{\rho_v}{\varepsilon}`,
        meaning: "Ecuación de Poisson: Gauss + potencial",
      },
      {
        term: r`\nabla^2V=0`,
        meaning:
          "Ecuación de Laplace: Poisson en una región sin carga ($\\rho_v=0$)",
      },
    ],
  },
];
