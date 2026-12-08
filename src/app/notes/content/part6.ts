import type { Section } from "../types";

const S = String.raw;

export const PART_6: Section[] = [
  {
    id: "A.1",
    chapter: "a",
    title: "Definiciones",
    epigraph: {
      text: "«Las matemáticas son el alfabeto con que dios ha escrito el universo.»",
      author: "Galileo Galilei.",
    },
    blocks: [
      { t: "p", text: "Sean:" },
      {
        t: "table",
        head: ["Símbolo", "Significado"],
        rows: [
          ["$\\phi, f, g$", "campos escalares"],
          [
            "$\\mathbf{A}, \\mathbf{B}, \\mathbf{C}, \\mathbf{F}$",
            "campos vectoriales",
          ],
          ["$\\mathbf{a_i}$", "versor coordenado"],
          ["$q_1, q_2, q_3$", "coordenadas ortogonales genéricas"],
          ["$h_1, h_2, h_3$", "factores de escala de coordenadas ortogonales"],
        ],
      },
      { t: "p", text: "se definen:" },
      {
        t: "eq",
        tex: S`\begin{aligned}
\text{Operador Del:}\quad & \nabla = \frac{1}{h_1}\frac{\partial}{\partial q_1}\,\mathbf{a_1} + \frac{1}{h_2}\frac{\partial}{\partial q_2}\,\mathbf{a_2} + \frac{1}{h_3}\frac{\partial}{\partial q_3}\,\mathbf{a_3} \\[1ex]
\text{Gradiente:}\quad & \operatorname{grad}(\phi) = \nabla\phi \\[1ex]
\text{Divergencia:}\quad & \operatorname{div}(\mathbf{F}) = \nabla\cdot\mathbf{F} = \lim_{V\to 0}\frac{1}{V}\oint_{S=\partial V}\mathbf{F}\cdot d\mathbf{s} \\[1ex]
\text{Rotor:}\quad & \operatorname{rot}(\mathbf{F}) = \nabla\times\mathbf{F} = \lim_{S\to 0}\frac{\mathbf{a}}{S}\oint_{l=\partial S}\mathbf{F}\cdot d\mathbf{l} \\[1ex]
\text{Laplaciano:}\quad & \operatorname{div}(\operatorname{grad}(\phi)) = \nabla\cdot(\nabla\phi) = \nabla^2\phi
\end{aligned}`,
      },
    ],
  },
  {
    id: "A.2",
    chapter: "a",
    title: "Operadores vectoriales",
    blocks: [
      { t: "h", id: "A.2.1", text: "Coordenadas ortogonales generales" },
      {
        t: "fig",
        src: "/notes/fig/a-01.webp",
        num: "A.1",
        caption: "Coordenadas ortogonales generales.",
      },
      {
        t: "eq",
        tex: S`\begin{aligned}
x = f_1(q_1;q_2;q_3) \quad & h_1 = \left\lVert \frac{\partial \mathbf{P}}{\partial q_1} \right\rVert \quad & \mathbf{a_1} = \frac{1}{h_1}\frac{\partial \mathbf{P}}{\partial q_1} \\[1ex]
y = f_1(q_1;q_2;q_3) \quad & h_2 = \left\lVert \frac{\partial \mathbf{P}}{\partial q_2} \right\rVert \quad & \mathbf{a_2} = \frac{1}{h_2}\frac{\partial \mathbf{P}}{\partial q_2} \\[1ex]
z = f_1(q_1;q_2;q_3) \quad & h_3 = \left\lVert \frac{\partial \mathbf{P}}{\partial q_3} \right\rVert \quad & \mathbf{a_3} = \frac{1}{h_3}\frac{\partial \mathbf{P}}{\partial q_3}
\end{aligned}`,
      },
      {
        t: "eq",
        tex: S`\begin{aligned}
d\mathbf{l} &= h_1\,dq_1\,\mathbf{a_1} + h_2\,dq_2\,\mathbf{a_2} + h_3\,dq_3\,\mathbf{a_3} \\
dV &= h_1h_2h_3\,dq_1\,dq_2\,dq_3
\end{aligned}`,
      },
      {
        t: "eq",
        tex: S`\begin{aligned}
\text{Gradiente:}\quad & \nabla\phi = \frac{1}{h_1}\frac{\partial\phi}{\partial q_1}\,\mathbf{a_1} + \frac{1}{h_2}\frac{\partial\phi}{\partial q_2}\,\mathbf{a_2} + \frac{1}{h_3}\frac{\partial\phi}{\partial q_3}\,\mathbf{a_3} \\[1.5ex]
\text{Divergencia:}\quad & \nabla\cdot\mathbf{F} = \frac{1}{h_1h_2h_3}\left(\frac{\partial}{\partial q_1}(h_2h_3F_1) + \frac{\partial}{\partial q_2}(h_1h_3F_2) + \frac{\partial}{\partial q_3}(h_1h_2F_3)\right) \\[1.5ex]
\text{Rotor:}\quad & \nabla\times\mathbf{F} = \frac{1}{h_1h_2h_3}\begin{vmatrix} h_1\mathbf{a_1} & h_2\mathbf{a_2} & h_3\mathbf{a_3} \\ \frac{\partial}{\partial q_1} & \frac{\partial}{\partial q_2} & \frac{\partial}{\partial q_3} \\ h_1F_1 & h_2F_2 & h_3F_3 \end{vmatrix} \\[1.5ex]
\text{Laplaciano:}\quad & \nabla^2\phi = \frac{1}{h_1h_2h_3}\left(\frac{\partial}{\partial q_1}\left(\frac{h_2h_3}{h_1}\frac{\partial\phi}{\partial q_1}\right) + \frac{\partial}{\partial q_2}\left(\frac{h_1h_3}{h_2}\frac{\partial\phi}{\partial q_2}\right) + \frac{\partial}{\partial q_3}\left(\frac{h_1h_2}{h_3}\frac{\partial\phi}{\partial q_3}\right)\right)
\end{aligned}`,
      },
      { t: "h", id: "A.2.2", text: "Coordenadas cartesianas" },
      {
        t: "fig",
        src: "/notes/fig/a-02.webp",
        num: "A.2",
        caption: "Coordenadas cartesianas.",
      },
      {
        t: "eq",
        tex: S`\begin{aligned}
q_1 = x \quad & h_1 = 1 \\
q_2 = y \quad & h_2 = 1 \\
q_2 = z \quad & h_3 = 1
\end{aligned}`,
      },
      {
        t: "eq",
        tex: S`\begin{aligned}
d\mathbf{l} &= dx\,\mathbf{a_x} + dy\,\mathbf{a_y} + dz\,\mathbf{a_z} \\
dV &= dx\,dy\,dz
\end{aligned}`,
      },
      {
        t: "eq",
        tex: S`\begin{aligned}
\text{Gradiente:}\quad & \nabla\phi = \frac{\partial\phi}{\partial x}\,\mathbf{a_x} + \frac{\partial\phi}{\partial y}\,\mathbf{a_y} + \frac{\partial\phi}{\partial z}\,\mathbf{a_z} \\[1.5ex]
\text{Divergencia:}\quad & \nabla\cdot\mathbf{F} = \frac{\partial F_x}{\partial x} + \frac{\partial F_y}{\partial y} + \frac{\partial F_z}{\partial z} \\[1.5ex]
\text{Rotor:}\quad & \nabla\times\mathbf{F} = \begin{vmatrix} \mathbf{a_x} & \mathbf{a_y} & \mathbf{a_z} \\ \frac{\partial}{\partial x} & \frac{\partial}{\partial y} & \frac{\partial}{\partial z} \\ F_x & F_y & F_z \end{vmatrix} = \left(\frac{\partial F_z}{\partial y} - \frac{\partial F_y}{\partial z}\right)\mathbf{a_x} + \left(\frac{\partial F_x}{\partial z} - \frac{\partial F_z}{\partial x}\right)\mathbf{a_y} \\
& \qquad + \left(\frac{\partial F_y}{\partial x} - \frac{\partial F_x}{\partial y}\right)\mathbf{a_z} \\[1.5ex]
\text{Laplaciano:}\quad & \nabla^2\phi = \frac{\partial^2\phi}{\partial x^2} + \frac{\partial^2\phi}{\partial y^2} + \frac{\partial^2\phi}{\partial z^2}
\end{aligned}`,
      },
      { t: "h", id: "A.2.3", text: "Coordenadas cilíndricas" },
      {
        t: "fig",
        src: "/notes/fig/a-03.webp",
        num: "A.3",
        caption: "Coordenadas cilíndricas.",
      },
      {
        t: "eq",
        tex: S`\begin{aligned}
q_1 = r \quad & x = r\cos(\varphi) \quad & h_1 = 1 \\
q_2 = \varphi \quad & y = r\,\mathrm{sen}(\varphi) \quad & h_2 = r \\
q_2 = z \quad & z = z \quad & h_3 = 1
\end{aligned}`,
      },
      {
        t: "eq",
        tex: S`\begin{aligned}
d\mathbf{l} &= dr\,\mathbf{a_r} + r\,d\varphi\,\mathbf{a}_\varphi + dz\,\mathbf{a_z} \\
dV &= dx\,dy\,dz
\end{aligned}`,
      },
      {
        t: "eq",
        tex: S`\begin{aligned}
\text{Gradiente:}\quad & \nabla\phi = \frac{\partial\phi}{\partial r}\,\mathbf{a_r} + \frac{1}{r}\frac{\partial\phi}{\partial\varphi}\,\mathbf{a}_\varphi + \frac{\partial\phi}{\partial z}\,\mathbf{a_z} \\[1.5ex]
\text{Divergencia:}\quad & \nabla\cdot\mathbf{F} = \frac{1}{r}\frac{\partial}{\partial r}(rF_r) + \frac{1}{r}\frac{\partial F_\varphi}{\partial\varphi} + \frac{\partial F_z}{\partial z} \\[1.5ex]
\text{Rotor:}\quad & \nabla\times\mathbf{F} = \frac{1}{r}\begin{vmatrix} \mathbf{a_r} & r\,\mathbf{a}_\varphi & \mathbf{a_z} \\ \frac{\partial}{\partial r} & \frac{\partial}{\partial\varphi} & \frac{\partial}{\partial z} \\ F_r & rF_\varphi & F_z \end{vmatrix} = \left(\frac{1}{r}\frac{\partial F_z}{\partial\varphi} - \frac{\partial F_\varphi}{\partial z}\right)\mathbf{a_r} + \left(\frac{\partial F_r}{\partial z} - \frac{\partial F_z}{\partial r}\right)\mathbf{a}_\varphi \\
& \qquad + \frac{1}{r}\left(\frac{\partial}{\partial r}(rF_\varphi) - \frac{\partial F_r}{\partial\varphi}\right)\mathbf{a_z} \\[1.5ex]
\text{Laplaciano:}\quad & \nabla^2\phi = \frac{1}{r}\frac{\partial}{\partial r}\left(r\frac{\partial\phi}{\partial r}\right) + \frac{1}{r^2}\frac{\partial^2\phi}{\partial\varphi^2} + \frac{\partial^2\phi}{\partial z^2}
\end{aligned}`,
      },
      { t: "h", id: "A.2.4", text: "Coordenadas esféricas" },
      {
        t: "fig",
        src: "/notes/fig/a-04.webp",
        num: "A.4",
        caption: "Coordenadas esféricas.",
      },
      {
        t: "eq",
        tex: S`\begin{aligned}
q_1 = R \quad & x = R\,\mathrm{sen}(\theta)\cos(\varphi) \quad & h_1 = 1 \\
q_2 = \theta \quad & y = R\,\mathrm{sen}(\theta)\,\mathrm{sen}(\varphi) \quad & h_2 = R \\
q_2 = \varphi \quad & z = R\cos(\theta) \quad & h_3 = R\,\mathrm{sen}(\theta)
\end{aligned}`,
      },
      {
        t: "eq",
        tex: S`\begin{aligned}
d\mathbf{l} &= dR\,\mathbf{a_R} + R\,d\theta\,\mathbf{a}_\theta + R\,\mathrm{sen}(\theta)\,d\varphi\,\mathbf{a}_\varphi \\
dV &= R^2\,\mathrm{sen}(\theta)\,dR\,d\theta\,d\varphi
\end{aligned}`,
      },
      {
        t: "eq",
        tex: S`\begin{aligned}
\text{Gradiente:}\quad & \nabla\phi = \frac{\partial\phi}{\partial R}\,\mathbf{a_R} + \frac{1}{R}\frac{\partial\phi}{\partial\theta}\,\mathbf{a}_\theta + \frac{1}{R\,\mathrm{sen}(\theta)}\frac{\partial\phi}{\partial\varphi}\,\mathbf{a}_\varphi \\[1.5ex]
\text{Divergencia:}\quad & \nabla\cdot\mathbf{F} = \frac{1}{R^2}\frac{\partial}{\partial R}\left(R^2F_R\right) + \frac{1}{R\,\mathrm{sen}(\theta)}\frac{\partial}{\partial\theta}\left(\mathrm{sen}(\theta)\,F_\theta\right) + \frac{1}{R\,\mathrm{sen}(\theta)}\frac{\partial F_\varphi}{\partial\varphi} \\[1.5ex]
\text{Rotor:}\quad & \nabla\times\mathbf{F} = \frac{1}{R^2\,\mathrm{sen}(\theta)}\begin{vmatrix} \mathbf{a_R} & R\,\mathbf{a}_\theta & R\,\mathrm{sen}(\theta)\,\mathbf{a}_\varphi \\ \frac{\partial}{\partial R} & \frac{\partial}{\partial\theta} & \frac{\partial}{\partial\varphi} \\ F_R & R\,F_\theta & R\,\mathrm{sen}(\theta)\,F_\varphi \end{vmatrix} \\[1.5ex]
\text{Laplaciano:}\quad & \nabla^2\phi = \frac{1}{R^2}\frac{\partial}{\partial R}\left(R^2\frac{\partial\phi}{\partial R}\right) + \frac{1}{R^2\,\mathrm{sen}(\theta)}\frac{\partial}{\partial\theta}\left(\mathrm{sen}(\theta)\frac{\partial\phi}{\partial\theta}\right) + \frac{1}{R^2\,\mathrm{sen}^2(\theta)}\frac{\partial^2\phi}{\partial\varphi^2}
\end{aligned}`,
      },
    ],
  },
  {
    id: "A.3",
    chapter: "a",
    title: "Identidades vectoriales",
    blocks: [
      { t: "h", id: "A.3.1", text: "Productos triples" },
      {
        t: "list",
        ordered: true,
        items: [
          "$\\mathbf{A}\\cdot(\\mathbf{B}\\times\\mathbf{C}) = \\mathbf{B}\\cdot(\\mathbf{C}\\times\\mathbf{A}) = \\mathbf{C}\\cdot(\\mathbf{A}\\times\\mathbf{B})$",
          "$\\mathbf{A}\\times(\\mathbf{B}\\times\\mathbf{C}) = \\mathbf{B}(\\mathbf{A}\\cdot\\mathbf{C}) - \\mathbf{C}(\\mathbf{A}\\cdot\\mathbf{B})$",
        ],
      },
      { t: "h", id: "A.3.2", text: "Derivación de productos" },
      {
        t: "list",
        ordered: true,
        items: [
          "$\\nabla(f\\,g) = f(\\nabla g) + g(\\nabla f)$",
          "$\\nabla(\\mathbf{A}\\cdot\\mathbf{B}) = \\mathbf{A}\\times(\\nabla\\times\\mathbf{B}) + \\mathbf{B}\\times(\\nabla\\times\\mathbf{A}) + (\\mathbf{A}\\cdot\\nabla)\\mathbf{B} + (\\mathbf{B}\\cdot\\nabla)\\mathbf{A}$",
          "$\\nabla\\cdot(f\\,\\mathbf{A}) = f(\\nabla\\cdot\\mathbf{A}) + \\mathbf{A}\\cdot(\\nabla f)$",
          "$\\nabla\\cdot(\\mathbf{A}\\times\\mathbf{B}) = \\mathbf{B}\\cdot(\\nabla\\times\\mathbf{A}) - \\mathbf{A}\\cdot(\\nabla\\times\\mathbf{B})$",
          "$\\nabla\\times(f\\,\\mathbf{A}) = f(\\nabla\\times\\mathbf{A}) - \\mathbf{A}\\times(\\nabla f)$",
          "$\\nabla\\times(\\mathbf{A}\\times\\mathbf{B}) = (\\mathbf{B}\\cdot\\nabla)\\mathbf{A} - (\\mathbf{A}\\cdot\\nabla)\\mathbf{B} + \\mathbf{A}(\\nabla\\cdot\\mathbf{B}) - \\mathbf{B}(\\nabla\\cdot\\mathbf{A})$",
        ],
      },
      { t: "h", id: "A.3.3", text: "Segundas derivadas" },
      {
        t: "list",
        ordered: true,
        items: [
          "$\\nabla\\cdot(\\nabla\\times\\mathbf{A}) = 0$",
          "$\\nabla\\times(\\nabla f) = 0$",
          "$\\nabla\\times(\\nabla\\times\\mathbf{A}) = \\nabla(\\nabla\\cdot\\mathbf{A}) - \\nabla^2\\mathbf{A}$",
        ],
      },
    ],
  },
  {
    id: "A.4",
    chapter: "a",
    title: "Teoremas Fundamentales",
    blocks: [
      {
        t: "box",
        kind: "theorem",
        title: "Teorema fundamental del cálculo (o del gradiente)",
        blocks: [
          {
            t: "p",
            text: "Sea $\\phi : U \\subseteq \\mathbb{R}^n \\to \\mathbb{R}$ un campo escalar de clase $C^k$, $k \\geq 1$, y sea $l : [a;b] \\to \\mathbb{R}^n$ un camino seccionalmente $C^1$. Entonces:",
          },
          {
            t: "eq",
            tex: S`\int_{l[\mathbf{p};\mathbf{q}]} \nabla\phi(\mathbf{l})\cdot d\mathbf{l} = \phi(\mathbf{p}) - \phi(\mathbf{q}).`,
          },
        ],
      },
      {
        t: "box",
        kind: "theorem",
        title: "Teorema de Gauss (o de la divergencia)",
        blocks: [
          {
            t: "p",
            text: "Sean $H$ y $V$ dos subconjuntos abiertos en $\\mathbb{R}^3$ donde $V \\subset H$ es simplemente conexo y el conjunto frontera de $V$, $S = \\partial V$ es una superficie regular o regular a trozos y cerrada. Sea $\\mathbf{F} : H \\to \\mathbb{R}^3$ un campo vectorial clase $C^1$, se cumple que:",
          },
          {
            t: "eq",
            tex: S`\oint_{S=\partial V} \mathbf{F}\cdot d\mathbf{s} = \int_V \nabla\cdot\mathbf{F}\,dV.`,
          },
        ],
      },
      {
        t: "box",
        kind: "theorem",
        title: "Teorema de Stokes (o del rotor)",
        blocks: [
          {
            t: "p",
            text: "Sea $S$ una superficie simple orientable, y sea $\\mathbf{F} : \\mathbb{R}^3 \\to \\mathbb{R}^3$ un campo vectorial clase $C^1$ definido en el conjunto abierto $H$ que contiene a $S$. Entonces:",
          },
          {
            t: "eq",
            tex: S`\oint_{l=\partial S} \mathbf{F}\cdot d\mathbf{l} = \int_S \nabla\times\mathbf{F}\cdot d\mathbf{s}.`,
          },
        ],
      },
    ],
  },
];
