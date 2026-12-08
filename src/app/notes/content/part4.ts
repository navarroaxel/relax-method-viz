import type { Section } from "../types";

const R = String.raw;

export const PART_4: Section[] = [
  {
    id: "5.1",
    chapter: "5",
    title: "Postulado de la inducción electromagnética",
    epigraph: {
      text: "Así, la “regla del flujo” -o sea que, la fem en un circuito es igual a la derivada respecto al tiempo del flujo magnético a través del circuito- servirá lo mismo si la variación del flujo se debe a variación del campo o si el circuito se mueve (o ambos). El enunciado de la regla no distingue entre las dos posibilidades -“el circuito se mueve” o “el campo varía”-. No obstante, en nuestra explicación de la regla hemos usado dos leyes completamente distintas para los dos casos: $\\mathbf{v}\\times\\mathbf{B}$ para “el circuito se mueve” y $\\nabla\\times\\mathbf{E}=-\\frac{\\partial\\mathbf{B}}{\\partial t}$ para “el campo varía”. No sabemos de ninguna otra parte en la física donde un principio general simple y exacto requiera para su comprensión real un análisis en términos de dos fenómenos diferentes.",
      author: "Richard P. Feynman, The Feynman Lectures on Physics, Volumen 2",
    },
    blocks: [
      {
        t: "fn",
        n: 1,
        text: "(Manhattan, Nueva York, Estados Unidos; 11 mayo de 1918 - Los Ángeles, California, Estados Unidos; 15 febrero de 1988) fue un físico teórico estadounidense conocido por su trabajo en la formulación integral de la trayectoria de la mecánica cuántica, la teoría de la electrodinámica cuántica y la física de la superfluidez del helio líquido subenfriado, así como en la física de partículas para el que propuso el modelo Parton. Por sus contribuciones al desarrollo de la electrodinámica cuántica, Feynman, en forma conjunta con Julian Schwinger y Sin-Itiro Tomonaga, recibió el Premio Nobel de Física en 1965. Él desarrolló un esquema de representación pictórica ampliamente utilizada para las expresiones matemáticas que rigen el comportamiento de las partículas subatómicas, que más tarde se conoció como los diagramas de Feynman. Durante su vida, Feynman se convirtió en uno de los científicos más conocidos en el mundo. En una encuesta de 1999 de los 130 principales físicos de todo el mundo de la revista británica Physics World, Feynman fue clasificado como uno de los diez más grandes físicos de todos los tiempos.",
      },
      {
        t: "p",
        text: "El postulado de la inducción electromagnética establece un acoplamiento entre los campos eléctrico y magnético:",
      },
      {
        t: "eq",
        tex: R`\nabla\times\mathbf{E}=-\frac{\partial\mathbf{B}}{\partial t}.`,
        num: "5.1",
      },
      {
        t: "p",
        text: "La expresión 5.1 se aplica a todos los puntos, ya sea en el espacio libre o en un medio material. La intensidad de campo eléctrico $\\mathbf{E}$ en una región de campo magnético variable no es conservativa.",
      },
    ],
  },
  {
    id: "5.2",
    chapter: "5",
    title: "Fuerza electromotriz inducida",
    blocks: [
      {
        t: "p",
        text: "La fuerza electromotriz inducida $femi$ se define como la energía (trabajo) entregado a una carga $q$ cuando esta recorre un camino cerrado $C=\\partial S$ que es frontera de una superficie $S$:",
      },
      {
        t: "eq",
        tex: R`femi=\oint_{C}\frac{\mathbf{F}}{q}\cdot d\mathbf{l}.`,
        num: "5.2",
      },
      {
        t: "p",
        text: "La fuerza que actúa sobre la carga responde a la expresión de la fuerza de Lorentz:",
      },
      {
        t: "eq",
        tex: R`\mathbf{F}=q\left(\mathbf{E}+\mathbf{v}\times\mathbf{B}\right).`,
        num: "5.3",
      },
      {
        t: "p",
        text: "Remplazando 5.3 en 5.2 y aplicando el teorema del rotor:",
      },
      {
        t: "eq",
        tex: R`femi=\oint_{C}\left(\mathbf{E}+\mathbf{v}\times\mathbf{B}\right)\cdot d\mathbf{l}=\int_{S}\nabla\times\mathbf{E}\cdot d\mathbf{s}+\oint_{\partial S}\mathbf{v}\times\mathbf{B}\cdot d\mathbf{l}.`,
        num: "5.4",
      },
      {
        t: "p",
        text: "De acuerdo al postulado 5.1, la expresión 5.4 resulta:",
      },
      {
        t: "eq",
        tex: R`femi=-\int_{S}\frac{\partial\mathbf{B}}{\partial t}\cdot d\mathbf{s}+\oint_{\partial S}\mathbf{v}\times\mathbf{B}\cdot d\mathbf{l}.`,
        num: "5.5",
      },
      {
        t: "p",
        text: "A modo de ejemplo de aplicación, considérese una espira rectangular de dimensiones $2a\\times b$, la cual puede rotar sobre el eje $z$. Existe además, un campo magnético uniforme variable en el tiempo $\\mathbf{B}(t)=B\\cos(\\omega t)\\,\\mathbf{a}_x$. La situación se describe en la figura 5.1.",
      },
      {
        t: "fig",
        src: "/notes/fig/5-01.webp",
        num: "5.1",
        caption:
          "Espira rectangular en presencia de un campo magnético variable.",
      },
      { t: "p", text: "Se obtienen las siguientes relaciones:" },
      {
        t: "eq",
        tex: R`\begin{aligned}d\mathbf{s}&=\mathbf{a}_\theta\,ds=\left(-\operatorname{sen}(\theta)\,\mathbf{a}_x+\cos(\theta)\,\mathbf{a}_y\right)ds,\\ \theta&=\theta_0+\omega_r t,\\ \mathbf{v}&=r\omega_r\mathbf{a}_\theta\ \therefore\ \mathbf{v}_2=a\omega_r\mathbf{a}_\theta=-\mathbf{v}_1.\end{aligned}`,
      },
      { t: "p", text: "Se distinguen 3 situaciones típicas:" },
      {
        t: "box",
        kind: "example",
        title:
          "Ejemplo 8. Circuito estacionario en presencia de campo magnético variable con el tiempo.",
        blocks: [
          {
            t: "p",
            text: "Si se tiene un circuito estacionario la velocidad angular $\\omega_r=0$, por lo que $\\theta=\\theta_0=cte$ y $\\mathbf{v}=\\mathbf{0}$. La fuerza electromotriz inducida en la espira resulta:",
          },
          {
            t: "eq",
            tex: R`femi=-\int_{S}\frac{\partial\mathbf{B}}{\partial t}\cdot d\mathbf{s}+\oint_{\partial S}\mathbf{0}\times\mathbf{B}\cdot d\mathbf{l}=-\int_{S}\frac{\partial\mathbf{B}}{\partial t}\cdot d\mathbf{s}.`,
          },
          {
            t: "eq",
            tex: R`femi=-\int_{S}\frac{\partial}{\partial t}\left(B\cos(\omega t)\right)\mathbf{a}_x\cdot\mathbf{a}_\theta\,ds=B\omega\operatorname{sen}(\omega t)\,\mathbf{a}_x\cdot\left(-\operatorname{sen}(\theta)\,\mathbf{a}_x+\cos(\theta)\,\mathbf{a}_y\right)\int_{S}ds.`,
          },
          {
            t: "eq",
            tex: R`femi=-2abB\omega\operatorname{sen}(\omega t)\operatorname{sen}(\theta_0).`,
          },
          {
            t: "p",
            text: "Esta fuerza electromotriz se denomina “estática” o de “transformación”.",
          },
        ],
      },
      {
        t: "box",
        kind: "example",
        title:
          "Ejemplo 9. Circuito móvil en presencia de campo magnético constante.",
        blocks: [
          {
            t: "p",
            text: "Se tiene un circuito móvil con velocidad angular $\\omega_r=cte$, inmerso en una región con campo magnético constante $\\mathbf{B}=B\\mathbf{a}_x$. La fuerza electromotriz inducida en la espira resulta:",
          },
          {
            t: "eq",
            tex: R`femi=-\int_{S}\mathbf{0}\cdot d\mathbf{s}+\oint_{\partial S}\mathbf{v}\times\mathbf{B}\cdot d\mathbf{l}=\oint_{\partial S}\mathbf{v}\times\mathbf{B}\cdot d\mathbf{l}.`,
          },
          {
            t: "p",
            text: "Dividiendo el cálculo de la integral en los cuatro tramos de la espira:",
          },
          {
            t: "eq",
            tex: R`femi=\int_{l_1}\mathbf{v}_2\times\mathbf{B}\cdot d\mathbf{l}_1+\int_{l_2}0\,dl_2+\int_{l_3}\mathbf{v}_1\times\mathbf{B}\cdot d\mathbf{l}_3+\int_{l_4}0\,dl_4,`,
          },
          {
            t: "eq",
            tex: R`femi=\int_{l_1}a\omega_r\mathbf{a}_\theta\times B\mathbf{a}_x\cdot\left(-\mathbf{a}_z\right)dl_1+\int_{l_3}a\omega_r\left(-\mathbf{a}_\theta\right)\times B\mathbf{a}_x\cdot\mathbf{a}_z\,dl_3,`,
          },
          {
            t: "eq",
            tex: R`femi=-2a\omega_rB\int_{l_1}\left(-\operatorname{sen}(\theta)\,\mathbf{a}_x+\cos(\theta)\,\mathbf{a}_y\right)\times\mathbf{a}_x\cdot\mathbf{a}_z\,dl_1=2a\omega_rB\int_{l_1}\cos(\theta)\,dl_1,`,
          },
          {
            t: "eq",
            tex: R`femi=2abB\omega_r\cos\left(\theta_0+\omega_r t\right).`,
          },
          {
            t: "p",
            text: "Esta fuerza electromotriz se denomina “cinética” o de “rotación (traslación)”.",
          },
        ],
      },
      {
        t: "box",
        kind: "example",
        title:
          "Ejemplo 10. Circuito móvil en presencia de campo magnético variable con el tiempo.",
        blocks: [
          {
            t: "p",
            text: "En el caso más general se tendrá un circuito móvil (incluso deformándose) y un campo magnético variable en el tiempo (y el espacio). En el caso de la espira rectangular girando a velocidad $\\omega_r$, la fuerza electromotriz inducida resulta entonces la suma de la $femi$ de transformación y de la de rotación:",
          },
          {
            t: "eq",
            tex: R`femi=-\int_{S}\frac{\partial\mathbf{B}}{\partial t}\cdot d\mathbf{s}+\oint_{\partial S}\mathbf{v}\times\mathbf{B}\cdot d\mathbf{l}=femi_T+femi_R.`,
          },
          {
            t: "eq",
            tex: R`\begin{aligned}femi_T&=-2abB\omega\operatorname{sen}(\omega t)\operatorname{sen}(\theta_0),\\ femi_R&=2abB\omega_r\cos\left(\theta_0+\omega_r t\right),\end{aligned}`,
          },
          {
            t: "eq",
            tex: R`femi=2abB\left[-\omega\operatorname{sen}(\omega t)\operatorname{sen}\left(\theta_0+\omega_r t\right)+\omega_r\cos(\omega t)\cos\left(\theta_0+\omega_r t\right)\right].`,
            num: "5.6",
          },
          {
            t: "p",
            text: "Considerando $\\theta_0=0$ y aplicando identidades trigonométricas la expresión 5.6 se reduce a:",
          },
          {
            t: "eq",
            tex: R`femi=abB\left[\left(\omega_r+\omega\right)\cos\left(\left(\omega_r+\omega\right)t\right)-\left(\omega_r-\omega\right)\cos\left(\left(\omega_r-\omega\right)t\right)\right].`,
          },
        ],
      },
    ],
  },
  {
    id: "5.3",
    chapter: "5",
    title: "Ley de Faraday",
    blocks: [
      {
        t: "p",
        text: "La ley de inducción de Faraday (obtenida en forma empírica) puede deducirse de la expresión 5.5. En efecto, aplicando el teorema del rotor y utilizando la identidad vectorial $\\nabla\\times\\mathbf{v}\\times\\mathbf{B}=-\\left(\\mathbf{v}\\cdot\\nabla\\right)\\mathbf{B}$ se obtiene:",
      },
      {
        t: "eq",
        tex: R`femi=-\int_{S}\frac{\partial\mathbf{B}}{\partial t}\cdot d\mathbf{s}+\int_{S}\nabla\times\mathbf{v}\times\mathbf{B}\cdot d\mathbf{s},`,
      },
      {
        t: "eq",
        tex: R`femi=-\int_{S}\left(\frac{\partial\mathbf{B}}{\partial t}+\left(\mathbf{v}\cdot\nabla\right)\mathbf{B}\right)\cdot d\mathbf{s},`,
      },
      {
        t: "p",
        text: "De acuerdo con la regla de la cadena, $\\frac{d\\mathbf{B}}{dt}=\\frac{\\partial\\mathbf{B}}{\\partial t}+\\left(\\mathbf{v}\\cdot\\nabla\\right)\\mathbf{B}$, con lo cual:",
      },
      {
        t: "eq",
        tex: R`femi=-\int_{S}\frac{d\mathbf{B}}{dt}\cdot d\mathbf{s},`,
      },
      {
        t: "p",
        text: "la cual puede reescribirse, considerando que la superficie de integración cambia con el tiempo como:",
      },
      {
        t: "eq",
        tex: R`femi=-\frac{d}{dt}\int_{S(t)}\mathbf{B}\cdot d\mathbf{s}=-\frac{d\Phi}{dt}(t).`,
        num: "5.7",
      },
      { t: "p", text: "Aplicando la expresión 5.7 al ejemplo 10 se tiene:" },
      {
        t: "eq",
        tex: R`femi=-\frac{d}{dt}\int_{S}\mathbf{B}\cdot d\mathbf{s}=-\frac{d}{dt}\int_{S}B\cos(\omega t)\,\mathbf{a}_x\cdot\left(-\operatorname{sen}(\theta)\,\mathbf{a}_x+\cos(\theta)\,\mathbf{a}_y\right)ds,`,
      },
      {
        t: "eq",
        tex: R`femi=2abB\frac{d}{dt}\left(\cos(\omega t)\operatorname{sen}\left(\theta_0+\omega_r t\right)\right),`,
      },
      {
        t: "eq",
        tex: R`femi=2abB\left[-\omega\operatorname{sen}(\omega t)\operatorname{sen}\left(\theta_0+\omega_r t\right)+\omega_r\cos(\omega t)\cos\left(\theta_0+\omega_r t\right)\right].`,
      },
      {
        t: "p",
        text: "La cual concuerda con la expresión 5.6 anteriormente obtenida.",
      },
    ],
  },
  {
    id: "6.1",
    chapter: "6",
    title: "Corriente de desplazamiento",
    epigraph: {
      text: "Se sabe que cuando la electrodinámica de Maxwell (tal como se suele entender actualmente) se aplica a cuerpos en movimiento, aparecen asimetrías que no parecen estar en correspondencia con los fenómenos observados. Pensemos, por ejemplo, en la interacción electrodinámica entre un imán y un conductor. En este caso, el fenómeno que se observa depende solamente del movimiento relativo entre el conductor y el imán, mientras que de acuerdo a la interpretación común se deben distinguir claramente dos casos muy diferentes, dependiendo de cuál de los dos cuerpos se mueva. Si se mueve el imán mientras que el conductor se encuentra en reposo, al rededor del imán aparece un campo eléctrico con cierto valor para su energía. Este campo eléctrico genera una corriente en el lugar donde se encuentre el conductor. Pero si el imán está en reposo y el conductor se mueve, al rededor del imán no aparece ningún campo eléctrico sino que en el conductor se produce una fuerza electromotriz que en sí no corresponde a ninguna energía, pero da lugar a corrientes eléctricas que coinciden en magnitud y dirección con las del primer caso, suponiendo que el movimiento relativo es igual en cada uno de los casos bajo consideración.",
      author:
        "Albert Einstein, Sobre la electrodinámica de cuerpos en movimiento, Anales de la Física, 1.905.",
    },
    blocks: [
      {
        t: "p",
        text: "Habiendo introducido los campos variables con el tiempo, se tiene la siguiente colección de ecuaciones que describen el comportamiento del campo electromagnético:",
      },
      {
        t: "eq",
        tex: R`\begin{aligned}\nabla\times\mathbf{E}&=-\frac{\partial\mathbf{B}}{\partial t}&\qquad\qquad\nabla\cdot\mathbf{D}&=\rho_v\\ \nabla\times\mathbf{H}&=\mathbf{J}&\qquad\qquad\nabla\cdot\mathbf{B}&=0.\end{aligned}`,
      },
      {
        t: "p",
        text: "También se sabe que siempre debe satisfacerse el principio de conservación de la carga, cuya expresión matemática es la ecuación de continuidad:",
      },
      {
        t: "eq",
        tex: R`\nabla\cdot\mathbf{J}=-\frac{\partial\rho_v}{\partial t}`,
        num: "6.1",
      },
      {
        t: "p",
        text: "En una situación variable con el tiempo no hay consistencia entre las cuatro ecuaciones y la ecuación de continuidad, pues:",
      },
      {
        t: "eq",
        tex: R`\nabla\cdot\left(\nabla\times\mathbf{H}\right)=0=\nabla\cdot\mathbf{J}`,
        num: "6.2",
      },
      {
        t: "p",
        text: "La expresión (6.2) se desprende de una identidad vectorial, pero la ecuación (6.1) señala que $\\nabla\\cdot\\mathbf{J}$ no se anula en una situación variable con el tiempo, entonces la ecuación $\\nabla\\times\\mathbf{H}=\\mathbf{J}$ por lo general no es verdadera.",
      },
      {
        t: "p",
        text: "Resulta necesario modificar las ecuaciones iniciales para que sean consistentes con la ecuación de continuidad; entonces:",
      },
      {
        t: "eq",
        tex: R`\begin{aligned}\nabla\cdot\left(\nabla\times\mathbf{H}\right)&=0=\nabla\cdot\mathbf{J}+\frac{\partial\rho_v}{\partial t}\\ \nabla\cdot\left(\nabla\times\mathbf{H}\right)&=\nabla\cdot\left(\mathbf{J}+\frac{\partial\mathbf{D}}{\partial t}\right)\\ \nabla\times\mathbf{H}&=\mathbf{J}+\frac{\partial\mathbf{D}}{\partial t}.\end{aligned}`,
      },
      {
        t: "p",
        text: "Esta última ecuación indica que un campo eléctrico variable en el tiempo producirá un campo magnético, aunque no exista un flujo de corriente libre ($\\mathbf{J}=\\mathbf{0}$). El término adicional $\\frac{\\partial\\mathbf{D}}{\\partial t}$ es necesario para que la ecuación de $\\nabla\\times\\mathbf{H}$ sea consistente con el principio de conservación de la carga.",
      },
      {
        t: "p",
        text: "El término $\\frac{\\partial\\mathbf{D}}{\\partial t}$ tiene dimensiones de densidad de corriente (A/m$^2$) y se denomina “densidad de corriente de desplazamiento”. Su introducción hace posible las ondas electromagnéticas y es la esencia de la gran contribución de Maxwell a la teoría electromagnética.",
      },
      {
        t: "p",
        text: "El conjunto de cuatro ecuaciones consistentes es:",
      },
      {
        t: "eq",
        tex: R`\begin{aligned}\nabla\times\mathbf{E}&=-\frac{\partial\mathbf{B}}{\partial t}&\qquad\qquad\nabla\cdot\mathbf{D}&=\rho_v\\ \nabla\times\mathbf{H}&=\mathbf{J}+\frac{\partial\mathbf{D}}{\partial t}&\qquad\qquad\nabla\cdot\mathbf{B}&=0.\end{aligned}`,
        num: "6.3",
      },
      {
        t: "p",
        text: "Se conocen como “Ecuaciones de Maxwell”, y estas junto con la “ecuación de continuidad” y la expresión de la “fuerza de Lorentz”, forman la base de la teoría electromagnética.",
      },
      {
        t: "p",
        text: "La importancia de estas ecuaciones consiste en que, de una forma compacta, contienen todos los fundamentos de la teoría del electromagnetismo. Esta teoría se deduce de las ecuaciones de Maxwell de forma puramente deductiva, es decir, que se obtiene como un sistema de corolarios.",
      },
      {
        t: "p",
        text: "De este modo las ecuaciones de Maxwell pueden considerarse como los postulados principales de la teoría del electromagnetismo y, por lo tanto, no hace falta demostrarlas. Su validez se encuentra en el gran conjunto de datos experimentales sobre el electromagnetismo que dispone la física contemporánea.",
      },
      {
        t: "p",
        text: "Es posible utilizar estas ecuaciones para explicar y predecir todos los fenómenos electromagnéticos macroscópicos.",
      },
    ],
  },
  {
    id: "6.2",
    chapter: "6",
    title: "Forma integral de las ecuaciones",
    blocks: [
      {
        t: "p",
        text: "Las cuatro ecuaciones de Maxwell son ecuaciones diferenciales válidas en todos los puntos del espacio. Al explicar los fenómenos electromagnéticos en un entorno físico se debe tratar con objetos finitos de formas y contornos determinados, por lo cual es conveniente convertir las formas diferenciales a sus equivalentes formas integrales.",
      },
      {
        t: "p",
        text: "Utilizando los teoremas integrales del cálculo vectorial se obtiene:",
      },
      {
        t: "table",
        head: ["Ecuación", "Nombre"],
        rows: [
          [
            "$\\oint_{C=\\partial S}\\mathbf{E}\\cdot d\\mathbf{l}=-\\int_{S}\\frac{\\partial\\mathbf{B}}{\\partial t}\\cdot d\\mathbf{s}$",
            "Ley de Faraday",
          ],
          [
            "$\\oint_{C=\\partial S}\\mathbf{H}\\cdot d\\mathbf{l}=\\int_{S}\\left(\\mathbf{J}+\\frac{\\partial\\mathbf{D}}{\\partial t}\\right)\\cdot d\\mathbf{s}$",
            "Ley de Ampère-Maxwell",
          ],
          [
            "$\\oint_{S=\\partial V}\\mathbf{D}\\cdot d\\mathbf{s}=\\int_{V}\\rho_v\\,dV$",
            "Ley de Gauss",
          ],
          [
            "$\\oint_{S}\\mathbf{B}\\cdot d\\mathbf{s}=0$",
            "No hay carga magnética aislada.",
          ],
        ],
      },
    ],
  },
  {
    id: "6.3",
    chapter: "6",
    title: "Ondas electromagnéticas en el espacio libre",
    blocks: [
      {
        t: "p",
        text: "A partir de las ecuaciones de Maxwell, considerando las condiciones del espacio libre $\\mathbf{D}=\\epsilon_0\\mathbf{E}$, $\\mathbf{B}=\\mu_0\\mathbf{H}$, $\\rho_v=0$ y $\\mathbf{J}=\\mathbf{0}$ se obtiene:",
      },
      {
        t: "eq",
        tex: R`\nabla\times\mathbf{E}=-\mu_0\frac{\partial\mathbf{H}}{\partial t}`,
        num: "6.4",
      },
      { t: "eq", tex: R`\nabla\cdot\mathbf{E}=0`, num: "6.5" },
      {
        t: "eq",
        tex: R`\nabla\times\mathbf{H}=\epsilon_0\frac{\partial\mathbf{E}}{\partial t}`,
        num: "6.6",
      },
      { t: "eq", tex: R`\nabla\cdot\mathbf{H}=0.`, num: "6.7" },
      {
        t: "p",
        text: "Tomando rotor miembro a miembro en la ley de Faraday (6.4) y aplicando la identidad vectorial $\\nabla\\times\\nabla\\times\\mathbf{E}=\\nabla\\left(\\nabla\\cdot\\mathbf{E}\\right)-\\nabla^2\\mathbf{E}$ resulta:",
      },
      {
        t: "eq",
        tex: R`\nabla\times\nabla\times\mathbf{E}=\nabla\times\left(-\mu_0\frac{\partial\mathbf{H}}{\partial t}\right)`,
        num: "6.8",
      },
      {
        t: "eq",
        tex: R`\nabla\left(\nabla\cdot\mathbf{E}\right)-\nabla^2\mathbf{E}=-\mu_0\frac{\partial}{\partial t}\nabla\times\mathbf{H}`,
        num: "6.9",
      },
      {
        t: "p",
        text: "En la expresión (6.9) se permutaron las operaciones de derivación temporal y rotacional en el miembro derecho. Reemplazando (6.5) y (6.6) en (6.9) se obtiene la ecuación de onda para el campo eléctrico:",
      },
      {
        t: "eq",
        tex: R`\nabla^2\mathbf{E}=\mu_0\epsilon_0\frac{\partial^2\mathbf{E}}{\partial t^2}`,
        num: "6.10",
      },
      {
        t: "p",
        text: "Mediante un procedimiento similar se deduce la ecuación de onda para el campo magnético:",
      },
      {
        t: "eq",
        tex: R`\nabla\times\nabla\times\mathbf{H}=\epsilon_0\nabla\times\frac{\partial\mathbf{E}}{\partial t}`,
        num: "6.11",
      },
      {
        t: "eq",
        tex: R`\nabla\left(\nabla\cdot\mathbf{H}\right)-\nabla^2\mathbf{H}=\epsilon_0\frac{\partial}{\partial t}\nabla\times\mathbf{E}=-\mu_0\epsilon_0\frac{\partial^2\mathbf{H}}{\partial t^2}`,
        num: "6.12",
      },
      {
        t: "eq",
        tex: R`\nabla^2\mathbf{H}=\mu_0\epsilon_0\frac{\partial^2\mathbf{H}}{\partial t^2}.`,
        num: "6.13",
      },
      {
        t: "h",
        id: "6.3.1",
        text: "Solución de la ecuación de onda en el espacio libre",
      },
      {
        t: "p",
        text: "La solución para la ecuación de onda electromagnética en el espacio libre tiene la forma:",
      },
      {
        t: "eq",
        tex: R`\mathbf{E}\left(\mathbf{x};t\right)=\mathbf{f}\left(\mathbf{x}\pm\mathbf{v}t\right).`,
        num: "6.14",
      },
      { t: "p", text: "En efecto, reemplazando (6.14) en (6.10) resulta:" },
      {
        t: "eq",
        tex: R`\begin{aligned}\nabla^2\mathbf{f}\left(\mathbf{x}\pm\mathbf{v}t\right)&=\mu_0\epsilon_0\frac{\partial^2}{\partial t^2}\mathbf{f}\left(\mathbf{x}\pm\mathbf{v}t\right)\\ \mathbf{f}''\left(\mathbf{x}\pm\mathbf{v}t\right)&=\mu_0\epsilon_0\left(\mathbf{v}\cdot\mathbf{v}\right)\mathbf{f}''\left(\mathbf{x}\pm\mathbf{v}t\right)\\ \mathbf{f}''\left(\mathbf{x}\pm\mathbf{v}t\right)&=\mu_0\epsilon_0v^2\mathbf{f}''\left(\mathbf{x}\pm\mathbf{v}t\right),\end{aligned}`,
      },
      {
        t: "p",
        text: "por lo que se deduce que la condición para ser solución es $\\mu_0\\epsilon_0v^2=1$:",
      },
      { t: "eq", tex: R`v=\frac{1}{\sqrt{\mu_0\epsilon_0}}=c_0.` },
      {
        t: "p",
        text: "La velocidad de propagación de la onda electromagnética en el espacio libre respecto de cualquier observador es $c_0\\approx 299{,}792{,}458$ m/s $\\approx 3\\cdot10^8$ m/s $=300{,}000$ km/s.",
      },
      {
        t: "h",
        id: "6.3.2",
        text: "La onda electromagnética plana en el espacio libre",
      },
      {
        t: "p",
        text: "La onda electromagnética plana es una conceptualización teórica que permite analizar fácilmente las propiedades de la propagación que surgen de las expresiones (6.10) y (6.13) y las relaciones que deben cumplir los campos eléctrico y magnético. La onda plana podría representar, por ejemplo, el comportamiento de una onda esférica radiada por una fuente alejada del punto de análisis. En estas condiciones, el campo eléctrico se encontrará polarizado (es decir, el vector tendrá una única dirección espacial), y será constante en todos los puntos de un plano transversal a la dirección de propagación:",
      },
      {
        t: "eq",
        tex: R`\begin{aligned}\frac{\partial\mathbf{E}}{\partial y}\left(\mathbf{x};t\right)=\frac{\partial\mathbf{E}}{\partial z}\left(\mathbf{x};t\right)=\mathbf{0}&\quad\text{Onda plana de dirección }x,\\ \mathbf{E}\left(\mathbf{x};t\right)=E\left(x;t\right)\mathbf{a_y}&\quad\text{Vector polarizado según eje }y.\end{aligned}`,
      },
      {
        t: "p",
        text: "La función que describe el campo eléctrico de amplitud $E_M$ que se propaga en la dirección del eje $x$ a una velocidad $v$ es:",
      },
      {
        t: "eq",
        tex: R`\mathbf{E}\left(x;t\right)=E_M\operatorname{sen}\left(\beta\left(vt-x\right)\right)\mathbf{a_y}.`,
        num: "6.15",
      },
      {
        t: "p",
        text: "La constante $\\beta$ es inversamente proporcional a la longitud de onda, $\\lambda=2\\pi\\beta^{-1}$, y $\\omega=\\beta v=2\\pi f$ es la pulsación de la onda electromagnética. Reemplazando (6.15) en (6.4) se tiene:",
      },
      {
        t: "eq",
        tex: R`\begin{aligned}\nabla\times\left(E_M\operatorname{sen}\left(\omega t-\beta x\right)\mathbf{a_y}\right)&=-\mu_0\frac{\partial\mathbf{H}}{\partial t}\\ -\beta E_M\cos\left(\omega t-\beta x\right)\mathbf{a_z}&=-\mu_0\frac{\partial\mathbf{H}}{\partial t},\end{aligned}`,
      },
      { t: "p", text: "por lo que el campo magnético debe ser:" },
      {
        t: "eq",
        tex: R`\mathbf{H}\left(x;t\right)=\frac{\beta E_M}{\mu_0\omega}\operatorname{sen}\left(\omega t-\beta x\right)\mathbf{a_z}+\mathbf{H_0}\left(\mathbf{x}\right)=H_M\operatorname{sen}\left(\omega t-\beta x\right)\mathbf{a_z}+\mathbf{H_0}\left(\mathbf{x}\right).`,
        num: "6.16",
      },
      {
        t: "p",
        text: "El campo estático $\\mathbf{H_0}\\left(\\mathbf{x}\\right)$ surge como constante de integración respecto del tiempo. Reemplazando (6.16) en (6.7) se observa que $\\nabla\\cdot\\mathbf{H_0}\\left(\\mathbf{x}\\right)=0$. Por otro lado, evaluando la función obtenida en la ley de Ampère-Maxwell:",
      },
      {
        t: "eq",
        tex: R`\begin{aligned}\nabla\times\left(\frac{\beta E_M}{\mu_0\omega}\operatorname{sen}\left(\omega t-\beta x\right)\mathbf{a_z}+\mathbf{H_0}\left(\mathbf{x}\right)\right)&=\epsilon_0\frac{\partial}{\partial t}\left(E_M\operatorname{sen}\left(\omega t-\beta x\right)\mathbf{a_y}\right)\\ \frac{\beta^2E_M}{\mu_0\omega}\cos\left(\omega t-\beta x\right)\mathbf{a_y}+\nabla\times\mathbf{H_0}\left(\mathbf{x}\right)&=\epsilon_0\omega E_M\cos\left(\omega t-\beta x\right)\mathbf{a_y}.\end{aligned}`,
      },
      {
        t: "p",
        text: "Por comparación de componentes se deduce que $\\nabla\\times\\mathbf{H_0}\\left(\\mathbf{x}\\right)$ debe ser un campo vectorial con única componente en la dirección de $\\mathbf{a_y}$. Como $\\beta^2=\\omega^2/v^2=\\omega^2\\epsilon_0\\mu_0$ se tiene:",
      },
      {
        t: "eq",
        tex: R`\begin{aligned}\epsilon_0\omega E_M\cos\left(\omega t-\beta x\right)\mathbf{a_y}+\nabla\times\mathbf{H_0}\left(\mathbf{x}\right)&=\epsilon_0\omega E_M\cos\left(\omega t-\beta x\right)\mathbf{a_y}\\ \nabla\times\mathbf{H_0}\left(\mathbf{x}\right)&=0.\end{aligned}`,
      },
      {
        t: "p",
        text: "Con lo cual se concluye que si bien matemáticamente la solución para $\\mathbf{H_0}$ es la de un campo constante, tal solución carece de sentido físico, ya que el mismo existiría sin fuentes que lo creen. Por esto, las ecuaciones de la onda electromagnética plana que se desplaza en la dirección del eje x son:",
      },
      {
        t: "eq",
        tex: R`\mathbf{E}\left(x;t\right)=E_M\operatorname{sen}\left(\beta\left(vt-x\right)\right)\mathbf{a_y}`,
        num: "6.17",
      },
      {
        t: "eq",
        tex: R`\mathbf{H}\left(x;t\right)=H_M\operatorname{sen}\left(\beta\left(vt-x\right)\right)\mathbf{a_z}.`,
        num: "6.18",
      },
      {
        t: "p",
        text: "Se observa que los campos eléctrico y magnético en el espacio libre se encuentran en fase temporal y cuadratura espacial (es decir, los vectores de campo son ortogonales), y su valor máximo permanece constante (no se atenúan).",
      },
      {
        t: "p",
        text: "Se define la impedancia intrínseca (del espacio libre en este caso):",
      },
      {
        t: "eq",
        tex: R`\eta_0=\frac{E_M}{H_M}=\frac{\mu_0\omega}{\beta}=\mu_0v=\sqrt{\frac{\mu_0}{\epsilon_0}}=120\pi\ \Omega\approx376{,}73\ \Omega.`,
      },
    ],
  },
  {
    id: "6.4",
    chapter: "6",
    title: "Ondas electromagnéticas en medios materiales",
    blocks: [
      {
        t: "p",
        text: "Considerando ahora las características del medio material, $\\mathbf{D}=\\epsilon\\mathbf{E}$, $\\mathbf{B}=\\mu\\mathbf{H}$, $\\rho_v=0$ y $\\mathbf{J}=\\sigma\\mathbf{E}$ se obtiene:",
      },
      {
        t: "fig",
        src: "/notes/fig/6-01.webp",
        num: "6.1",
        caption: "Onda electromagnética plana en el espacio libre.",
      },
      {
        t: "eq",
        tex: R`\nabla\times\mathbf{E}=-\mu\frac{\partial\mathbf{H}}{\partial t}`,
        num: "6.19",
      },
      { t: "eq", tex: R`\nabla\cdot\mathbf{E}=0`, num: "6.20" },
      {
        t: "eq",
        tex: R`\nabla\times\mathbf{H}=\sigma\mathbf{E}+\epsilon\frac{\partial\mathbf{E}}{\partial t}`,
        num: "6.21",
      },
      { t: "eq", tex: R`\nabla\cdot\mathbf{H}=0.`, num: "6.22" },
      {
        t: "p",
        text: "Tomando rotor miembro a miembro en la ley de Faraday (6.19) y aplicando la identidad vectorial $\\nabla\\times\\nabla\\times\\mathbf{E}=\\nabla\\left(\\nabla\\cdot\\mathbf{E}\\right)-\\nabla^2\\mathbf{E}$ resulta:",
      },
      {
        t: "eq",
        tex: R`\nabla\times\nabla\times\mathbf{E}=\nabla\times\left(-\mu\frac{\partial\mathbf{H}}{\partial t}\right)`,
        num: "6.23",
      },
      {
        t: "eq",
        tex: R`\nabla\left(\nabla\cdot\mathbf{E}\right)-\nabla^2\mathbf{E}=-\mu\frac{\partial}{\partial t}\nabla\times\mathbf{H}.`,
        num: "6.24",
      },
      {
        t: "p",
        text: "En la expresión (6.24) se permutaron las operaciones de derivación temporal y rotacional en el miembro derecho. Reemplazando (6.20) y (6.21) en (6.24) se obtiene la ecuación de onda para el campo eléctrico:",
      },
      {
        t: "eq",
        tex: R`\nabla^2\mathbf{E}=\mu\sigma\frac{\partial\mathbf{E}}{\partial t}+\mu\epsilon\frac{\partial^2\mathbf{E}}{\partial t^2}.`,
        num: "6.25",
      },
      {
        t: "p",
        text: "Mediante un procedimiento similar se deduce la ecuación de onda para el campo magnético:",
      },
      {
        t: "eq",
        tex: R`\nabla\times\nabla\times\mathbf{H}=\nabla\times\left(\sigma\mathbf{E}+\epsilon\frac{\partial\mathbf{E}}{\partial t}\right)`,
        num: "6.26",
      },
      {
        t: "eq",
        tex: R`\nabla\left(\nabla\cdot\mathbf{H}\right)-\nabla^2\mathbf{H}=\sigma\nabla\times\mathbf{E}+\epsilon\frac{\partial}{\partial t}\nabla\times\mathbf{E}=-\mu\sigma\frac{\partial\mathbf{H}}{\partial t}-\mu\epsilon\frac{\partial^2\mathbf{H}}{\partial t^2}`,
        num: "6.27",
      },
      {
        t: "eq",
        tex: R`\nabla^2\mathbf{H}=\mu\sigma\frac{\partial\mathbf{H}}{\partial t}+\mu\epsilon\frac{\partial^2\mathbf{H}}{\partial t^2}.`,
        num: "6.28",
      },
      {
        t: "p",
        text: "Se advierte que en medios materiales la ecuación de onda obtenida incluye un término dependiente de la derivada temporal primera.",
      },
      {
        t: "h",
        id: "6.4.1",
        text: "Solución de la ecuación de onda en medios materiales",
      },
      {
        t: "p",
        text: "Una solución para la ecuación de onda electromagnética en medios materiales tiene la forma:",
      },
      {
        t: "eq",
        tex: R`\mathbf{E}\left(\mathbf{x};t\right)=\operatorname{Re}\left(\mathbf{E_0}\left(\mathbf{x}\right)e^{j\omega t}\right).`,
        num: "6.29",
      },
      { t: "p", text: "En efecto, reemplazando (6.29) en (6.25) resulta:" },
      {
        t: "eq",
        tex: R`\begin{aligned}\nabla^2\left(\mathbf{E_0}\left(\mathbf{x}\right)e^{j\omega t}\right)&=\mu\sigma\frac{\partial}{\partial t}\left(\mathbf{E_0}\left(\mathbf{x}\right)e^{j\omega t}\right)+\mu\epsilon\frac{\partial^2}{\partial t^2}\left(\mathbf{E_0}\left(\mathbf{x}\right)e^{j\omega t}\right)\\ e^{j\omega t}\nabla^2\mathbf{E_0}\left(\mathbf{x}\right)&=j\omega\mu\sigma\mathbf{E_0}\left(\mathbf{x}\right)e^{j\omega t}-\omega^2\mu\epsilon\mathbf{E_0}\left(\mathbf{x}\right)e^{j\omega t}\\ \nabla^2\mathbf{E_0}\left(\mathbf{x}\right)&=\left(j\omega\mu\sigma-\omega^2\mu\epsilon\right)\mathbf{E_0}\left(\mathbf{x}\right).\end{aligned}`,
      },
      {
        t: "p",
        text: "Definiendo $\\Gamma^2=j\\omega\\mu\\sigma-\\omega^2\\mu\\epsilon$ se obtiene la ecuación $\\nabla^2\\mathbf{E_0}\\left(\\mathbf{x}\\right)=\\Gamma^2\\mathbf{E_0}\\left(\\mathbf{x}\\right)$ la cual se reduce, considerando las condiciones de la onda plana:",
      },
      {
        t: "eq",
        tex: R`\begin{aligned}\frac{\partial\mathbf{E}}{\partial y}\left(\mathbf{x};t\right)=\frac{\partial\mathbf{E}}{\partial z}\left(\mathbf{x};t\right)=\mathbf{0}&\quad\text{Onda plana de dirección }x,\\ \mathbf{E}\left(\mathbf{x};t\right)=E\left(x;t\right)\mathbf{a_y}&\quad\text{Vector polarizado según eje }y,\end{aligned}`,
      },
      {
        t: "p",
        text: "a una ecuación diferencial escalar en derivadas parciales $\\frac{\\partial^2E_0}{\\partial x^2}\\left(x\\right)=\\Gamma^2E_0\\left(x\\right)$ cuya solución es $E_0\\left(x\\right)=E_Me^{\\pm\\Gamma x}$. Finalmente, el campo eléctrico resulta:",
      },
      {
        t: "eq",
        tex: R`\mathbf{E}\left(\mathbf{x};t\right)=\operatorname{Re}\left(E_Me^{\pm\Gamma x}e^{j\omega t}\mathbf{a_y}\right).`,
        num: "6.30",
      },
      {
        t: "p",
        text: "El doble signo para $\\Gamma$ se corresponde con ondas moviéndose en dirección del eje $x$, o en sentido contrario.",
      },
      {
        t: "p",
        text: "Para obtener el campo magnético asociado al campo eléctrico para una onda que se desplaza en la dirección del eje $x$, se considera $-\\Gamma$ y luego se reemplaza (6.30) en (6.19):",
      },
      {
        t: "eq",
        tex: R`\begin{aligned}\nabla\times\left(E_Me^{-\Gamma x}e^{j\omega t}\mathbf{a_y}\right)&=-\mu\frac{\partial\mathbf{H}}{\partial t}\\ -\Gamma E_Me^{-\Gamma x}e^{j\omega t}\mathbf{a_z}&=-\mu\frac{\partial\mathbf{H}}{\partial t},\end{aligned}`,
      },
      { t: "p", text: "obteniéndose" },
      {
        t: "eq",
        tex: R`\mathbf{H}\left(\mathbf{x};t\right)=\frac{\Gamma E_M}{j\mu\omega}e^{-\Gamma x}e^{j\omega t}\mathbf{a_z}+\mathbf{H_0}\left(\mathbf{x}\right)=H_Me^{j\gamma}e^{-\Gamma x}e^{j\omega t}\mathbf{a_z}`,
      },
      {
        t: "p",
        text: "Dado que $\\Gamma$ (constante de propagación) es un número complejo, puede escribirse en función de sus partes real e imaginaria, $\\Gamma=\\alpha+j\\beta$, denominadas constante de atenuación y de fase respectivamente. De esta manera, la onda electromagnética plana que se desplaza en la dirección del eje $x$ para un medio material resulta, utilizando notación compleja:",
      },
      {
        t: "eq",
        tex: R`\mathbf{E}\left(x;t\right)=E_Me^{-\alpha x}e^{j\left(\omega t-\beta x\right)}\mathbf{a_y}`,
        num: "6.31",
      },
      {
        t: "eq",
        tex: R`\mathbf{H}\left(x;t\right)=H_Me^{-\alpha x}e^{j\left(\omega t-\beta x+\gamma\right)}\mathbf{a_z}.`,
        num: "6.32",
      },
      {
        t: "fig",
        src: "/notes/fig/6-02.webp",
        num: "6.2",
        caption: "Onda electromagnética plana en un medio material.",
      },
      {
        t: "p",
        text: "Se observa que los campos eléctrico y magnético en un medio material presentan un desfase temporal $\\gamma$ y cuadratura espacial (es decir, los vectores de campo son ortogonales), y se atenúan en la dirección de movimiento en forma exponencial en función de $\\alpha$. Dado que la energía electromagnética depende de la amplitud de los campos eléctrico y magnético en cada punto del espacio, se concluye que la onda electromagnética pierde energía (se atenúa) a medida que progresa en el medio material. Este efecto se explica físicamente por las pérdidas por efecto Joule debidas a las corrientes inducidas en el material, las cuales eran nulas en el espacio libre ya que en ese caso $\\sigma=0$. En los casos teóricos extremos se cumple:",
      },
      {
        t: "eq",
        tex: R`\begin{aligned}\text{Dieléctrico ideal: }\sigma=0&\quad\therefore\quad\Gamma^2=-\omega^2\mu\epsilon\quad\therefore\quad\Gamma=j\omega\sqrt{\mu\epsilon}&\quad\alpha=0,\ \beta=\omega\sqrt{\mu\epsilon}\\ \text{Conductor ideal: }\sigma\to\infty&\quad\therefore\quad\Gamma^2\to j\omega\mu\sigma\quad\therefore\quad\Gamma\to\sqrt{\omega\mu\sigma}\,e^{j\frac{\pi}{4}}&\quad\alpha=\beta=\sqrt{\frac{\omega\mu\sigma}{2}}\end{aligned}`,
      },
      { t: "p", text: "y para los medios materiales reales:" },
      {
        t: "list",
        items: [
          "Eje de conductividad: desde $\\sigma=0$ hasta $\\sigma\\to\\infty$; la marca intermedia es $\\sigma=\\omega\\varepsilon$, donde $\\omega\\mu\\sigma=\\omega^2\\mu\\varepsilon$.",
          "“buen dieléctrico”: $\\sigma<\\varepsilon\\omega$ (a la izquierda de la marca).",
          "“buen conductor”: $\\sigma>\\varepsilon\\omega$ (a la derecha de la marca).",
        ],
      },
      {
        t: "p",
        text: "Si en la ecuación del campo eléctrico $\\mathbf{E}\\left(x;t\\right)=E_Me^{-\\alpha x}e^{j\\left(\\omega t-\\beta x\\right)}\\mathbf{a_y}$ se considera $x=\\frac{1}{\\alpha}$, se observa que la atenuación de la amplitud del campo es según el factor $1/e$, es decir $E=E_M/e$. A esta distancia recorrida por la onda dentro del medio material se la denomina profundidad de penetración $\\delta$ y queda definida como:",
      },
      {
        t: "eq",
        tex: R`\delta=\frac{1}{\alpha}=\sqrt{\frac{2}{\omega\mu\sigma}}=\frac{1}{\sqrt{\pi f\mu\sigma}}.`,
        num: "6.33",
      },
      {
        t: "p",
        text: "Introduciendo valores para el cobre, a una frecuencia de 50 Hz, se obtiene un valor de $\\delta\\approx 9$ mm.",
      },
    ],
  },
  {
    id: "6.5",
    chapter: "6",
    title: "Energía electromagnética",
    blocks: [
      { t: "h", id: "6.5.1", text: "Trabajo y potencia" },
      {
        t: "p",
        text: "El trabajo diferencial realizado sobre una carga eléctrica se define como $dW=\\mathbf{F}\\cdot d\\mathbf{l}$. La fuerza que actúa sobre la carga responde a la expresión de la fuerza de Lorentz, $\\mathbf{F}=q\\left(\\mathbf{E}+\\mathbf{v}\\times\\mathbf{B}\\right)$, por lo cual este trabajo resulta finalmente $dW=q\\left(\\mathbf{E}+\\mathbf{v}\\times\\mathbf{B}\\right)\\cdot d\\mathbf{l}$.",
      },
      {
        t: "p",
        text: "La potencia se define como la razón de cambio de la energía y el tiempo:",
      },
      {
        t: "eq",
        tex: R`P_J=\frac{dW}{dt}=q\left(\mathbf{E}+\mathbf{v}\times\mathbf{B}\right)\cdot\frac{d\mathbf{l}}{dt}=q\left(\mathbf{E}+\mathbf{v}\times\mathbf{B}\right)\cdot\mathbf{v}.`,
        num: "6.34",
      },
      {
        t: "p",
        text: "De la expresión (6.34) se puede deducir que el campo magnético no produce trabajo sobre la carga $q$, ya que la componente magnética de la fuerza de Lorentz, $q\\,\\mathbf{v}\\times\\mathbf{B}$, es siempre normal a la dirección de desplazamiento de la carga:",
      },
      {
        t: "eq",
        tex: R`q\left(\mathbf{v}\times\mathbf{B}\right)\cdot\mathbf{v}=0\ \therefore\ P_J=q\,\mathbf{E}\cdot\mathbf{v}.`,
        num: "6.35",
      },
      {
        t: "p",
        text: "Para una distribución continua de carga la expresión (6.35) resulta:",
      },
      {
        t: "eq",
        tex: R`dq=\rho_v\,dV\ \therefore\ P_J=\int_{V}\rho_v\mathbf{E}\cdot\mathbf{v}\,dV.`,
        num: "6.36",
      },
      {
        t: "p",
        text: "Recordando que $\\rho_v\\mathbf{v}=\\mathbf{J}$, se reconoce la relación de la expresión (6.36) como la potencia debida a la ley de Joule microscópica:",
      },
      {
        t: "eq",
        tex: R`P_J=\int_{V}\mathbf{E}\cdot\mathbf{J}\,dV.`,
        num: "6.37",
      },
      { t: "h", id: "6.5.2", text: "Potencia electromagnética" },
      {
        t: "p",
        text: "Considerando la ley de Ampère, $\\nabla\\times\\mathbf{H}=\\mathbf{J}+\\epsilon\\frac{\\partial\\mathbf{E}}{\\partial t}$, es posible reemplazar $\\mathbf{J}$ en (6.37):",
      },
      {
        t: "eq",
        tex: R`\int_{V}\mathbf{E}\cdot\mathbf{J}\,dV=\int_{V}\mathbf{E}\cdot\left(\nabla\times\mathbf{H}-\epsilon\frac{\partial\mathbf{E}}{\partial t}\right)dV=\int_{V}\left(\mathbf{E}\cdot\left(\nabla\times\mathbf{H}\right)-\mathbf{E}\cdot\epsilon\frac{\partial\mathbf{E}}{\partial t}\right)dV.`,
      },
      {
        t: "p",
        text: "Aplicando la identidad vectorial $\\mathbf{E}\\cdot\\left(\\nabla\\times\\mathbf{H}\\right)=\\mathbf{H}\\cdot\\left(\\nabla\\times\\mathbf{E}\\right)-\\nabla\\cdot\\left(\\mathbf{E}\\times\\mathbf{H}\\right)$ y la ley de Faraday, $\\nabla\\times\\mathbf{E}=-\\mu\\frac{\\partial\\mathbf{H}}{\\partial t}$, se obtiene:",
      },
      {
        t: "eq",
        tex: R`\int_{V}\mathbf{E}\cdot\mathbf{J}\,dV=\int_{V}\left(-\mathbf{H}\cdot\mu\frac{\partial\mathbf{H}}{\partial t}-\nabla\cdot\left(\mathbf{E}\times\mathbf{H}\right)-\mathbf{E}\cdot\epsilon\frac{\partial\mathbf{E}}{\partial t}\right)dV.`,
        num: "6.38",
      },
      {
        t: "p",
        text: "Mediante el teorema de la divergencia aplicado al término central de (6.38) y reordenando los términos se tiene:",
      },
      {
        t: "eq",
        tex: R`\int_{V}\mathbf{E}\cdot\mathbf{J}\,dV+\int_{V}\mathbf{E}\cdot\epsilon\frac{\partial\mathbf{E}}{\partial t}dV+\int_{V}\mathbf{H}\cdot\mu\frac{\partial\mathbf{H}}{\partial t}dV+\oint_{S=\partial V}\mathbf{E}\times\mathbf{H}\cdot d\mathbf{s}=0.`,
        num: "6.39",
      },
      {
        t: "p",
        text: "La expresión (6.39) puede simplificarse notando que $\\frac{\\partial}{\\partial t}\\left(\\mathbf{G}\\cdot\\mathbf{G}\\right)=\\frac{\\partial\\mathbf{G}}{\\partial t}\\cdot\\mathbf{G}+\\mathbf{G}\\cdot\\frac{\\partial\\mathbf{G}}{\\partial t}=2\\mathbf{G}\\cdot\\frac{\\partial\\mathbf{G}}{\\partial t}$:",
      },
      {
        t: "eq",
        tex: R`\int_{V}\mathbf{E}\cdot\mathbf{J}\,dV+\frac{\partial}{\partial t}\int_{V}\frac{1}{2}\epsilon E^2\,dV+\frac{\partial}{\partial t}\int_{V}\frac{1}{2}\mu H^2\,dV+\oint_{S=\partial V}\mathbf{E}\times\mathbf{H}\cdot d\mathbf{s}=0.`,
        num: "6.40",
      },
      {
        t: "p",
        text: "La igualdad (6.40) se conoce como Teorema de Poynting e indica la conservación local de la energía electromagnética, identificándose cada término como:",
      },
      {
        t: "eq",
        tex: R`\begin{aligned}P_J&=\int_{V}\mathbf{E}\cdot\mathbf{J}\,dV&&\text{Potencia de pérdidas por efecto Joule,}\\ U_E&=\int_{V}\frac{1}{2}\epsilon E^2\,dV&&\text{Energía almacenada en el campo eléctrico,}\\ U_H&=\int_{V}\frac{1}{2}\mu H^2\,dV&&\text{Energía almacenada en el campo magnético.}\end{aligned}`,
      },
      {
        t: "p",
        text: "Resta comprender el significado físico del vector $\\mathbf{E}\\times\\mathbf{H}$.",
      },
      { t: "h", id: "6.5.3", text: "Vector de Poynting" },
      {
        t: "p",
        text: "Se define a $\\mathbf{P}=\\mathbf{E}\\times\\mathbf{H}$ como vector de Poynting, y se lo identifica como una densidad superficial de potencial electromagnético. Su unidad resulta V/m $\\cdot$ A/m = W/m$^2$. Recordando la onda electromagnética plana que se propaga en la dirección del eje $x$, con $\\mathbf{E}=E\\left(x-vt\\right)\\mathbf{a_y}$ y $\\mathbf{H}=H\\left(x-vt\\right)\\mathbf{a_z}$, la dirección del vector de Poynting resulta $\\mathbf{a_y}\\times\\mathbf{a_z}=\\mathbf{a_x}$.",
      },
      {
        t: "p",
        text: "El flujo del vector de Poynting representa entonces la velocidad con que la energía se desplaza junto con la onda electromagnética que se propaga. La expresión (6.40) cuantifica el balance energético en un volumen $V$:",
      },
      {
        t: "eq",
        tex: R`P_J+\frac{\partial}{\partial t}\left(U_E+U_H\right)+\oint_{S=\partial V}\mathbf{P}\cdot d\mathbf{s}=0.`,
        num: "6.41",
      },
      {
        t: "p",
        text: "La variación de energía almacenada en el campo electromagnético en un volumen $V$ se debe a la pérdida de energía $P_J$ por efecto Joule y a la radiación de energía a través de la superficie $S$ que es frontera de ese volumen.",
      },
    ],
  },
  {
    id: "6.6",
    chapter: "6",
    title: "Funciones de potencial",
    blocks: [
      { t: "h", id: "6.6.1", text: "Campos en función de los potenciales" },
      {
        t: "p",
        text: "A partir de las ecuaciones de Maxwell, es posible expresar los campos eléctrico y magnético en función de los potenciales. En efecto, debido a que el campo magnético es solenoidal, se define el potencial vectorial $\\mathbf{A}$ según:",
      },
      { t: "eq", tex: R`\mathbf{B}=\nabla\times\mathbf{A},`, num: "6.42" },
      { t: "p", text: "y el potencial escalar $\\phi$ como:" },
      {
        t: "eq",
        tex: R`\begin{aligned}\nabla\times\mathbf{E}&=-\frac{\partial\mathbf{B}}{\partial t}=-\frac{\partial}{\partial t}\left(\nabla\times\mathbf{A}\right)=-\nabla\times\frac{\partial\mathbf{A}}{\partial t}\\ \nabla\times\left(\mathbf{E}+\frac{\partial\mathbf{A}}{\partial t}\right)&=0\ \Rightarrow\ \mathbf{E}+\frac{\partial\mathbf{A}}{\partial t}=-\nabla\phi\end{aligned}`,
      },
      {
        t: "eq",
        tex: R`\mathbf{E}=-\frac{\partial\mathbf{A}}{\partial t}-\nabla\phi.`,
        num: "6.43",
      },
      {
        t: "p",
        text: "Como se vio anteriormente, el potencial vectorial $\\mathbf{A}$ puede modificarse sin alterar $\\mathbf{B}$ realizando la transformación $\\mathbf{A}'=\\mathbf{A}+\\nabla\\psi$; para no cambiar el campo eléctrico al realizar tal transformación, debe modificarse $\\phi$ acordemente:",
      },
      {
        t: "eq",
        tex: R`\mathbf{E}=-\frac{\partial\mathbf{A}}{\partial t}-\nabla\phi=-\frac{\partial}{\partial t}\left(\mathbf{A}'-\nabla\psi\right)-\nabla\phi=-\frac{\partial\mathbf{A}'}{\partial t}-\nabla\left(\phi-\frac{\partial\psi}{\partial t}\right)=-\frac{\partial\mathbf{A}'}{\partial t}-\nabla\phi'`,
      },
      {
        t: "eq",
        tex: R`\phi'=\phi-\frac{\partial\psi}{\partial t}.`,
      },
      {
        t: "p",
        text: "El campo electromagnético resulta invariante respecto al campo escalar $\\psi$, el cual puede elegirse convenientemente para modificar la forma de los potenciales.",
      },
      {
        t: "h",
        id: "6.6.2",
        text: "Ecuaciones de Maxwell en función de los potenciales",
      },
      {
        t: "p",
        text: "Es posible reescribir las ecuaciones de Maxwell en función de los potenciales y las fuentes (cargas y corrientes):",
      },
      {
        t: "eq",
        tex: R`\begin{aligned}\nabla\times\mathbf{B}&=\mu\mathbf{J}+\mu\epsilon\frac{\partial\mathbf{E}}{\partial t}\\ \nabla\times\nabla\times\mathbf{A}&=\mu\mathbf{J}+\mu\epsilon\frac{\partial}{\partial t}\left(-\frac{\partial\mathbf{A}}{\partial t}-\nabla\phi\right)\\ \nabla\left(\nabla\cdot\mathbf{A}\right)-\nabla^2\mathbf{A}+\mu\epsilon\frac{\partial^2\mathbf{A}}{\partial t^2}+\mu\epsilon\nabla\frac{\partial\phi}{\partial t}&=\mu\mathbf{J}\\ \nabla\left(\nabla\cdot\mathbf{A}+\mu\epsilon\frac{\partial\phi}{\partial t}\right)-\nabla^2\mathbf{A}+\mu\epsilon\frac{\partial^2\mathbf{A}}{\partial t^2}&=\mu\mathbf{J}.\end{aligned}`,
      },
      {
        t: "p",
        text: "Si se adopta la norma de Lorentz, $\\nabla\\cdot\\mathbf{A}+\\mu\\epsilon\\frac{\\partial\\phi}{\\partial t}=0$, se obtiene una función de onda para el potencial vectorial en función de la densidad de corriente:",
      },
      {
        t: "eq",
        tex: R`\nabla^2\mathbf{A}-\mu\epsilon\frac{\partial^2\mathbf{A}}{\partial t^2}=-\mu\mathbf{J}.`,
        num: "6.44",
      },
      { t: "p", text: "Por otro lado:" },
      {
        t: "eq",
        tex: R`\begin{aligned}\nabla\cdot\mathbf{E}&=\frac{\rho_v}{\epsilon}\\ \nabla\cdot\left(-\frac{\partial\mathbf{A}}{\partial t}-\nabla\phi\right)&=\frac{\rho_v}{\epsilon}\\ -\frac{\partial}{\partial t}\nabla\cdot\mathbf{A}-\nabla^2\phi&=\frac{\rho_v}{\epsilon}.\end{aligned}`,
      },
      {
        t: "p",
        text: "Aplicando la norma de Lorentz, $\\nabla\\cdot\\mathbf{A}=-\\mu\\epsilon\\frac{\\partial\\phi}{\\partial t}$, se tiene:",
      },
      {
        t: "eq",
        tex: R`-\frac{\partial}{\partial t}\left(-\mu\epsilon\frac{\partial\phi}{\partial t}\right)-\nabla^2\phi=\frac{\rho_v}{\epsilon}`,
      },
      {
        t: "eq",
        tex: R`\nabla^2\phi-\mu\epsilon\frac{\partial^2\phi}{\partial t^2}=-\frac{\rho_v}{\epsilon}.`,
        num: "6.45",
      },
      {
        t: "p",
        text: "Con lo cual se obtiene un sistema de ecuaciones equivalentes a las de Maxwell, compuestas por dos funciones de onda desacopladas para los potenciales propagándose a la velocidad de la luz: el potencial vectorial que depende de las corrientes eléctricas y el potencial escalar que depende de la densidad de carga. El campo electromagnético se deriva de los potenciales en base a las definiciones (6.42) y (6.43):",
      },
      {
        t: "table",
        head: ["Ecuaciones de onda", "Ecuaciones de campo"],
        rows: [
          [
            "$\\nabla^2\\mathbf{A}-\\mu\\epsilon\\frac{\\partial^2\\mathbf{A}}{\\partial t^2}=-\\mu\\mathbf{J}$",
            "$\\mathbf{B}=\\nabla\\times\\mathbf{A}$",
          ],
          [
            "$\\nabla^2\\phi-\\mu\\epsilon\\frac{\\partial^2\\phi}{\\partial t^2}=-\\frac{\\rho_v}{\\epsilon}$",
            "$\\mathbf{E}=-\\frac{\\partial\\mathbf{A}}{\\partial t}-\\nabla\\phi.$",
          ],
        ],
      },
    ],
  },
];
