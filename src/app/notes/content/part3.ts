import type { Section } from "../types";

const CH3: Section[] = [
  {
    id: "3.1",
    chapter: "3",
    title: "Definición",
    epigraph: {
      text: "Si deseas descubrir los secretos del Universo, piensa en términos de energía, frecuencia y vibraciones.",
      author: "Nikola Tesla",
    },
    blocks: [
      {
        t: "fn",
        n: 1,
        text: "Nikola Tesla (Smiljan, Imperio austrohúngaro, actual Croacia; 10 de julio de 1856-Nueva York; 7 de enero de 1943) fue un inventor, ingeniero mecánico, ingeniero eléctrico y físico de origen Serbio. Se le conoce sobre todo por sus numerosas invenciones en el campo del electromagnetismo, desarrolladas a finales del siglo XIX y principios del siglo XX. Las patentes de Tesla y su trabajo teórico ayudaron a forjar las bases de los sistemas modernos de potencia eléctrica por corriente alterna (CA), incluyendo el sistema polifásico de distribución eléctrica y el motor de corriente alterna, que contribuyeron al surgimiento de la Segunda Revolución Industrial.",
      },
      {
        t: "p",
        text: "El movimiento de cargas libres ocasiona dos tipos de corriente eléctrica: corrientes de convección y corrientes de conducción. Las corrientes de convección se deben al movimiento de partículas con carga positiva o negativa en el vacío, en un gas enrarecido en el aire. Como ejemplo se tiene los haces de electrones en un tubo de rayos catódicos y las descargas atmosféricas. Estas corrientes no están regidas por la ley de Ohm. El mecanismo de las corrientes de conducción es distinto. En su estado normal los átomos de un conductor ocupan posiciones regulares en su estructura cristalina. Los átomos consisten en un núcleo con carga positiva rodeados de electrones dispuestos en capas. Los electrones de las capas exteriores tienen una ligadura muy débil con el núcleo y pueden pasar de un átomo a otro en forma aleatoria. Cuando se aplica un campo eléctrico externo a un conductor, tiene lugar un movimiento organizado de los electrones de conducción y se produce una corriente eléctrica. La velocidad media de deriva de los electrones es muy baja, del orden de los $10^{-4}$ ó $10^{-3}$ m/s, ya que chocan con los átomos durante su movimiento y disipan parte de su energía cinética en calor (efecto Joule).",
      },
    ],
  },
  {
    id: "3.2",
    chapter: "3",
    title: "Densidad de corriente",
    blocks: [
      {
        t: "p",
        text: "Es conveniente definir una función puntual vectorial, densidad de corriente $\\mathbf{J}$, en amper por metro cuadrado:",
      },
      {
        t: "eq",
        tex: "\\mathbf{J} = \\sum_i N_i q_i \\mathbf{V}_i,",
        num: "3.1",
      },
      {
        t: "p",
        text: "en donde $N$ es la cantidad de portadores por unidad de volumen. En el caso de las corrientes de conducción puede haber más de un tipo de portador de carga (electrones, huecos, iones), moviéndose con distintas velocidades. Las corrientes de conducción son el resultado del movimiento de deriva de los portadores de carga bajo un campo eléctrico aplicado. Los átomos permanecen neutros ($\\rho_v = 0$). En la mayoría de los materiales conductores la velocidad de deriva media es directamente proporcional a la intensidad de campo eléctrico. Para el caso de los conductores metálicos resulta:",
      },
      { t: "eq", tex: "\\mathbf{V}_e = -\\mu_e \\mathbf{E},", num: "3.2" },
      {
        t: "p",
        text: "con $\\mu_e$ movilidad del electrón en m$^2$/V/s, para el cobre es $3,2 \\cdot 10^{-3}$ y para el aluminio $1,4 \\cdot 10^{-4}$. Reemplazando 3.2 en 3.1 resulta:",
      },
      {
        t: "eq",
        tex: "\\mathbf{J} = \\sum_i N_i \\left(-e\\right) \\left(-\\mu_e\\right) \\mathbf{E} = -\\rho_e \\mu_e \\mathbf{E},",
      },
      {
        t: "eq",
        tex: "\\boxed{\\mathbf{J} = \\sigma \\mathbf{E}.}",
        num: "3.3",
      },
      {
        t: "p",
        text: "donde $\\sigma = -\\rho_e \\mu_e$ es un parámetro constitutivo del medio llamado conductividad. La ecuación 3.3 es la forma puntual de la Ley de Ohm. Los materiales donde la ley de Ohm es válida se llaman lineales isótropos o medios óhmicos. En el caso más general a ecuación 3.3 debe sustituirse por $\\mathbf{J} = \\sigma\\left(\\mathbf{E}\\right)\\mathbf{E}$ donde la conductividad es función del campo eléctrico. Se estudiarán sólo los medios lineales. La conductividad para el cobre resulta $\\sigma_{\\text{Cu}} = 5,8 \\cdot 10^{7}$ S/m. La cantidad recíproca de la conductividad se llama resistividad del material $\\rho$. Así, $\\rho_{\\text{Cu}} = 1,72 \\cdot 10^{-8}$ $\\Omega$m.",
      },
    ],
  },
  {
    id: "3.3",
    chapter: "3",
    title: "Ecuación de continuidad",
    blocks: [
      {
        t: "p",
        text: "El principio de conservación de la carga es uno de los postulados fundamentales de la física. Sea un volumen arbitrario $V$ limitado por una superficie $S$ y dentro de la región existe una carga $Q$. Si fluye una corriente $I$ hacia afuera de la región la carga en el interior del volumen debe disminuir con una razón igual a la corriente, y a la inversa, si fluye una corriente neta hacia el interior de la región la carga en el interior del volumen debe aumentar con una razón igual a la corriente. La corriente que sale de la región es el flujo total de salida del vector densidad de corriente a través de la superficie $S$:",
      },
      {
        t: "eq",
        tex: "I = \\oint_S \\mathbf{J} \\cdot d\\mathbf{s} = -\\frac{dQ}{dt},",
      },
      {
        t: "eq",
        tex: "I = -\\frac{d}{dt} \\int_V \\rho_v \\, dV.",
      },
      {
        t: "p",
        text: "Debido a que se está considerando un volumen fijo $V$, la derivada temporal de $\\rho_v$ se convierte en derivada parcial al pasar dentro de la integral, pues $\\rho_v$ puede ser función del tiempo y de las coordenadas espaciales:",
      },
      {
        t: "eq",
        tex: "\\oint_S \\mathbf{J} \\cdot d\\mathbf{s} = -\\int_V \\frac{\\partial \\rho_v}{\\partial t} \\, dV,",
      },
      {
        t: "eq",
        tex: "\\int_V \\nabla \\cdot \\mathbf{J} \\, dV = \\int_V -\\frac{\\partial \\rho_v}{\\partial t} \\, dV,",
      },
      {
        t: "p",
        text: "Pero dado que $V$ es arbitrario, los integrandos deben ser iguales sin importar la elección de $V$:",
      },
      {
        t: "eq",
        tex: "\\nabla \\cdot \\mathbf{J} = -\\frac{\\partial \\rho_v}{\\partial t},",
      },
      {
        t: "fig",
        src: "/notes/fig/3-01.webp",
        num: "3.1",
        caption:
          "Corriente fluyendo fuera del volumen $V$ a través de su superficie $S$.",
      },
      {
        t: "eq",
        tex: "\\boxed{\\nabla \\cdot \\mathbf{J} + \\frac{\\partial \\rho_v}{\\partial t} = 0.}",
        num: "3.4",
      },
      {
        t: "p",
        text: "La ecuación 3.4 que relaciona la densidad de corriente $\\mathbf{J}$ con la densidad de carga $\\rho_v$ en cada punto es una ecuación diferencial llamada: ecuación de continuidad. La condición de corriente estacionaria determina que la densidad de carga no cambia con el tiempo, o sea $\\frac{\\partial \\rho_v}{\\partial t} = 0$, y significa que que la densidad de carga local $\\rho_v\\left(x; y; z\\right)$ está en su valor de equilibrio para cada punto del medio. En tal caso, la ecuación 3.4 se transforma en:",
      },
      {
        t: "eq",
        tex: "\\nabla \\cdot \\mathbf{J} = 0 \\;\\text{(corriente estacionaria)}.",
        num: "3.5",
      },
      {
        t: "p",
        text: "Las corrientes estacionarias tienen divergencia nula, son solenoidales, esto significa que las líneas de flujo de las corrientes estacionarias se cierran sobre si mismas, a diferencia de las líneas de campo electrostático que se originan y terminan en cargas. La expresión 3.5 conduce a:",
      },
      {
        t: "eq",
        tex: "\\oint_S \\mathbf{J} \\cdot d\\mathbf{s} = 0 \\Rightarrow \\sum_k I_k = 0.",
      },
      {
        t: "p",
        text: "que es la expresión de la primera ley de Kirchhoff, la cual establece que “la suma algebraica de todas las corrientes que salen de una unión en un circuito eléctrico es cero”. En un sistema que conduce corriente estacionaria en un medio continuo se verifica:",
      },
      {
        t: "eq",
        tex: "\\begin{aligned}\\nabla \\cdot \\mathbf{J} = 0 &\\Rightarrow \\nabla \\cdot \\left(\\sigma \\mathbf{E}\\right) = 0,\\\\ \\nabla \\cdot \\mathbf{E} &= 0.\\end{aligned}",
      },
      {
        t: "p",
        text: "Como por postulado se tiene que $\\nabla \\times \\mathbf{E} = 0$ y por lo tanto $\\mathbf{E} = -\\nabla V$, resulta:",
      },
      {
        t: "eq",
        tex: "\\begin{aligned}&\\nabla \\cdot \\left(-\\nabla V\\right) = 0.\\\\ &\\nabla^2 V = 0\\end{aligned}",
      },
      {
        t: "p",
        text: "Un sistema de conducción en estado estacionario puede resolverse de la misma forma que los problemas electrostáticos. Una vez que se ha hallado la solución apropiada de la ecuación de Laplace, puede determinarse $\\mathbf{E}$ y en consecuencia $\\mathbf{J}$ (vectores relacionados por la ley de Ohm), en cada punto del medio.",
      },
    ],
  },
  {
    id: "3.4",
    chapter: "3",
    title: "Aproximación al equilibrio electrostático",
    blocks: [
      {
        t: "p",
        text: "Considérese un medio isótropo homogéneo, caracterizado por una conductividad $\\sigma$ y una permitividad $\\epsilon$, así como por una densidad de carga volumétrica $\\rho_v\\left(x; y; z\\right)$. Si a este sistema conductor se lo aísla repentinamente de los campos eléctricos aplicados, tenderá hacia la situación de equilibrio en la que no hay exceso de carga en el interior del sistema.",
      },
      {
        t: "eq",
        tex: "\\begin{aligned}&\\nabla \\cdot \\mathbf{J} + \\frac{\\partial \\rho_v}{\\partial t} = 0,\\\\ &\\sigma \\nabla \\cdot \\mathbf{E} + \\frac{\\partial \\rho_v}{\\partial t} = 0,\\\\ &\\sigma \\frac{\\rho_v}{\\epsilon} + \\frac{\\partial \\rho_v}{\\partial t} = 0,\\end{aligned}",
      },
      {
        t: "p",
        text: "La solución a esta ecuación diferencial parcial para $\\sigma$ y $\\epsilon$ constantes es:",
      },
      {
        t: "eq",
        tex: "\\rho_v\\left(x; y; z; t\\right) = \\rho_o\\left(x; y; z\\right) e^{-\\frac{\\sigma}{\\epsilon} t},",
      },
      {
        t: "p",
        text: "donde el estado de equilibrio se alcanza exponencialmente. La cantidad $t = \\frac{\\epsilon}{\\sigma}$ se llama “tiempo de relajación” del medio, y mide la velocidad a la que el medio se aproxima al equilibrio electrostático. Más precisamente, es el tiempo que ha de transcurrir para que la carga en una región determinada disminuya a $\\frac{1}{e}$ de su valor original:",
      },
      {
        t: "eq",
        tex: "\\rho_v = \\rho_o e^{-\\frac{\\sigma}{\\epsilon}\\left(\\frac{\\epsilon}{\\sigma}\\right)} \\Rightarrow \\rho_v = \\rho_o e^{-1}.",
      },
      {
        t: "p",
        text: "Un material mostrará su comportamiento como conductor, en un campo particular aplicado, si su tiempo de relajación es mucho menor que el tiempo que caracteriza un cambio en el campo aplicado.",
      },
    ],
  },
  {
    id: "3.5",
    chapter: "3",
    title: "Disipación de potencia: Ley de Joule",
    blocks: [
      {
        t: "p",
        text: "El trabajo realizado por el campo eléctrico $\\mathbf{E}$ para mover una carga $q$ a una distancia $\\Delta \\mathbf{l}$ es $\\Delta W = q\\left(\\mathbf{E} \\cdot \\Delta \\mathbf{l}\\right)$. Este trabajo corresponde a una potencia:",
      },
      {
        t: "eq",
        tex: "p = \\lim_{\\Delta t \\to 0} \\frac{\\Delta W}{\\Delta t} = q \\mathbf{E} \\cdot \\mathbf{v}.",
      },
      {
        t: "p",
        text: "La potencia total suministrada a todos los portadores de carga en un volumen $dV$ es:",
      },
      {
        t: "eq",
        tex: "\\begin{aligned}dP &= \\sum_i p_i = \\mathbf{E} \\cdot \\left(\\sum_i N_i q_i \\mathbf{v}_i\\right) dV,\\\\ dP &= \\mathbf{E} \\cdot \\mathbf{J} \\, dV,\\\\ \\frac{dP}{dV} &= \\mathbf{E} \\cdot \\mathbf{J}.\\end{aligned}",
      },
      {
        t: "p",
        text: "La función puntual $\\mathbf{E} \\cdot \\mathbf{J}$ es la densidad de potencia en condiciones de corriente estacionaria. Para un volumen $V$, la potencia eléctrica total convertida en calor resulta:",
      },
      {
        t: "eq",
        tex: "P_J = \\int_V \\mathbf{E} \\cdot \\mathbf{J} \\, dV,",
      },
      { t: "p", text: "expresión conocida como ley de Joule." },
    ],
  },
  {
    id: "3.6",
    chapter: "3",
    title: "Resistencia eléctrica",
    blocks: [
      {
        t: "p",
        text: "La capacidad entre dos conductores separados por un medio dieléctrico es:",
      },
      {
        t: "eq",
        tex: "C = \\frac{Q}{V} = \\frac{\\displaystyle\\oint_S \\mathbf{D} \\cdot d\\mathbf{s}}{-\\displaystyle\\int_L \\mathbf{E} \\cdot d\\mathbf{l}} = \\frac{\\epsilon \\displaystyle\\oint_S \\mathbf{E} \\cdot d\\mathbf{s}}{-\\displaystyle\\int_L \\mathbf{E} \\cdot d\\mathbf{l}}.",
      },
      {
        t: "fig",
        src: "/notes/fig/3-02.webp",
        num: "3.2",
        caption: "Flujo de corriente entre dos conductores.",
      },
      {
        t: "p",
        text: "Cuando el medio dieléctrico posee pérdidas, (tiene una conductividad muy baja pero distinta de cero), fluirá una corriente desde el conductor positivo al negativo y se establecerá en el medio un campo de densidad de corriente. La resistencia entre los conductores es, por definición:",
      },
      {
        t: "eq",
        tex: "R = \\frac{V}{I} = \\frac{-\\displaystyle\\int_L \\mathbf{E} \\cdot d\\mathbf{l}}{\\displaystyle\\oint_S \\mathbf{J} \\cdot d\\mathbf{s}} = \\frac{-\\displaystyle\\int_L \\mathbf{E} \\cdot d\\mathbf{l}}{\\sigma \\displaystyle\\oint_S \\mathbf{E} \\cdot d\\mathbf{s}}.",
      },
      { t: "p", text: "Efectuando el producto $RC$ resulta:" },
      { t: "eq", tex: "\\boxed{RC = \\frac{\\epsilon}{\\sigma}.}" },
      {
        t: "p",
        text: "Para un medio homogéneo, si se conoce la capacidad entre dos conductores se puede obtener la resistencia entre ellos de esta última relación.",
      },
    ],
  },
];

const CH4: Section[] = [
  {
    id: "4.0",
    chapter: "4",
    title: "",
    epigraph: {
      text: "La investigación experimental que estableció la ley de Ampère de la acción mecánica entre corrientes eléctricas es uno de los logros más brillantes de la ciencia. Toda la teoría y la experimentación, parece como si hubieran saltado, completamente desarrolladas y armadas, desde el cerebro del “Newton de la electricidad”. Es perfecta en su forma, e inexpugnable en la precisión, y se resume en una fórmula de la que se pueden deducir todos los fenómenos, y que debe permanecer por siempre como la fórmula cardinal de la electro-dinámica",
      author: "James C. Maxwell, Teoría del calor (1904)",
    },
    blocks: [
      {
        t: "fn",
        n: 1,
        text: "(Edimburgo, Reino Unido; 13 de junio de 1831-Cambridge, Inglaterra; 5 de noviembre de 1879) fue un físico británico conocido principalmente por haber desarrollado la teoría electromagnética clásica, sintetizando todas las anteriores observaciones, experimentos y leyes sobre electricidad, magnetismo y aun sobre óptica, en una teoría consistente. Su trabajo sobre electromagnetismo ha sido llamado la «segunda gran unificación en física», después de la primera llevada a cabo por Isaac Newton. Además se le conoce por la estadística de Maxwell-Boltzmann en la teoría cinética de gases.",
      },
      {
        t: "p",
        text: "Se identifica la existencia de un campo magnético por el efecto que este produce sobre cargas eléctricas en movimiento. De este modo se consideran bajo los mismos principios problemas tales como la aceleración de partículas y las fuerzas que actúan en las máquinas eléctricas. Se demuestra experimentalmente que cuando existe una carga de prueba $q$ en movimiento en un campo magnético caracterizado por una inducción $\\mathbf{B}$, la carga experimenta una fuerza magnética:",
      },
      { t: "eq", tex: "\\mathbf{F}_m = q \; \\mathbf{v} \\times \\mathbf{B}." },
      {
        t: "p",
        text: "Con $[\\mathbf{B}]$ = Tesla (1 T = $10^4$ Gauss) y $[q]$ = Coulomb resulta $[\\mathbf{F}_m]$ = Newton. Si se combina la acción de un campo eléctrico y un campo magnético, la fuerza electromagnética resultante es:",
      },
      {
        t: "eq",
        tex: "\\mathbf{F} = \\mathbf{F}_e + \\mathbf{F}_m = q\\left(\\mathbf{E} + \\mathbf{v} \\times \\mathbf{B}\\right),",
      },
      {
        t: "p",
        text: "conocida como ecuación de la “Fuerza de Lorentz” que se comprueba experimentalmente y no se deriva de otros postulados. Una carga en movimiento constituye una corriente y esta a su vez es fuente de un campo magnético. Las ecuaciones que, en un espacio sin corriente, caracterizan un campo magnético invariable respecto al tiempo son:",
      },
      {
        t: "eq",
        tex: "\\nabla \\times \\mathbf{H} = 0 \\qquad\\qquad\\qquad \\nabla \\cdot \\mathbf{B} = 0.",
        num: "4.1",
      },
      {
        t: "p",
        text: "Con excepción de los materiales ferromagnéticos (níquel, cobalto, hierro y sus aleaciones) la permeabilidad $\\mu$ de las sustancias es muy aproximadamente la del espacio libre, $\\mu_0 = 4\\pi \\cdot 10^{-7}$ H/m. Las ecuaciones 4.1 son las ecuaciones de la “magnetostática”, muy similares a las de las electrostática, pero con la diferencia que en la naturaleza no hay cargas magnéticas libres ($\\nabla \\cdot \\mathbf{B} = 0$). Sus correlaciones integrales a través de los teoremas del cálculo vectorial son:",
      },
      {
        t: "eq",
        tex: "\\oint_L \\mathbf{H} \\cdot \\mathbf{d}l = 0 \\qquad\\qquad\\qquad \\oint_S \\mathbf{B} \\cdot \\mathbf{d}s = 0.",
        num: "4.2",
      },
      {
        t: "p",
        text: "La cantidad de líneas de campo que entran a la superficie S es igual a la cantidad de líneas que salen de la misma, esto constituye la “ley de conservación del flujo magnético”.",
      },
    ],
  },
  {
    id: "4.1",
    chapter: "4",
    title: "El campo magnético estacionario",
    blocks: [
      {
        t: "p",
        text: "El campo magnético en regiones donde existe corriente se describe por:",
      },
      {
        t: "eq",
        tex: "\\nabla \\times \\mathbf{H} = \\mathbf{J} \\qquad\\qquad\\qquad \\nabla \\cdot \\mathbf{B} = 0.",
        num: "4.3",
      },
      {
        t: "p",
        text: "donde $\\mathbf{J}$ es la densidad de corriente de conducción y se caracteriza por la condición $\\nabla \\cdot \\mathbf{J} = 0$ (y $\\frac{\\partial \\rho_v}{\\partial t} = 0$), o sea es la condición de corriente estacionaria. Las ecuaciones 4.3 describen al campo magnético estacionario, un caso de este campo es el producido por la corriente continua prefijada. Las correlaciones integrales del sistema 4.3 son:",
      },
      {
        t: "eq",
        tex: "\\oint_L \\mathbf{H} \\cdot \\mathbf{d}l = I \\qquad\\qquad\\qquad \\oint_S \\mathbf{B} \\cdot \\mathbf{d}s = 0.",
        num: "4.4",
      },
      { t: "p", text: "con" },
      { t: "eq", tex: "I = \\int_S \\mathbf{J} \\cdot \\mathbf{d}s." },
      {
        t: "p",
        text: "La ecuación $\\oint_L \\mathbf{H} \\cdot \\mathbf{d}l = I$ es la conocida Ley de Ampere de la corriente total: “la circulación de la intensidad de campo magnético a través de una trayectoria cerrada es igual a la corriente total que fluye a través de la superficie limitada por la trayectoria”. Es usual expresar esta ley como:",
      },
      {
        t: "eq",
        tex: "\\oint_{L=\\partial S} \\mathbf{B} \\cdot \\mathbf{d}l = \\mu_0 I",
      },
      { t: "p", text: "para el espacio libre o un medio no magnético." },
    ],
  },
  {
    id: "4.2",
    chapter: "4",
    title: "El campo electromagnético estacionario",
    blocks: [
      {
        t: "p",
        text: "Si en las ecuaciones generales de Maxwell se deja la exigencia que el campo sea estacionario, esto es $\\nabla \\cdot \\mathbf{J} = 0$ con $\\frac{\\partial \\rho_v}{\\partial t} = 0$, se obtienen las ecuaciones del campo electromagnético estacionario (independiente del tiempo):",
      },
      {
        t: "eq",
        tex: "\\begin{aligned}\\nabla \\times \\mathbf{E} &= 0 & \\qquad\\qquad \\nabla \\times \\mathbf{H} &= \\mathbf{J}\\\\ \\nabla \\cdot \\mathbf{D} &= \\rho_v & \\nabla \\cdot \\mathbf{B} &= 0\\\\ \\mathbf{D} &= \\epsilon \\mathbf{E} & \\mathbf{B} &= \\mu \\mathbf{H}\\end{aligned}",
      },
      { t: "eq", tex: "\\mathbf{J} = \\sigma \\mathbf{E}", num: "4.5" },
      { t: "p", text: "Las ecuaciones integrales de campo son:" },
      {
        t: "eq",
        tex: "\\begin{aligned}\\oint_L \\mathbf{E} \\cdot \\mathbf{d}l &= 0 & \\qquad\\qquad \\oint_L \\mathbf{H} \\cdot \\mathbf{d}l &= I\\\\ \\oint_S \\mathbf{D} \\cdot \\mathbf{d}s &= Q & \\oint_S \\mathbf{B} \\cdot \\mathbf{d}s &= 0\\end{aligned}",
      },
      {
        t: "p",
        text: "Las ecuaciones que describen a la electrostática y a la magnetostática son independientes, pero en el caso del campo estacionario dichas ecuaciones no son independientes. Efectivamente, la intensidad de campo eléctrico E está relacionada con el vector densidad de corriente $\\mathbf{J}$ que está incluido en las ecuaciones de campo magnético estacionario. El conjunto de ecuaciones 4.5 caracterizan los campos eléctrico y magnético para la corriente continua. Ahora, en el interior de los cuerpos conductores,$\\mathbf{E} \\neq \\mathbf{0}$ lo que es consecuencia directa de $\\mathbf{J} \\neq \\mathbf{0}$; y ya que las corrientes también pasan a lo largo de las fronteras entre los conductores y el medio dieléctrico, estas superficies ya no son equipotenciales. Efectivamente, según la ecuación $\\mathbf{J} = \\sigma \\mathbf{E}$, para $\\mathbf{J} \\neq \\mathbf{0}$ y $\\sigma \\neq 0$ obligatoriamente $\\mathbf{E} \\neq \\mathbf{0}$. Y si la corriente pasa a lo largo de una superficie $S$ de un cuerpo conductor habrá una componente eléctrica tangencial $E_\\tau = -\\frac{\\partial V}{\\partial \\tau}$, por lo que en $S$ el potencial $V$ varía. El campo electromagnético estacionario, en condiciones reales, debe mantenerse por fuerzas exteriores que consumen energía de procedencia no electromagnética; la corriente continua junto con su campo solo existe al haber fuerzas exteriores electromotrices. Entre los procesos electromagnéticos variables respecto al tiempo son relativamente sencillos los “cuasiestacionarios”, próximos a los estacionarios, es decir que transcurren con suficiente lentitud (al parecer invariables). A estos procesos pertenece la teoría de circuitos de corriente alterna. El concepto de circuito de corriente alterna conserva su sentido mientras sea posible despreciar el retardo de un proceso electromagnético que se propaga por el espacio. Suponiendo que se ha estudiado cierto campo electromagnético estacionario, es decir, se han hallado las funciones de las coordenadas $\\mathbf{E}\\left(\\mathbf{x}\\right)$ y $\\mathbf{H}\\left(\\mathbf{x}\\right)$ es posible representarse una variación tan lenta de la corriente que el campo electromagnético variará junto con ella sólo por su valor, conservando su distribución en el espacio, o sea:",
      },
      {
        t: "eq",
        tex: "\\mathbf{E}\\left(\\mathbf{x}; t\\right) \\cong f\\left(t\\right) \\mathbf{E}\\left(\\mathbf{x}\\right) \\qquad\\qquad\\qquad \\mathbf{H}\\left(\\mathbf{x}; t\\right) \\cong f\\left(t\\right) \\mathbf{H}\\left(\\mathbf{x}\\right).",
      },
      {
        t: "p",
        text: "Siendo $\\mathbf{E}\\left(\\mathbf{x}\\right)$ y $\\mathbf{H}\\left(\\mathbf{x}\\right)$ las funciones vectoriales de campo y $f\\left(t\\right)$ expresa la ley de variación de la corriente. En esta sencilla consideración se basa la teoría de los fenómenos cuasiestacionarios a la cuál pertenece la teoría de los circuitos de corriente alterna.",
      },
    ],
  },
  {
    id: "4.3",
    chapter: "4",
    title: "Potencial vectorial magnético",
    blocks: [
      {
        t: "p",
        text: "Al determinar el campo magnético de la corriente estacionaria se introduce la función vectorial $\\mathbf{A}$, llamada potencial vectorial magnético:",
      },
      {
        t: "eq",
        tex: "\\nabla \\cdot \\mathbf{B} = 0 \\Rightarrow \\mathbf{B} = \\nabla \\times \\mathbf{A}.",
        num: "4.6",
      },
      {
        t: "p",
        text: "Al considerar $\\mathbf{A}$ se permite cierta arbitrariedad, es decir, de la expresión 4.6 se deduce que el potencial vectorial puede modificarse sin alterar $\\mathbf{B}$. En efecto, si se realiza la transformación $\\mathbf{A}' = \\mathbf{A} + \\nabla\\psi$ (con $\\psi$ campo escalar) y se considera la identidad vectorial $\\nabla \\times \\left(\\nabla\\psi\\right) = 0$ se obtiene:",
      },
      {
        t: "eq",
        tex: "\\mathbf{B} = \\nabla \\times \\mathbf{A}' = \\nabla \\times \\left(\\mathbf{A} + \\nabla\\psi\\right) = \\nabla \\times \\mathbf{A} + \\nabla \\times \\nabla\\psi = \\nabla \\times \\mathbf{A}.",
      },
      {
        t: "p",
        text: "Si se aplica la definición del potencial vectorial magnético al postulado de fuentes vectoriales del campo magnético se tiene:",
      },
      {
        t: "eq",
        tex: "\\begin{aligned}\\nabla \\times \\mathbf{B} &= \\mu_0 \\mathbf{J}\\\\ \\nabla \\times \\left(\\nabla \\times \\mathbf{A}\\right) &= \\mu_0 \\mathbf{J}\\\\ \\nabla\\left(\\nabla \\cdot \\mathbf{A}\\right) - \\nabla^2 \\mathbf{A} &= \\mu_0 \\mathbf{J}.\\end{aligned}",
        num: "4.7",
      },
      {
        t: "p",
        text: "A causa de la arbitrariedad mencionada es posible sobreponer una condición complementaria, $\\nabla \\cdot \\mathbf{A} = 0$, obteniéndose de 4.7 la ecuación vectorial de Poisson, la cual se compone de tres ecuaciones escalares simultáneas (por ejemplo, en coordenadas cartesianas):",
      },
      {
        t: "eq",
        tex: "\\nabla^2 \\mathbf{A} = -\\mu_0 \\mathbf{J} \\begin{cases}\\nabla^2 A_x &= -\\mu_0 J_x\\\\ \\nabla^2 A_y &= -\\mu_0 J_y\\\\ \\nabla^2 A_z &= -\\mu_0 J_z\\end{cases}",
        num: "4.8",
      },
      {
        t: "p",
        text: "La solución para 4.8 para una región infinita $V$ para la corriente limitada en el espacio es:",
      },
      {
        t: "eq",
        tex: "\\mathbf{A} = \\frac{\\mu_0}{4\\pi} \\int_V \\frac{\\mathbf{J}}{R} \\, dV.",
        num: "4.9",
      },
      {
        t: "p",
        text: "Esta expresión permite, según la distribución prefijada de la corriente en un medio homogéneo, calcular el potencial vectorial $\\mathbf{A}$ y seguidamente por la expresión 4.6 determinar el campo magnético. Como conclusión se obtiene una importante expresión integral que contiene el potencial vectorial; el flujo magnético que se establece por cualquier superficie $S$ limitada por el contorno $C$ es:",
      },
      {
        t: "eq",
        tex: "\\Phi_B = \\int_S \\mathbf{B} \\cdot d\\mathbf{S} = \\int_S \\nabla \\times \\mathbf{A} \\cdot d\\mathbf{S} = \\oint_{C=\\partial S} \\mathbf{A} \\cdot d\\mathbf{l}",
      },
      {
        t: "eq",
        tex: "\\Phi_B = \\oint_{C=\\partial S} \\mathbf{A} \\cdot d\\mathbf{l}",
      },
      {
        t: "p",
        text: "El flujo magnético que atraviesa la superficie $S$ está determinado por la circulación del potencial vectorial a lo largo del contorno $C$ que limita a $S$. Si a una corriente $I$ que pasa a lo largo de cierta línea $L$, se puede describir como la corriente en cierto volumen $V$ y tomamos la región $V$ en forma de un conductor en cuya sección transversal dicha corriente se distribuye uniformemente:",
      },
      {
        t: "fig",
        src: "/notes/fig/4-01.webp",
        num: "4.1",
        caption:
          "Densidad de corriente uniforme en un conductor y el potencial vectorial resultante.",
      },
      {
        t: "eq",
        tex: "\\mathbf{J} \\, dV = \\mathbf{J} S \\, dl = J S \\, d\\mathbf{l} = I \\, d\\mathbf{l}.",
        num: "4.10",
      },
      {
        t: "p",
        text: "Se puede considerar lineal la corriente de un conductor de sección transversal constante si la longitud del conductor y la distancia al punto de observación superan estimablemente el diámetro de la sección transversal. Reemplazando 4.10 en 4.9, el potencial vectorial de la corriente lineal se puede calcular como:",
      },
      {
        t: "eq",
        tex: "\\mathbf{A} = \\frac{\\mu_0 I}{4\\pi} \\int_L \\frac{d\\mathbf{l}}{R}",
      },
      {
        t: "p",
        text: "la cual es la expresión más frecuentemente utilizada en los cálculos. El campo magnético resulta entonces:",
      },
      {
        t: "eq",
        tex: "\\begin{aligned}\\mathbf{B} &= \\nabla \\times \\mathbf{A} = \\nabla \\times \\frac{\\mu_0 I}{4\\pi} \\int_L \\frac{d\\mathbf{l}}{R}\\\\ \\mathbf{B} &= \\frac{\\mu_0 I}{4\\pi} \\int_L \\nabla \\times \\frac{d\\mathbf{l}}{R}.\\end{aligned}",
      },
      {
        t: "p",
        text: "Operando la expresión $\\nabla \\times \\frac{d\\mathbf{l}}{R} = \\frac{d\\mathbf{l} \\times \\mathbf{a}_R}{R^2}$ resulta la ley de Biot-Savart$^{2}$:",
      },
      {
        t: "fn",
        n: 2,
        text: "Por identidad vectorial: $\\nabla \\times \\frac{d\\mathbf{l}}{R} = \\frac{1}{R}\\left(\\nabla \\times d\\mathbf{l}\\right) + \\left(\\nabla \\frac{1}{R}\\right) \\times d\\mathbf{l}$, luego $\\nabla \\times d\\mathbf{l} = \\mathbf{0}$ y $\\nabla \\frac{1}{R} = -\\frac{\\mathbf{a}_R}{R^2}$.",
      },
      {
        t: "eq",
        tex: "\\mathbf{B} = \\frac{\\mu_0 I}{4\\pi} \\int_L \\frac{d\\mathbf{l} \\times \\mathbf{R}}{R^3}.",
      },
      {
        t: "p",
        text: "De su enunciación diferencial se desprende la afirmación de que cada elemento de corriente crea un diferencial de campo en $P$ a una distancia $R$ del elemento $d\\mathbf{l}$:",
      },
      {
        t: "eq",
        tex: "d\\mathbf{B} = \\frac{\\mu_0 I}{4\\pi R^3} \\, d\\mathbf{l} \\times \\mathbf{R}.",
      },
      {
        t: "p",
        text: "Sea el campo $\\mathbf{A}$ creado por la corriente lineal de dirección $z$; entonces $\\mathbf{A} = A_z \\mathbf{a}_z$:",
      },
      {
        t: "eq",
        tex: "\\mathbf{B} = B_x \\mathbf{a}_x + B_y \\mathbf{a}_y = \\nabla \\times \\mathbf{A} = \\frac{\\partial A_z}{\\partial y} \\, \\mathbf{a}_x - \\frac{\\partial A_z}{\\partial x} \\, \\mathbf{a}_y.",
      },
      {
        t: "p",
        text: "Las líneas de campo del campo magnético $\\mathbf{B}$ se describen por la ecuación diferencial:",
      },
      {
        t: "eq",
        tex: "\\begin{aligned}\\frac{dy}{dx} &= \\frac{B_y}{B_x}\\\\ B_x dy &= B_y dx\\\\ \\frac{\\partial A_z}{\\partial y} \\, dy &= -\\frac{\\partial A_z}{\\partial x} \\, dx\\\\ \\frac{\\partial A_z}{\\partial x} \\, dx + \\frac{\\partial A_z}{\\partial y} \\, dy &= dA = 0.\\end{aligned}",
      },
      {
        t: "p",
        text: "Es decir, el lugar geométrico de las líneas de campo del campo magnético satisfacen la condición de potencial vectorial magnético constante.",
      },
    ],
  },
  {
    id: "4.4",
    chapter: "4",
    title: "Ejemplos de aplicación",
    blocks: [
      { t: "h", id: "4.4.1", text: "La línea bifilar" },
      {
        t: "p",
        text: "Considérese una corriente lineal en un conductor infinitamente largo; el potencial vectorial resulta:",
      },
      {
        t: "eq",
        tex: "\\mathbf{A} = \\frac{\\mu_0 I}{4\\pi} \\int_{-\\infty}^{\\infty} \\frac{dz}{\\sqrt{r^2 + z^2}}.",
      },
      {
        t: "p",
        text: "Esta integral diverge, por lo cual no puede utilizarse para calcular $\\mathbf{A}$; sin embargo se ha visto que en el caso de la corriente infinita de dirección $z$ es:",
      },
      {
        t: "eq",
        tex: "\\begin{aligned}\\mathbf{B} = \\frac{\\mu_0 I}{2\\pi r} \\, \\mathbf{a}_\\varphi &= \\nabla \\times \\mathbf{A} = \\frac{1}{r} \\frac{\\partial A_z}{\\partial \\varphi} \\, \\mathbf{a}_r - \\frac{\\partial A_z}{\\partial r} \\, \\mathbf{a}_\\varphi\\\\ \\frac{\\mu_0 I}{2\\pi r} &= -\\frac{dA_z}{dr}\\\\ A_z &= -\\frac{\\mu_0 I}{2\\pi} \\ln\\left(r\\right) + C\\end{aligned}",
      },
      {
        t: "p",
        text: "Si se elige una referencia para $\\mathbf{A}$ de modo que $A_z = 0$ si $r = r_0$ se obtiene para una corriente infinita:",
      },
      {
        t: "eq",
        tex: "0 = -\\frac{\\mu_0 I}{2\\pi} \\ln\\left(r_0\\right) + C \;\; \\therefore \;\; C = \\frac{\\mu_0 I}{2\\pi} \\ln\\left(r_0\\right)",
      },
      {
        t: "eq",
        tex: "\\boxed{\\mathbf{A} = \\frac{\\mu_0 I}{2\\pi} \\ln\\left(\\frac{r_0}{r}\\right) \; \\mathbf{a}_z.}",
      },
      {
        t: "p",
        text: "Considerando la línea bifilar, el potencial vectorial se obtiene por superposición de efectos:",
      },
      {
        t: "eq",
        tex: "\\mathbf{A} = \\frac{\\mu_0 I}{2\\pi} \\ln\\left(\\frac{r_0}{r_1}\\right) \; \\mathbf{a}_z - \\frac{\\mu_0 I}{2\\pi} \\ln\\left(\\frac{r_0}{r_2}\\right) \; \\mathbf{a}_z.",
      },
      {
        t: "eq",
        tex: "\\boxed{\\mathbf{A} = \\frac{\\mu_0 I}{2\\pi} \\ln\\left(\\frac{r_2}{r_1}\\right) \; \\mathbf{a}_z.}",
      },
      { t: "p", text: "Las líneas de potencial constante satisfacen:" },
      {
        t: "eq",
        tex: "d\\mathbf{A} = \\mathbf{0} \\Leftrightarrow \\frac{r_2}{r_1} = k = \\frac{\\sqrt{\\left(x - d\\right)^2 + y^2}}{\\sqrt{\\left(x + d\\right)^2 + y^2}},",
      },
      {
        t: "p",
        text: "ecuación de circunferencias desplazadas sobre el eje $x$, es la misma condición que cumplen las líneas equipotenciales de la línea bifilar. Por la condición anterior entonces las líneas de campo $\\mathbf{B}$ para la línea bifilar coinciden con las circunferencias desplazadas con centro en el eje $x$:",
      },
      {
        t: "eq",
        tex: "\\begin{aligned}k^2 \\left[\\left(x + d\\right)^2 + y^2\\right] &= \\left(x - d\\right)^2 + y^2\\\\ k^2 x^2 + 2k^2 d x + k^2 d^2 + k^2 y^2 &= x^2 - 2 d x + d^2 + y^2\\\\ \\left(k^2 - 1\\right) x^2 + 2d \\left(k^2 + 1\\right) x + \\left(k^2 - 1\\right) y^2 &= -d^2 \\left(k^2 - 1\\right).\\end{aligned}",
      },
      { t: "p", text: "Si $|k| \\neq 1$:" },
      {
        t: "eq",
        tex: "\\begin{aligned}x^2 + 2d \\left(\\frac{k^2 + 1}{k^2 - 1}\\right) x + y^2 &= -d^2\\\\ x^2 + 2Gx + y^2 + G^2 &= G^2 - d^2\\\\ \\left(x + G\\right)^2 + y^2 &= G^2 - d^2\\end{aligned}",
      },
      { t: "p", text: "Si $|k| = 1$:" },
      {
        t: "eq",
        tex: "\\begin{aligned}\\left(x + d\\right)^2 + y^2 &= \\left(x - d\\right)^2 + y^2\\\\ |x + d| = |x - d| &\\Rightarrow x = 0.\\end{aligned}",
      },
      {
        t: "fig",
        src: "/notes/fig/4-02.webp",
        num: "4.2",
        caption: "Líneas equipotenciales magnéticos de la línea bifilar.",
      },
    ],
  },
  {
    id: "4.5",
    chapter: "4",
    title: "Energía magnética",
    blocks: [
      {
        t: "p",
        text: "Al haber en el espacio un campo magnético, en él está distribuida la energía almacenada en dicho campo, cuya densidad es:",
      },
      {
        t: "eq",
        tex: "w_M = \\frac{1}{2} \\mathbf{H} \\cdot \\mathbf{B} = \\frac{1}{2} \\mu H^2.",
      },
      {
        t: "p",
        text: "La energía de un campo magnético estacionario ubicado en cierta región $V$ y aplicando el concepto de potencial vectorial, será entonces:",
      },
      {
        t: "eq",
        tex: "W_M = \\frac{1}{2} \\int_V \\mathbf{H} \\cdot \\mathbf{B} \\, dV = \\frac{1}{2} \\int_V \\mathbf{H} \\cdot \\left(\\nabla \\times \\mathbf{A}\\right) dV.",
      },
      {
        t: "p",
        text: "Aplicando la identidad vectorial $\\nabla \\cdot \\left(\\mathbf{A} \\times \\mathbf{H}\\right) = \\mathbf{H} \\cdot \\left(\\nabla \\times \\mathbf{A}\\right) - \\mathbf{A} \\cdot \\left(\\nabla \\times \\mathbf{H}\\right)$ resulta:",
      },
      {
        t: "eq",
        tex: "W_M = \\frac{1}{2} \\int_V \\mathbf{H} \\cdot \\left(\\nabla \\times \\mathbf{A}\\right) dV = \\frac{1}{2} \\int_V \\nabla \\cdot \\left(\\mathbf{A} \\times \\mathbf{H}\\right) dV + \\frac{1}{2} \\int_V \\mathbf{A} \\cdot \\left(\\nabla \\times \\mathbf{H}\\right) dV,",
      },
      { t: "p", text: "entonces:" },
      {
        t: "eq",
        tex: "W_M = \\frac{1}{2} \\oint_{S=\\partial V} \\left(\\mathbf{A} \\times \\mathbf{H}\\right) \\cdot d\\mathbf{s} + \\frac{1}{2} \\int_V \\mathbf{A} \\cdot \\mathbf{J} \\, dV.",
      },
      {
        t: "p",
        text: "Para definir la energía total del campo magnético estacionario hay que extender la integración por todo el espacio, es decir, hacer trasladar la frontera $S$ de la región $V$ al infinito tomando, por ejemplo, el límite del radio de una superficie esférica $R \\to \\infty$. En tal caso la integral de superficie se anula, ya que de acuerdo a la ley de Biot-Savart $\\mathbf{A}$ decrece según $R^{-1}$ y $\\mathbf{H}$ según $R^{-2}$, mientras que $S$ se incrementa según $R^2$. De este modo la energía total del campo magnético estacionario resulta:",
      },
      {
        t: "eq",
        tex: "W_M = \\frac{1}{2} \\int_V \\mathbf{A} \\cdot \\mathbf{J} \\, dV.",
      },
      {
        t: "p",
        text: "donde $V$ significa todo el espacio, aunque en realidad es una región de corriente, ya que la expresión subintegral se reduce a cero junto con la densidad de corriente $J$.",
      },
    ],
  },
  {
    id: "4.6",
    chapter: "4",
    title: "Inductancia magnética",
    blocks: [
      {
        t: "p",
        text: "Tomando una corriente lineal $I$, que pasa por el contorno cerrado $C$, resulta $\\mathbf{J} \\, dV = I d\\mathbf{l}$:",
      },
      {
        t: "eq",
        tex: "\\begin{aligned}W_M &= \\frac{1}{2} I \\oint_C \\mathbf{A} \\cdot \\, d\\mathbf{l}\\\\ W_M &= \\frac{1}{2} I \\Phi_M.\\end{aligned}",
      },
      {
        t: "p",
        text: "En realidad no hay corrientes lineales ideales y las fórmulas escritas pueden considerarse como relaciones aproximadas para corrientes reales, cercanas a las lineales, (corrientes en conductores de pequeño grosor). Además en calidad de contorno $C$ es admisible tomar, por ejemplo, una línea en la superficie del conductor. Si el medio es lineal, se define un coeficiente de proporcionalidad entre el flujo y la corriente: la inductancia.",
      },
      { t: "eq", tex: "L = \\frac{\\Phi_M}{I}." },
      {
        t: "p",
        text: "La inductancia muestra el flujo creado por cada ampere de corriente que circula, en un contorno $C$. Cuando la distribución de corriente tiene la forma de único circuito con corriente total $I$, frecuentemente se escribe:",
      },
      { t: "eq", tex: "\\boxed{W_M = \\frac{1}{2} L I^2.}" },
      {
        t: "p",
        text: "Considérense dos espiras cerradas $C_1$ y $C_2$ que limitan las superficies $S_1$ y $S_2$ respectivamente.",
      },
      {
        t: "fig",
        src: "/notes/fig/4-03.webp",
        num: "4.3",
        caption: "Espiras acopladas magnéticamente.",
      },
      {
        t: "p",
        text: "Cuando circula una corriente $I_1$ en $C_1$, se creará un campo magnético $B_1$. Parte del flujo magnético ocasionado por $B_1$ estará ligado a $C_2$, es decir, pasará a través de la superficie $S_2$ limitada por $C_2$:",
      },
      {
        t: "eq",
        tex: "\\Phi_{12} = \\int_{S_2} \\mathbf{B_1} \\cdot d\\mathbf{s_2}.",
      },
      {
        t: "p",
        text: "A partir de Biot-Savart, $B_1$ es proporcional a $I_1$, por tanto $\\Phi_{12}$ es directamente proporcional a $I_1$:",
      },
      { t: "eq", tex: "\\Phi_{12} = L_{12} I_1." },
      {
        t: "p",
        text: "La constante de proporcionalidad $L_{12}$ se denomina inductancia mutua entre las espiras $C_1$ y $C_2$. Si el circuito $C_2$ tiene $N_2$ vueltas, el flujo ligado a $C_2$ (o flujo total sobre la superficie $S_2$) es:",
      },
      {
        t: "eq",
        tex: "\\begin{aligned}\\lambda_{12} &= N_2 \\Phi_{12}\\\\ \\lambda_{12} &= L_{12} I_1\\\\ L_{12} = \\frac{\\lambda_{12}}{I_1} &= \\frac{N_2}{I_1} \\int_{S_2} \\mathbf{B_1} \\cdot d\\mathbf{s_2}.\\end{aligned}",
      },
      {
        t: "p",
        text: "La inductancia mutua entre dos circuitos es el flujo magnético ligado con un circuito por unidad de corriente en el otro. Una parte del flujo magnético producido por $I_1$ está ligado únicamente a $C_1$ y no a $C_2$; el flujo total ligado a $C_1$, causado por $I_1$, es:",
      },
      { t: "eq", tex: "\\lambda_{11} = N_1 \\Phi_{11} > N_1 \\Phi_{12}" },
      {
        t: "p",
        text: "La autoinductancia (o inductancia propia), del circuito $C_1$, se define como el flujo magnético ligado por unidad de corriente en el propio circuito, es decir:",
      },
      {
        t: "eq",
        tex: "L_{11} = \\frac{\\lambda_{11}}{I_1} = \\frac{N_1}{I_1} \\int_{S_1} \\mathbf{B_1} \\cdot d\\mathbf{s_1}.",
      },
      {
        t: "p",
        text: "La inductancia propia de un circuito depende de la forma geométrica y la disposición física del conductor que constituye la espira o el circuito, así como de la permeabilidad del medio. En el caso de un medio lineal, la autoinductancia no depende de la corriente en la espira o circuito. Un conductor dispuesto en forma adecuada, para proporcionar cierta cantidad de autoinductancia, se conoce como inductor y puede almacenar energía magnética.",
      },
    ],
  },
  {
    id: "4.7",
    chapter: "4",
    title: "Fuerzas y pares magnéticos",
    blocks: [
      {
        t: "p",
        text: "Una carga $q$ que se mueve con velocidad $\\mathbf{v}$ en un campo magnético de inducción $\\mathbf{B}$ experimenta una fuerza de origen magnético $\\mathbf{F}_m$ indicada por la expresión de Lorentz:",
      },
      { t: "eq", tex: "\\mathbf{F}_m = q \; \\mathbf{v} \\times \\mathbf{B}." },
      {
        t: "p",
        text: "Considérese un elemento de conductor $dl$ con sección transversal $S$. Si hay $N$ electrones por unidad de volumen que se mueven con velocidad $\\mathbf{v}$ en la dirección de $d\\mathbf{l}$, la fuerza magnética sobre el elemento diferencial es:",
      },
      {
        t: "eq",
        tex: "\\begin{aligned}d\\mathbf{F}_m &= -\\left(N e S \\, dl\\right) \\mathbf{v} \\times \\mathbf{B}\\\\ d\\mathbf{F}_m &= -\\left(N e S v\\right) d\\mathbf{l} \\times \\mathbf{B}\\end{aligned}",
      },
      {
        t: "p",
        text: "Entonces, la fuerza magnética sobre un circuito cerrado $C$ por el que circula una corriente $I$ en un campo magnético $\\mathbf{B}$ es:",
      },
      {
        t: "eq",
        tex: "\\boxed{\\mathbf{F}_m = I \\oint_C d\\mathbf{l} \\times \\mathbf{B}.}",
      },
      {
        t: "p",
        text: "Cuando hay dos circuitos por los que circulan corrientes $I_1$ e $I_2$ respectivamente, la situación es análoga a la de un circuito por el que circula una corriente en el campo magnético creado por el otro (figura 4.4).",
      },
      {
        t: "p",
        text: "En presencia de un campo $\\mathbf{B}_{12}$ creado por la corriente $I_1$ en $C_1$, la fuerza $\\mathbf{F}_{12}$ sobre el circuito $C_2$ puede escribirse como:",
      },
      {
        t: "eq",
        tex: "\\mathbf{F}_{12} = I_2 \\oint_{C_2} d\\mathbf{l}_2 \\times \\mathbf{B}_{12},",
        num: "4.11",
      },
      {
        t: "p",
        text: "donde $\\mathbf{B}_{12}$ es, a partir de la ley de Biot-Savart:",
      },
      {
        t: "fig",
        src: "/notes/fig/4-04.webp",
        num: "4.4",
        caption: "Fuerzas entre corrientes eléctricas.",
      },
      {
        t: "eq",
        tex: "\\mathbf{B}_{12} = \\frac{\\mu_0 I_1}{4\\pi} \\oint_{C_1} \\frac{d\\mathbf{l}_1 \\times \\mathbf{a}_{R12}}{R_{12}^2}.",
        num: "4.12",
      },
      { t: "p", text: "Combinando las expresiones 4.11 y 4.12:" },
      {
        t: "eq",
        tex: "\\mathbf{F}_{12} = \\frac{\\mu_0}{4\\pi} I_1 I_2 \\oint_{C_2} \\oint_{C_1} \\frac{d\\mathbf{l}_2 \\times \\left(d\\mathbf{l}_1 \\times \\mathbf{a}_{R12}\\right)}{R_{12}^2},",
      },
      {
        t: "p",
        text: "resulta la ley de la fuerza de Ampère entre dos circuitos por los que circulan corrientes (presentada en 1.820).",
      },
      {
        t: "p",
        text: "La fuerza $\\mathbf{F}_{21}$ sobre un circuito $C_1$ debido al campo magnético ocasionado por la corriente $I_2$ en $C_2$, se obtiene también a partir de la ley de fuerza de Ampère con solo intercambiar 1 y 2 en los subíndices. La tercer ley de Newton que rige la acción y reacción asegura que: $\\mathbf{F}_{12} = -\\mathbf{F}_{21}$.",
      },
      {
        t: "p",
        text: "Supóngase el desplazamiento diferencial virtual $d\\mathbf{l}$ de uno de los circuitos por los que circulan corrientes, sin que se produzca cambio en el flujo ligado (figura 4.5); el trabajo mecánico $\\mathbf{F} \\cdot d\\mathbf{l}$ realizado por el sistema es a expensas de una reducción de la energía magnética $W_M$ almacenada.",
      },
      {
        t: "fig",
        src: "/notes/fig/4-05.webp",
        num: "4.5",
        caption: "Fuerza y energía magnética.",
      },
      {
        t: "p",
        text: "Aquí $\\mathbf{F}_\\phi$ denota la fuerza en la condición de flujo constante.",
      },
      {
        t: "eq",
        tex: "\\mathbf{F}_\\phi \\cdot d\\mathbf{l} = -dW_M = -\\left(\\nabla W_M\\right) \\cdot d\\mathbf{l}",
      },
      { t: "eq", tex: "\\boxed{\\mathbf{F}_\\phi = -\\nabla W_M.}" },
      {
        t: "p",
        text: "Esta expresión es en realidad tres expresiones espaciales, por ejemplo coordenadas cartesianas es:",
      },
      {
        t: "eq",
        tex: "\\begin{aligned}F_{\\phi x} &= -\\frac{\\partial W_M}{\\partial x}\\\\ F_{\\phi y} &= -\\frac{\\partial W_M}{\\partial y}\\\\ F_{\\phi z} &= -\\frac{\\partial W_M}{\\partial z}\\end{aligned}",
      },
      {
        t: "p",
        text: "Pueden obtenerse expresiones similares en otras sistemas coordenados. Si el circuito está restringido a girar sobre un eje, por ejemplo el $z$, el trabajo mecánico realizado por el sistema será $T_{\\phi z} d\\varphi$ con $T_{\\phi z}$ par magnético:",
      },
      {
        t: "eq",
        tex: "T_{\\phi z} = -\\frac{\\partial W_M}{\\partial \\varphi}",
      },
    ],
  },
  {
    id: "4.8",
    chapter: "4",
    title: "El campo magnético en medios materiales",
    blocks: [
      { t: "h", id: "4.8.1", text: "Efecto del medio material" },
      {
        t: "p",
        text: "La introducción de medios materiales en el estudio del magnetismo tiene consecuencias muy diferentes a las de la electrostática. Cuando tratamos con materiales dieléctricos en electrostática, su efecto era el de siempre reducir el campo eléctrico en su interior. En contraste, el efecto de un campo magnético externo en los medios materiales es uno de los siguientes:",
      },
      {
        t: "list",
        items: [
          "Reducir el campo magnético en su interior (materiales diamagnéticos).",
          "Aumentar ligeramente el campo magnético en su interior (materiales paramagnéticos).",
          "Aumentar considerablemente el campo magnético en su interior (materiales ferromagnéticos).",
        ],
      },
      {
        t: "p",
        text: "Estos efectos son causados por la “magnetización” del material, y cada uno se manifestará de acuerdo a la estructura atómica y molecular del mismo.",
      },
      { t: "h", id: "4.8.2", text: "Magnetización" },
      {
        t: "p",
        text: "Los materiales magnetizados se encuentran formados por dipolos magnéticos permanentes o inducidos. Estos dipolos son el resultado del movimiento de los electrones en las órbitas atómicas (que equivalen a una espira), del spin electrónico (momento magnético intrínseco del electrón) y de los momentos magnéticos de los núcleos atómicos. Los dipolos pueden estar orientados al azar o alineados en una misma dirección. En el último caso, se crea en el material un campo magnético neto $\\mathbf{B}_M$. La magnitud que caracteriza el campo magnético de cada dipolo es el momento dipolar $\\mathbf{m}$, el cual representa la facilidad del dipolo para alinearse con un campo magnético externo. El momento dipolar puede obtenerse a partir del campo magnético producido por una espira por la cual circula una corriente $I$:",
      },
      {
        t: "eq",
        tex: "\\mathbf{B} = \\frac{\\mu_0 I b^2}{4R^3} \\left(\\mathbf{a_R} 2\\cos\\left(\\theta\\right) + \\mathbf{a}_\\theta \\operatorname{sen}\\left(\\theta\\right)\\right).",
      },
      {
        t: "p",
        text: "De acuerdo con la figura 4.6, el momento dipolar posee la dirección normal al plano al cual pertenece la espira y su sentido es el positivo recorriendo la misma en forma antihoraria.",
      },
      {
        t: "fig",
        src: "/notes/fig/4-06.webp",
        num: "4.6",
        caption: "Lazo de corriente formando una espira elemental.",
      },
      {
        t: "p",
        text: "Para el caso de una espira plana, el momento dipolar resulta $\\mathbf{m} = A I \\mathbf{a}$. El valor neto por unidad de volumen de los $N$ momentos dipolares que forman el material se denomina magnetización y se simboliza $\\mathbf{M}$:",
      },
      {
        t: "eq",
        tex: "\\mathbf{M} = \\frac{1}{V} \\sum_{i=1}^{N} \\mathbf{m}_i.",
      },
      {
        t: "p",
        text: "Cada dipolo magnético puede asociarse a una pequeña espira de corriente como se observa en la figura 4.8. Si estos se encuentran alineados en el interior del material, la magnetización resulta:",
      },
      {
        t: "eq",
        tex: "\\mathbf{M} = \\frac{N m}{V} \; \\mathbf{a}.",
        num: "4.13",
      },
      {
        t: "p",
        text: "En esta situación, las espiras adyacentes poseen corrientes en sentidos opuestos cuyo efecto neto se cancelan, quedando solamente las corrientes de las espiras superficiales. Por esto, el campo de magnetización neto $\\mathbf{M}$ puede pensarse como el producido por una corriente equivalente $I_{eq}$ en la superficie del material. La condición de equivalencia es que el momento dipolar en ambos casos coincida:",
      },
      {
        t: "fig",
        src: "/notes/fig/4-07.webp",
        num: "4.7",
        caption:
          "Material con dipolos magnéticos el vector magnetización: a) al azar. b) alineados.",
      },
      {
        t: "fig",
        src: "/notes/fig/4-08.webp",
        num: "4.8",
        caption:
          "a) Vista superior del material y los dipolos, b) Corriente equivalente.",
      },
      {
        t: "eq",
        tex: "\\begin{aligned}N m &= A I_{eq}\\\\ I_{eq} &= \\frac{N}{A} m.\\end{aligned}",
      },
      {
        t: "p",
        text: "Considerando un elemento material cilíndrico de largo $L$ y área $A$, el mismo presenta un aspecto similar al de un solenoide en el cual el campo magnético en el interior es $B = \\mu_0 n I$, en donde $n$ es el número de espiras por unidad de longitud. Con $n = 1/L$ resulta:",
      },
      {
        t: "eq",
        tex: "B_M = \\frac{\\mu_0 I_{eq}}{L} = \\frac{\\mu_0 N m}{L A} = \\frac{\\mu_0 N m}{V}.",
        num: "4.14",
      },
      {
        t: "p",
        text: "Remplazando la expresión 4.13 en la 4.14 se obtiene:",
      },
      { t: "eq", tex: "\\mathbf{B}_M = \\mu_0 \\mathbf{M}." },
      {
        t: "p",
        text: "Ahora, el campo magnético total en el interior de un material será la suma (vectorial) del campo magnético externo $\\mathbf{B}_0 = \\mu_0 \\mathbf{H}$ y el debido a la magnetización propia del material:",
      },
      { t: "eq", tex: "\\mathbf{B}_M = \\mathbf{B}_0 + \\mathbf{B}_M." },
      { t: "h", id: "4.8.3", text: "Materiales paramagnéticos" },
      {
        t: "p",
        text: "Los átomos o moléculas que forman los materiales paramagnéticos tienen un momento dipolar propio permanente. En ausencia de campos magnéticos externos, los dipolos de los materiales paramagnéticos nunca se alinean espontáneamente y se encuentran orientados al azar. Por esto, el vector magnetización resultantes es nulo. Sin embargo, cuando aplica un campo externo $\\mathbf{B}_0$ los dipolos del material experiencian un par $\\boldsymbol{\\tau} = \\mathbf{m} \\times \\mathbf{B}_0$ que tiende a alinearlos en la dirección del campo externo. En esta situación, el vector magnetización deja de ser nulo y contribuye al campo magnético total en el interior del material:",
      },
      {
        t: "eq",
        tex: "\\mathbf{B} = \\mathbf{B}_0 + \\mathbf{B}_M = \\mu_0 \\mathbf{H} + \\mu_0 \\mathbf{M} = \\mu_0 \\left(\\mathbf{H} + \\mathbf{M}\\right).",
        num: "4.15",
      },
      {
        t: "p",
        text: "En la mayoría de los materiales paramagnéticos la magnetización $\\mathbf{M}$ resulta proporcional al campo magnético externo, $\\mathbf{M} = \\chi_m \\mathbf{H}$, en donde la constante de proporcionalidad $\\chi_m$ se denomina susceptibilidad magnética. Teniendo en cuenta esto, la expresión 4.15 puede reescribirse como:",
      },
      {
        t: "eq",
        tex: "\\begin{aligned}\\mathbf{B} &= \\mu_0 \\left(\\mathbf{H} + \\chi_m \\mathbf{H}\\right) = \\mu_0 \\left(1 + \\chi_m\\right) \\mathbf{H}\\\\ \\mathbf{B} &= \\mu_0 \\mu_r \\mathbf{H} = \\mu \\mathbf{H}.\\end{aligned}",
      },
      {
        t: "p",
        text: "Se define $\\mu_r = 1 + \\chi_m$ como la permeabilidad relativa del material y es una cantidad adimensional. En los materiales paramagnéticos $\\mu_r > 1$, o lo que es equivalente, $\\chi_m > 0$.",
      },
      { t: "h", id: "4.8.4", text: "Materiales diamagnéticos" },
      {
        t: "p",
        text: "En el caso de materiales en los que no existen dipolos magnéticos permanentes, la presencia de un campo externo induce la formación de los mismos en los átomos o moléculas. Sin embargo, debido a que estos dipolos son inducidos y no existían como en el caso de los materiales paramagnéticos, la orientación de los mismos resulta opuesta al del campo externo, ya que las corrientes de los dipolos tienen a oponerse a la causa que las crea. Como resultado de este fenómeno, la magnetización se opone al campo magnético externo, y el valor de este en el interior del material se ve entonces reducido. En los materiales diamagnéticos $\\mu_r < 1$, o lo que es equivalente, $\\chi_m < 0$.",
      },
      { t: "h", id: "4.8.5", text: "Materiales ferromagnéticos" },
      {
        t: "p",
        text: "En los materiales ferromagnéticos, existe una fuerte interacción entre los momentos dipolares de átomos vecinos. Este efecto no se puede explicar mediante la física clásica, y se necesita de la mecánica cuántica para poder entenderse. La interacción genera dentro del material pequeñas zonas (del orden de décimas de milímetro de extensión) llamadas dominios, en los cuales todos los dipolos se encuentran perfectamente alineados. Bajo la acción de un campo magnético externo, estos dominios se alinean con facilidad y producen una magnetización muy fuerte, según se observa en la figura 4.9.",
      },
      {
        t: "fig",
        src: "/notes/fig/4-09.webp",
        num: "4.9",
        caption: "a) Dominios magnéticos, b) Momentos magnéticos alineados.",
      },
      {
        t: "table",
        caption: "Cuadro 4.1: Resumen de medios materiales.",
        head: ["Material", "$\\chi_m$", "$\\mu_r = 1 + \\chi_m$", "$\\mu$"],
        rows: [
          ["Diamagnético", "$-10^{-5}$ a $-10^{-9}$", "$< 1$", "$< \\mu_0$"],
          ["Paramagnético", "$10^{-5}$ a $10^{-3}$", "$> 1$", "$> \\mu_0$"],
          ["Ferromagnético", "$\\gg 1$", "$\\gg 1$", "$\\gg \\mu_0$"],
        ],
      },
      {
        t: "p",
        text: "El aumento del campo magnético dentro del material puede ser de magnitud considerable, 1.000 o incluso 10.000 veces superior al campo externo aplicado. Es preciso destacar que en el caso de los materiales ferromagnéticos la permeabilidad relativa no es constante, ni la magnetización es proporcional al campo externo:",
      },
      {
        t: "eq",
        tex: "\\mathbf{M} = \\chi_m\\left(H; M_0\\right) \\mathbf{H},",
      },
      {
        t: "p",
        text: "por lo que la susceptibilidad del material dependerá del campo magnético externo aplicado y de la condición de magnetización $M_0$ que poseía el material antes de ser expuesto al campo externo. Esto produce el conocido fenómeno de histéresis magnética de los materiales ferromagnéticos.",
      },
      {
        t: "h",
        id: "4.8.6",
        text: "Condiciones de frontera para campos magnetostáticos",
      },
      {
        t: "p",
        text: "Para resolver problemas relacionados con campos magnéticos en medios que tienen propiedades físicas diferentes, es necesario estudiar las condiciones que deben satisfacer los vectores $\\mathbf{B}$ y $\\mathbf{H}$ en las superficies de separación de los distintos medios.",
      },
      {
        t: "fig",
        src: "/notes/fig/4-10.webp",
        num: "4.10",
        caption: "a) Volumen y superficie de cálculo, b) Camino de cálculo.",
      },
      {
        t: "p",
        text: "A partir de $\\nabla \\cdot \\mathbf{B} = 0$ se llega a la conclusión que la componente normal de $\\mathbf{B}$ es continua a través de una superficie de separación entre los medios 1 y 2. En efecto, considerando la superficie $S$ que es frontera del cilindro de la figura 4.10, el flujo magnético resulta:",
      },
      {
        t: "eq",
        tex: "\\begin{aligned}\\Phi_M &= \\oint_S \\mathbf{B} \\cdot d\\mathbf{s} = 0\\\\ \\Phi_M &= \\int_{\\Delta S_1} \\mathbf{B}_1 \\cdot d\\mathbf{s}_1 + \\int_{\\Delta S_2} \\mathbf{B}_2 \\cdot d\\mathbf{s}_2 + \\int_{\\Delta S_l} \\mathbf{B} \\cdot d\\mathbf{s}_l = 0.\\end{aligned}",
      },
      {
        t: "p",
        text: "Tomando $h \\to 0$ el flujo por la superficie lateral $\\Delta S_l$ se anula resultando:",
      },
      {
        t: "eq",
        tex: "\\Phi_M = \\int_{\\Delta S_1} \\mathbf{B}_1 \\cdot d\\mathbf{s}_1 + \\int_{\\Delta S_2} \\mathbf{B}_2 \\cdot d\\mathbf{s}_2 = \\mathbf{n} \\cdot \\left(\\mathbf{B}_1 \\Delta S - \\mathbf{B}_2 \\Delta S\\right) = 0",
      },
      { t: "eq", tex: "\\boxed{B_{1n} = B_{2n}.}" },
      {
        t: "p",
        text: "Se concluye que la componente del campo magnético normal a la superficie resulta continua.",
      },
      {
        t: "p",
        text: "Por otro lado, de la ecuación de Ampère, $\\oint_{l=\\partial S} \\mathbf{H} \\cdot d\\mathbf{l} = \\int_S \\mathbf{J} \\cdot d\\mathbf{s}$, se tiene:",
      },
      {
        t: "eq",
        tex: "\\oint_{l=\\partial S} \\mathbf{H} \\cdot d\\mathbf{l} = \\int_{\\Gamma_1} \\mathbf{H}_1 \\cdot d\\mathbf{l}_1 + \\int_{\\Gamma_2} \\mathbf{H} \\cdot d\\mathbf{l}_2 + \\int_{\\Gamma_3} \\mathbf{H} \\cdot d\\mathbf{l}_3 + \\int_{\\Gamma_4} \\mathbf{H}_2 \\cdot d\\mathbf{l}_4.",
      },
      {
        t: "p",
        text: "Tomando $h \\to 0$ la circulación por los lados verticales $\\Gamma_2$ y $\\Gamma_3$ se anula resultando:",
      },
      {
        t: "eq",
        tex: "\\oint_{l=\\partial S} \\mathbf{H} \\cdot d\\mathbf{l} = \\int_{\\Gamma_1} \\mathbf{H}_1 \\cdot d\\mathbf{l}_1 + \\int_{\\Gamma_4} \\mathbf{H}_2 \\cdot d\\mathbf{l}_4 = \\int_{\\Gamma} \\left(\\mathbf{H}_1 - \\mathbf{H}_2\\right) \\cdot \\mathbf{t} \\times \\mathbf{n} \; dl.",
        num: "4.16",
      },
      {
        t: "p",
        text: "Por otro lado, el segundo miembro de la ecuación de Ampère resulta:",
      },
      {
        t: "eq",
        tex: "\\int_S \\mathbf{J} \\cdot d\\mathbf{s} = \\int_{\\Gamma} \\mathbf{J}_s \\cdot \\mathbf{t} \; dl.",
        num: "4.17",
      },
      {
        t: "p",
        text: "Finalmente, igualando las expresiones 4.16 y 4.17 y aplicando relaciones vectoriales:",
      },
      {
        t: "eq",
        tex: "\\left(\\mathbf{H}_1 - \\mathbf{H}_2\\right) \\cdot \\mathbf{t} \\times \\mathbf{n} = J_\\tau",
      },
      {
        t: "eq",
        tex: "\\boxed{H_{1 \\perp \\tau} - H_{2 \\perp \\tau} = J_\\tau.}",
      },
      {
        t: "p",
        text: "Se obtiene como conclusión que la componente tangencial a la superficie del campo magnético varia de un medio a otro dependiendo de la densidad superficial de corriente normal a la primera. De no existir corriente superficial, la componente tangencial resulta continua.",
      },
    ],
  },
];

export const PART_3: Section[] = [...CH3, ...CH4];
