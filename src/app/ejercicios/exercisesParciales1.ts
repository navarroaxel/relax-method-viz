import {
  bifilarCapacitance,
  coaxDielectricLoss,
  finiteLineChargeField,
  lineChargePerM,
  lineSurfaceField,
  minInsulationOuterRadius,
  minLineRadius,
  texNum,
} from "@/lib/teoriaExercises";

import type { Exercise } from "./exercises";

const T = String.raw;
const n = (x: number) => texNum(x);
const pick = <X>(rand: () => number, xs: readonly X[]): X =>
  xs[Math.floor(rand() * xs.length)] as X;

/** Radio mínimo del ejercicio HVDC; los datos de `vary` siempre tienen solución. */
function hvdcRadius(v: number, h: number, eMax: number): number {
  const a = minLineRadius(v, h, eMax);
  if (a === null)
    throw new Error("p1-radio-hvdc: sin solución para esos datos");
  return a;
}

/** Ejercicios de los parciales de 1P (electrostática) que no están en la guía. */
export const PARCIALES1: Exercise[] = [
  {
    id: "p1-conductor-finito",
    group: "parciales1",
    source: "1P 2024-12-09 · P4 / 2023-07-10 · P3",
    title: "Campo de un conductor finito cargado",
    original: { rho: 10, L: 2, r: 0.1 },
    vary: (r) => ({
      rho: pick(r, [1, 5, 10, 50]),
      L: pick(r, [1, 2, 5]),
      r: pick(r, [0.05, 0.1, 0.2]),
    }),
    statement: (p) =>
      `Calcule el campo eléctrico en un punto $P$ a una distancia $r=${p.r}\\,\\mathrm{m}$ del centro (sobre la mediatriz) de un conductor finito de longitud $2L$, con $L=${p.L}\\,\\mathrm{m}$, cargado con densidad lineal $\\rho_L=${p.rho}\\,\\mathrm{nC/m}$. Compare con el resultado de Gauss para el conductor infinito y demuestre que coinciden cuando $r\\ll L$.`,
    strategy: {
      prompt: "¿Cómo se plantea el campo del conductor finito?",
      options: [
        "Integrando la contribución $dq=\\rho_L\\,dl$ de cada tramo (Coulomb): la componente paralela al conductor se cancela por simetría",
        "Con Gauss sobre un cilindro, igual que para el conductor infinito",
        "Como una carga puntual $Q=2L\\rho_L$ ubicada en el centro",
        "Con la ecuación de Laplace entre el conductor y el infinito",
      ],
      explain:
        "El conductor finito pierde la simetría cilíndrica, así que Gauss no sirve: se suma $d\\vec E$ de cada $dq$. Para cada $y$ hay un $-y$ que cancela la componente axial; solo queda la radial.",
    },
    fields: (p) => {
      const f = finiteLineChargeField((p.rho ?? 0) * 1e-9, p.L ?? 1, p.r ?? 1);
      return [
        { label: "E (conductor finito)", unit: "V/m", value: f.e },
        { label: "E (Gauss, infinito)", unit: "V/m", value: f.eInf },
      ];
    },
    steps: (p) => {
      const f = finiteLineChargeField((p.rho ?? 0) * 1e-9, p.L ?? 1, p.r ?? 1);
      return [
        {
          hint: "Referencia: conductor infinito (Gauss)",
          tex: T`E=\frac{\rho_L}{2\pi\varepsilon_0 r}\hat a_r=${n(f.eInf)}\,\mathrm{V/m}`,
        },
        {
          hint: "Contribución de cada $dq=\\rho_L\\,dy$",
          tex: T`\vec R=(r,-y),\qquad d\vec E=\frac{\rho_L\,dy}{4\pi\varepsilon_0R^2}\hat a_R,\qquad \hat a_R=\left(\frac{r}{\sqrt{r^2+y^2}},\frac{-y}{\sqrt{r^2+y^2}}\right)`,
        },
        {
          hint: "Componente axial $E_y$",
          tex: T`E_y=-\frac{\rho_L}{4\pi\varepsilon_0}\int_{-L}^{L}\frac{y\,dy}{(r^2+y^2)^{3/2}}=0`,
          body: "El integrando es impar en $y$: se cancela.",
        },
        {
          hint: "Componente radial $E_x$",
          tex: T`E_x=\frac{\rho_L r}{4\pi\varepsilon_0}\int_{-L}^{L}\frac{dy}{(r^2+y^2)^{3/2}}=\frac{\rho_L}{4\pi\varepsilon_0 r}\frac{2L}{\sqrt{r^2+L^2}}=\frac{\rho_L}{2\pi\varepsilon_0 r}\frac{L}{\sqrt{r^2+L^2}}=${n(f.e)}\,\mathrm{V/m}`,
        },
        {
          hint: "Límite $r\\ll L$",
          tex: T`\frac{L}{\sqrt{r^2+L^2}}\to1\;\Rightarrow\;E\to\frac{\rho_L}{2\pi\varepsilon_0 r}\hat a_r`,
          body: `Coincide con Gauss. Con estos datos la diferencia es de ${n(f.errPct)} %.`,
        },
      ];
    },
  },
  {
    id: "p1-radio-hvdc",
    group: "parciales1",
    source: "1P 2018-06-04 · P4",
    title: "Radio mínimo de una línea HVDC",
    original: { V: 400, h: 15, Em: 3 },
    vary: (r) => ({
      V: pick(r, [300, 400, 500]),
      h: pick(r, [10, 15, 20]),
      Em: pick(r, [2, 3, 3.5]),
    }),
    statement: (p) =>
      `Una línea monopolar de extra alta tensión en corriente continua de $${p.V}\\,\\mathrm{kV}$ es paralela a la tierra y está a $${p.h}\\,\\mathrm{m}$ sobre ella. Calcule el radio mínimo del conductor para evitar la ionización del aire ($E_{max}=${p.Em}\\,\\mathrm{kV/mm}$) en su superficie, y la carga por metro resultante.`,
    strategy: {
      prompt: "¿Cómo se trata el plano de tierra?",
      options: [
        "Método de las imágenes: una línea de carga $-\\rho_L$ a profundidad $h$ hace equipotencial al plano $V=0$",
        "Se ignora la tierra y se usa el campo de la línea infinita aislada",
        "La tierra se trata como un dieléctrico de $\\varepsilon_r$ alto",
        "Se impone $E=0$ sobre la tierra",
      ],
      explain:
        "La imagen $-\\rho_L$ reproduce exactamente la condición de contorno del plano conductor; por unicidad de Laplace la solución en $y>0$ es la del problema original.",
    },
    fields: (p) => {
      const v = (p.V ?? 0) * 1e3;
      const h = p.h ?? 1;
      const a = hvdcRadius(v, h, (p.Em ?? 1) * 1e6);
      return [
        { label: "a_min", unit: "mm", value: a * 1e3 },
        { label: "ρ_L", unit: "µC/m", value: lineChargePerM(v, a, h) * 1e6 },
      ];
    },
    steps: (p) => {
      const v = (p.V ?? 0) * 1e3;
      const h = p.h ?? 1;
      const eMax = (p.Em ?? 1) * 1e6;
      const a = hvdcRadius(v, h, eMax);
      return [
        {
          hint: "Potencial de la línea con su imagen",
          tex: T`V_P=\frac{\rho_L}{2\pi\varepsilon_0}\ln\frac{r_2}{r_1}\;\Rightarrow\;V_A-V_B=\frac{\rho_L}{2\pi\varepsilon_0}\ln\frac{2h}{a}\quad(h\gg a),\;V_B=0`,
        },
        {
          hint: "Carga por metro en función de $V$",
          tex: T`\rho_L=\frac{2\pi\varepsilon_0V_A}{\ln(2h/a)}`,
        },
        {
          hint: "Campo en la superficie",
          tex: T`E(a)=\frac{\rho_L}{2\pi\varepsilon_0a}=\frac{V_A}{a\ln(2h/a)}\le E_{max}`,
        },
        {
          hint: "Ecuación trascendente en $a$",
          tex: T`a\ln\frac{2h}{a}=\frac{V_A}{E_{max}}=${n(v / eMax)}\,\mathrm m`,
          body: "No tiene solución cerrada: se resuelve iterando. Con $a\\ln(2h/a)$ creciente hasta $a=2h/e$ se toma la raíz chica, que es el radio mínimo.",
        },
        {
          hint: "Resultado y verificación",
          tex: T`a_{min}\approx${n(a * 1e3)}\,\mathrm{mm},\quad E(a_{min})=${n(lineSurfaceField(v, a, h) / 1e6)}\,\mathrm{kV/mm},\quad \rho_L=${n(lineChargePerM(v, a, h) * 1e6)}\,\mu\mathrm{C/m}`,
        },
      ];
    },
  },
  {
    id: "p1-carga-hvdc",
    group: "parciales1",
    source: "1P 2023-07-10 · P1",
    title: "Carga de una línea HVDC",
    original: { V: 400, h: 15, a: 20 },
    vary: (r) => ({
      V: pick(r, [300, 400, 500]),
      h: pick(r, [10, 15, 20]),
      a: pick(r, [10, 20, 30]),
    }),
    statement: (p) =>
      `Calcule la carga por unidad de longitud que posee una línea monopolar de extra alta tensión en corriente continua de $${p.V}\\,\\mathrm{kV}$, paralela a la tierra y situada a $${p.h}\\,\\mathrm{m}$ sobre ella. El radio del conductor es de $${p.a}\\,\\mathrm{mm}$.`,
    strategy: {
      prompt: "¿Cómo se relaciona la tensión de la línea con su carga?",
      options: [
        "Método de las imágenes: la línea y su imagen $-\\rho_L$ dan $V_A=\\frac{\\rho_L}{2\\pi\\varepsilon_0}\\ln\\frac{2h}{a}$ y se despeja $\\rho_L$",
        "Con Gauss en un cilindro que encierra solo la línea, ignorando la tierra",
        "Con la capacidad de un capacitor de placas paralelas entre línea y tierra",
        "Imponiendo $E=0$ sobre el plano de tierra",
      ],
      explain:
        "La tierra es un plano equipotencial $V=0$: la imagen $-\\rho_L$ a profundidad $h$ reproduce esa condición. Entre el conductor ($V_A$) y la tierra ($0$) queda $\\Delta V=\\frac{\\rho_L}{2\\pi\\varepsilon_0}\\ln\\frac{2h}{a}$.",
    },
    fields: (p) => {
      const v = (p.V ?? 0) * 1e3;
      const a = (p.a ?? 1) / 1000;
      const h = p.h ?? 1;
      return [
        { label: "ρ_L", unit: "µC/m", value: lineChargePerM(v, a, h) * 1e6 },
        {
          label: "E en la superficie",
          unit: "kV/mm",
          value: lineSurfaceField(v, a, h) / 1e6,
        },
      ];
    },
    steps: (p) => {
      const v = (p.V ?? 0) * 1e3;
      const a = (p.a ?? 1) / 1000;
      const h = p.h ?? 1;
      const rho = lineChargePerM(v, a, h);
      return [
        {
          hint: "Campo de una línea de carga (Gauss)",
          tex: T`\oint_S\vec E\cdot d\vec s=\frac{Q}{\varepsilon_0}\;\Rightarrow\;E_r\,2\pi r\,l=\frac{\rho_L l}{\varepsilon_0}\;\Rightarrow\;E_r=\frac{\rho_L}{2\pi\varepsilon_0r}`,
        },
        {
          hint: "Potencial de la línea con su imagen",
          tex: T`V_P=\frac{\rho_L}{2\pi\varepsilon_0}\ln\frac{r_2}{r_1}=\frac{\rho_L}{2\pi\varepsilon_0}\ln\sqrt{\frac{x^2+(y+h)^2}{x^2+(y-h)^2}},\quad y\ge0`,
          body: "$h$ es la altura de la línea; $r_1$ y $r_2$ son las distancias al conductor real y a su imagen.",
        },
        {
          hint: "Potencial sobre la superficie del conductor ($h\\gg a$)",
          tex: T`V_A=\frac{\rho_L}{2\pi\varepsilon_0}\ln\frac{2h}{a},\qquad V_B=0\ \text{(tierra)}`,
        },
        {
          hint: "Se despeja la carga por unidad de longitud",
          tex: T`\rho_L=\frac{2\pi\varepsilon_0V_A}{\ln(2h/a)}=${n(rho * 1e6)}\,\mu\mathrm{C/m}`,
          body: `Equivale a ${n(rho * 1e3)} mC por kilómetro de línea.`,
        },
      ];
    },
  },
  {
    id: "p1-bifilar",
    group: "parciales1",
    source: "1P 2018-06-04 · P3",
    title: "Capacitancia de una línea bifilar",
    original: { a: 10, d: 1 },
    vary: (r) => ({
      a: pick(r, [5, 10, 20]),
      d: pick(r, [0.5, 1, 2]),
    }),
    statement: (p) =>
      `Calcule la capacitancia por unidad de longitud entre fases de una línea bifilar cuyos conductores, de radio $a=${p.a}\\,\\mathrm{mm}$, están separados por una distancia $d=${p.d}\\,\\mathrm{m}$ (entre ejes).`,
    strategy: {
      prompt:
        "¿Cómo se obtiene la diferencia de potencial entre los conductores?",
      options: [
        "Superponiendo los potenciales de dos líneas de carga $+\\rho_L$ y $-\\rho_L$ y evaluando en las superficies",
        "Con Gauss sobre un cilindro que encierra ambos conductores",
        "Sumando las capacidades fase-tierra en paralelo",
        "Con la capacidad de un capacitor de placas paralelas de área $2\\pi a$",
      ],
      explain:
        "Gauss no aplica (no hay simetría cilíndrica respecto de ambos conductores). Por superposición, $V=\\frac{\\rho_L}{2\\pi\\varepsilon_0}\\ln\\frac{r_2}{r_1}$ y entre superficies queda $\\Delta V=\\frac{\\rho_L}{\\pi\\varepsilon_0}\\ln\\frac{d-a}{a}$.",
    },
    fields: (p) => [
      {
        label: "C'",
        unit: "pF/m",
        value: bifilarCapacitance((p.a ?? 1) / 1000, p.d ?? 1) * 1e12,
      },
    ],
    steps: (p) => {
      const c = bifilarCapacitance((p.a ?? 1) / 1000, p.d ?? 1);
      return [
        {
          hint: "Campo de una línea (Gauss)",
          tex: T`E=\frac{\rho_L}{2\pi\varepsilon_0r}\hat a_r`,
        },
        {
          hint: "Superposición de las dos líneas ($+\\rho_L$, $-\\rho_L$)",
          tex: T`V_P=\frac{\rho_L}{2\pi\varepsilon_0}\ln\frac{r_2}{r_1}`,
        },
        {
          hint: "Diferencia de potencial entre las superficies",
          tex: T`\Delta V=\frac{\rho_L}{\pi\varepsilon_0}\ln\frac{d-a}{a}`,
          body: "Se evalúa en la superficie de cada conductor: $r_1=a,\\ r_2=d-a$ en uno, y al revés en el otro.",
        },
        {
          hint: "Capacitancia por unidad de longitud",
          tex: T`C'=\frac{\rho_L}{\Delta V}=\frac{\pi\varepsilon_0}{\ln\frac{d-a}{a}}\approx\frac{\pi\varepsilon_0}{\ln(d/a)}=${n(c * 1e12)}\,\mathrm{pF/m}`,
        },
      ];
    },
  },
  {
    id: "p1-espesor-aislacion",
    group: "parciales1",
    source: "1P 2018-06-04 · P2",
    title: "Espesor de aislación de un coaxial de alta tensión",
    original: { V: 400, a: 10, Em: 40 },
    vary: (r) => ({
      V: pick(r, [132, 220, 400]),
      a: pick(r, [5, 10, 15]),
      Em: pick(r, [20, 30, 40]),
    }),
    statement: (p) =>
      `Se desea diseñar un cable coaxial de alta tensión para $${p.V}\\,\\mathrm{kV}$, con conductor interno de $${p.a}\\,\\mathrm{mm}$ de radio. ¿Qué espesor debe tener la aislación si su rigidez dieléctrica es de $${p.Em}\\,\\mathrm{kV/mm}$?`,
    strategy: {
      prompt: "¿Dónde es máximo el campo en el aislante y cómo se usa?",
      options: [
        "En $r=a$ (superficie del conductor interno): se impone $E(a)=E_{max}$",
        "En $r=b$ (superficie exterior): se impone $E(b)=E_{max}$",
        "En el punto medio del aislante, $r=(a+b)/2$",
        "Es uniforme, $E=V/(b-a)$, y se impone $E=E_{max}$",
      ],
      explain:
        "En un coaxial $E=\\frac{V}{r\\ln(b/a)}$ decrece con $r$, así que es máximo en el conductor interno. Es ahí donde se rompe primero la aislación.",
    },
    fields: (p) => {
      const a = (p.a ?? 1) / 1000;
      const b = minInsulationOuterRadius(
        (p.V ?? 0) * 1e3,
        a,
        (p.Em ?? 1) * 1e6,
      );
      return [
        { label: "b", unit: "mm", value: b * 1e3 },
        { label: "espesor b − a", unit: "mm", value: (b - a) * 1e3 },
      ];
    },
    steps: (p) => {
      const a = (p.a ?? 1) / 1000;
      const v = (p.V ?? 0) * 1e3;
      const eMax = (p.Em ?? 1) * 1e6;
      const b = minInsulationOuterRadius(v, a, eMax);
      return [
        {
          hint: "Campo en el aislante",
          tex: T`E(r)=\frac{V}{r\ln(b/a)},\qquad a<r<b`,
          body: "Es máximo en $r=a$.",
        },
        {
          hint: "Condición de diseño",
          tex: T`E(a)=\frac{V}{a\ln(b/a)}=E_{max}\;\Rightarrow\;\ln\frac ba=\frac{V}{aE_{max}}=${n(v / (a * eMax))}`,
        },
        {
          hint: "Radio exterior y espesor",
          tex: T`b=a\,e^{V/(aE_{max})}=${n(b * 1e3)}\,\mathrm{mm},\qquad b-a=${n((b - a) * 1e3)}\,\mathrm{mm}`,
        },
      ];
    },
  },
  {
    id: "p1-perdidas-dielectrico",
    group: "parciales1",
    source: "1P 2024-07-08 · P4",
    title: "Pérdidas en el dieléctrico de un coaxial",
    original: { a: 9, e: 16, rx: 15, V: 15, I: 500, l: 10 },
    vary: (r) => ({
      a: pick(r, [6, 9, 12]),
      e: pick(r, [10, 16, 20]),
      rx: pick(r, [14, 15, 16]),
      V: pick(r, [15, 33]),
      I: pick(r, [300, 500, 800]),
      l: pick(r, [1, 10, 20]),
    }),
    statement: (p) =>
      `Calcule la potencia de pérdidas en el dieléctrico de un cable coaxial de radio interno $${p.a}\\,\\mathrm{mm}$, con aislación de XLPE de $${p.e}\\,\\mathrm{mm}$ de espesor ($\\varepsilon_r=4$, resistividad $10^{${p.rx}}\\,\\Omega\\mathrm m$), tensión $${p.V}\\,\\mathrm{kV}$, corriente $${p.I}\\,\\mathrm A$ y longitud $${p.l}\\,\\mathrm{km}$.`,
    strategy: {
      prompt: "¿Qué datos del enunciado hacen falta?",
      options: [
        "Solo $\\rho$, la geometría y la tensión: $P=\\Delta V^2/R_f$ con $R_f$ del aislante",
        "La corriente de $500\\,\\mathrm A$: $P=\\Delta V\\cdot I$",
        "$\\varepsilon_r$ y la corriente: $P=\\frac12 C\\Delta V^2$",
        "Solo $\\varepsilon_r$ y la geometría (la capacidad)",
      ],
      explain:
        "La pérdida en el dieléctrico es Joule de la corriente de fuga radial. La corriente de $500\\,\\mathrm A$ circula por el conductor (otra pérdida) y $\\varepsilon_r$ no entra: $R_f$ solo depende de $\\rho$ y de la geometría.",
    },
    fields: (p) => {
      const a = (p.a ?? 1) / 1000;
      const l = coaxDielectricLoss(
        (p.V ?? 0) * 1e3,
        a,
        a + (p.e ?? 1) / 1000,
        (p.l ?? 1) * 1e3,
        10 ** (p.rx ?? 15),
      );
      return [
        { label: "R_f", unit: "GΩ", value: l.rf / 1e9 },
        { label: "P", unit: "mW", value: l.power * 1e3 },
      ];
    },
    steps: (p) => {
      const a = (p.a ?? 1) / 1000;
      const b = a + (p.e ?? 1) / 1000;
      const l = coaxDielectricLoss(
        (p.V ?? 0) * 1e3,
        a,
        b,
        (p.l ?? 1) * 1e3,
        10 ** (p.rx ?? 15),
      );
      return [
        {
          hint: "Capacidad del coaxial (Gauss)",
          tex: T`E=\frac{Q}{2\pi r l\varepsilon},\quad V=\frac{Q\ln(b/a)}{2\pi l\varepsilon}\;\Rightarrow\;C=\frac{2\pi l\varepsilon}{\ln(b/a)}`,
        },
        {
          hint: "Resistencia de fuga: $R_fC=\\varepsilon/\\sigma=\\varepsilon\\rho$",
          tex: T`R_f=\frac{\rho\ln(b/a)}{2\pi l}=${n(l.rf / 1e9)}\,\mathrm{G\Omega}`,
          body: `Con $b=a+e=${n(b * 1e3)}\\,\\mathrm{mm}$.`,
        },
        {
          hint: "Corriente de fuga",
          tex: T`I_f=\frac{\Delta V}{R_f}=${n(l.iLeak * 1e6)}\,\mu\mathrm A`,
        },
        {
          hint: "Potencia disipada",
          tex: T`P_f=I_f\Delta V=\frac{2\pi l\,\Delta V^2}{\rho\ln(b/a)}=${n(l.power * 1e3)}\,\mathrm{mW}`,
          body: "$\\varepsilon_r$ y la corriente de $I$ no intervienen en esta pérdida.",
        },
      ];
    },
  },
];
