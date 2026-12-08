import type { Section } from "../types";

const r = String.raw;

export const PART_1: Section[] = [
  // ------------------------------------------------------------- Capítulo 1
  {
    id: "1.1",
    chapter: "1",
    title: "Introducción",
    epigraph: {
      text: "«No acepto ningún principio de la física que no sea también aceptado en las matemáticas»",
      author: "René Descartes",
    },
    blocks: [
      {
        t: "fn",
        n: 1,
        text: "También llamado Renatus Cartesius (en escritura latina) (La Haye en Touraine, Turena; 31 de marzo de 1596-Estocolmo, Suecia; 11 de febrero de 1650), fue un filósofo, matemático y físico francés, considerado como el padre de la geometría analítica y de la filosofía moderna, así como uno de los epígonos con luz propia en el umbral de la revolución científica.",
      },
      {
        t: "p",
        text: "Aunque en la naturaleza las manifestaciones del electromagnetismo siempre se observaron por el hombre, los conceptos científicos en esta rama aparecieron sólo cerca de 250 años atrás. Al comienzo del siglo XIX ya había una representación suficientemente clara sobre las cargas macroscópicas, las corrientes y su interacción; precisamente entonces aparece la electrotecnia.",
      },
      {
        t: "p",
        text: "Una comprensión mucho más profunda del electromagnetismo fue necesaria para la creación de la radiotecnia, cuya principal función está relacionada con la aplicación directa del campo electromagnético que transporta la energía por el espacio.",
      },
      {
        t: "p",
        text: r`En muchos casos, el término campo tiene un sentido puramente formal. Se aplica cuando en cada punto de determinada región del espacio es preciso indicar cierta característica física como función de unas coordenadas.`,
      },
      {
        t: "p",
        text: r`Así, es factible decir campo de temperaturas del aire de la habitación o bien campo de velocidades de las partículas del agua en el río y en estos casos está prefijada la función respectiva $t(x;y;z)$ o $v(x;y;z)$.`,
      },
      {
        t: "p",
        text: "En estos ejemplos la noción de campo se utiliza como cierto medio convencional para describir un proceso físico y que probablemente es cómodo, pero que no posee contenido físico independiente. No haciendo uso de tal medio, no se debe, simultáneamente, perder ninguna información física.",
      },
      {
        t: "p",
        text: "Sin embargo puede el lector convencerse que la noción de campo electromagnético, además de su valor formal, tiene también contenido físico que no puede negarse sin alterar, al mismo tiempo, la representación de la naturaleza. Examine el siguiente experimento:",
      },
      {
        t: "p",
        text: r`En el vacío se emplazan dos antenas, transmisora y receptora. La transmisión de energía electromagnética se verifica en el transcurso de un corto intervalo de tiempo $t$ y el resto del tiempo, el transmisor no funciona. Se asume que el tiempo $\Delta t$, durante el que la energía electromagnética se propaga hasta llegar a la antena receptora es mayor que $t$. Entonces es posible indicar con facilidad el momento de tiempo cuando la energía ya fue emitida por la antena transmisora, pero aun no llegó a la receptora. ¿Cuál es el portador de esta energía en el vacío, en donde falta el medio material habitual? La respuesta se encuentra en que el portador de la energía es el campo electromagnético que, por consiguiente, resulta ser físicamente real.`,
      },
      {
        t: "p",
        text: r`La base de la teoría moderna del electromagnetismo es la noción de campo electromagnético. Cabe entonces indicar otro hecho. Supóngase que la energía electromagnética se propaga a lo largo de un conductor que se considera como el sector de un circuito, y que en dos secciones distanciadas una de la otra una distancia $L$, pasan respectivamente las corrientes $i_1(t)$ e $i_2(t)$:`,
      },
      {
        t: "fig",
        src: "/notes/fig/1-01.webp",
        num: "1.1",
        caption: "Corrientes en la sección de un conductor.",
      },
      {
        t: "p",
        text: r`Según la teoría de circuitos se considera que estas dos corrientes son idénticas, es decir $i_1 = i_2$. Sea $i_1(t) = I_m \cos(\omega t)$ ¿Cuál será la fase de la corriente $i_2$ en la sección alejada? Ya que para propagar el proceso electromagnético a la distancia L es necesario un intervalo de tiempo $\Delta t = \frac{L}{v}$, siendo $v$ la velocidad de propagación (pues no existen interacciones instantáneas), entonces la corriente $i_2$ tendrá la fase $\omega t$ sólo al transcurrir el tiempo $\Delta t$, mientras que en el momento $t$ su fase será $\omega(t - \Delta t)$. Es decir que las corrientes $i_1(t)$ e $i_2(t)$ no son iguales ya que tienen una diferencia de fase $\Delta\varphi = \omega\Delta t$; puede resultar por ejemplo que $i_2 = 0$ para $i_1 = I_m$. Teniendo en cuenta relaciones existentes entre velocidad, longitud de onda y frecuencia ($v = f\lambda$, $\omega = 2\pi f$), se tiene`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned}\Delta\varphi &= \omega\Delta t = 2\pi f\Delta t\\ \Delta\varphi &= 2\pi\frac{v}{\lambda}\frac{L}{v} \Rightarrow \Delta\varphi = \frac{2\pi L}{\lambda}.\end{aligned}`,
      },
      {
        t: "p",
        text: r`De este modo el retardo de fase es despreciablemente pequeño cuando $L \ll \lambda$ (1). El principio de la constancia de la corriente instantánea en todas las secciones del conductor se puede considerar satisfecho, sólo si la desigualdad anterior se observa en grado suficientemente elevado, en la que $L$ debe comprenderse como la dimensión máxima del objeto.`,
      },
      {
        t: "p",
        text: "La desigualdad (1) se conoce como condición cuasiestacionaria. De acuerdo con dicha condición se distinguen objetos cuasiestacionarios o bien no cuasiestacionarios. La teoría de circuitos de corriente alterna es válida sólo para objetos cuasiestacionarios.",
      },
      {
        t: "p",
        text: "Como parte de la física, la teoría del electromagnetismo abarca un círculo determinado de fenómenos, llamados fenómenos electromagnéticos. Al estudiar una teoría física expresada en forma matemática es necesario tener previos conocimientos sobre los propios fenómenos; esos conocimientos pueden ser adquiridos en cursos de física y electrotecnia. Partiendo de conocidos conceptos, la materia está formada por partículas elementales, y por ejemplo, el electrón portador de una carga elemental se estudia como cuerpo que puede ser observado directamente y que posee trayectoria de movimiento.",
      },
      {
        t: "p",
        text: "La teoría sobre la estructura de la materia es de competencia de la física cuántica. Los problemas del electromagnetismo directamente relacionados con la física cuántica forman la electrodinámica microscópica.",
      },
      {
        t: "p",
        text: "La teoría del electromagnetismo que aborda este documento es macroscópica. Sus objetos materiales son tales que en ellos transcurre la acción de enormes cantidades de partículas elementales. En estos casos la estructura de la materia no se tiene en cuenta y se considera que el medio es continuo. Por ejemplo, se tratará la distribución ininterrumpida de carga en cierto volumen, al determinar su densidad en un punto dado es preciso que este último tienda a cero. Sin embargo en realidad tiene sentido sólo un elemento infinitamente pequeño de volumen: suficientemente pequeño para la transición límite a considerar pero, simultáneamente tan grande, que aún no da lugar a que se manifieste la discontinuidad de la materia.",
      },
      {
        t: "p",
        text: r`La teoría del campo electromagnético se ha formado como resultado de la acumulación y generalización de hechos experimentales, y se basa en la descripción analítica. A las funciones vectoriales de las coordenadas y el tiempo $\mathbf{E}$, $\mathbf{H}$, $\mathbf{B}$ y $\mathbf{D}$ se aplican los métodos del análisis vectorial; las leyes fundamentales del electromagnetismo se enuncian en forma de ecuaciones con derivadas parciales.`,
      },
      {
        t: "p",
        text: "Por esta razón, la solución de los problemas relacionados con el campo electromagnético se reduce al empleo de métodos puramente matemáticos. La investigación de las soluciones matemáticas lleva a la compresión de complejos procesos físicos e, incluso, al descubrimiento de leyes y fenómenos antes desconocidos.",
      },
    ],
  },
  {
    id: "1.2",
    chapter: "1",
    title: "El modelo electromagnético",
    blocks: [
      {
        t: "p",
        text: "El electromagnetismo es el estudio de los fenómenos eléctricos y magnéticos causados por cargas eléctricas en reposo o en movimiento. A partir de la física elemental sabemos que hay dos tipos de carga: positiva y negativa. Ambos tipos de carga son fuente de un campo eléctrico. Las cargas en movimiento producen una corriente, la cuál es fuente de un campo magnético.",
      },
      {
        t: "p",
        text: "Un campo es la distribución espacial de una magnitud la cual puede o no ser función del tiempo. Un campo eléctrico variable con el tiempo está acompañado por un campo magnético y viceversa, produciendo un campo electromagnético. En determinadas condiciones los campos electromagnéticos variables con el tiempo producen ondas que radian de la fuente. El concepto de campo y ondas es esencial en la explicación de la acción a distancia. Se ha preferido usar el enfoque deductivo o axiomático a partir del cual se postulan algunas relaciones fundamentales para un modelo. Las relaciones y postulados son axiomas de los cuales se pueden derivar leyes y teoremas específicos. Las cantidades fuente del modelo serán siempre las cargas eléctricas. La carga eléctrica $q$ es una propiedad fundamental de la materia y únicamente existe en múltiplos enteros positivos o negativos de la carga de un electrón: $e^- = 1{,}6 \\cdot 10^{-19}\\ \\mathrm{C}$.",
      },
      {
        t: "p",
        text: "El principio de conservación de la carga eléctrica es un postulado fundamental o ley de la física- Establece que la carga eléctrica se conserva, es decir, no se crea ni se destruye. Es una ley de la naturaleza y no puede derivarse de otros principios. Es un principio que debe satisfacerse en todo momento y en todas las circunstancias: “La suma algebraica de las cargas negativas y positivas en un sistema cerrado (aislado) no cambia”. Al construir una teoría electromagnética macroscópica definimos la densidad volumétrica de carga, $\\rho_v$ como cantidad fuente.",
      },
      {
        t: "eq",
        tex: r`\rho_v = \lim_{\Delta V \to 0} \frac{\Delta q}{\Delta V}\ \left[\mathrm{C/m^3}\right].`,
      },
      {
        t: "p",
        text: r`Para algunas situaciones físicas será apropiado definir una densidad superficial de carga $\rho_s$, o bien una densidad lineal de carga $\rho_l$.`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned}\rho_s &= \lim_{\Delta S \to 0} \frac{\Delta q}{\Delta S}\ \left[\mathrm{C/m^2}\right]\\ \rho_l &= \lim_{\Delta L \to 0} \frac{\Delta q}{\Delta L}\ \left[\mathrm{C/m}\right].\end{aligned}`,
      },
      {
        t: "p",
        text: r`Estas funciones son puntuales de las coordenadas espaciales y constituyen las cantidades fuentes del modelo.`,
      },
      {
        t: "p",
        text: r`Se define la corriente: es la razón de cambio de la carga con respecto al tiempo, es decir $i = \frac{dq}{dt}\ [\mathrm{A}]$. Una corriente debe fluir a través de un área finita, por lo tanto, no se trata de una función puntual. Se define una función puntual vectorial, densidad de corriente $\mathbf{J}\ [\mathrm{A/m^2}]$, que mide la cantidad de corriente que fluye por un área unidad normal a la dirección del flujo de corriente.`,
      },
      {
        t: "p",
        text: "Existen cuatro cantidades de campo vectoriales fundamentales:",
      },
      {
        t: "box",
        kind: "note",
        blocks: [
          {
            t: "list",
            items: [
              r`$\mathbf{E}\ [\mathrm{V/m}]$ : Intensidad de campo eléctrico.`,
              r`$\mathbf{D}\ \left[\mathrm{C/m^2}\right]$ : Densidad de flujo eléctrico o desplazamiento eléctrico.`,
              r`$\mathbf{B}\ [\mathrm{T}]$ : Densidad de flujo magnético o inducción magnética.`,
              r`$\mathbf{H}\ [\mathrm{A/m}]$ : Intensidad de campo magnético.`,
            ],
          },
        ],
      },
      {
        t: "p",
        text: r`Las cuatro cantidades son funciones puntuales. Las propiedades de los medios determinan las relaciones entre $\mathbf{E}$ y $\mathbf{D}$, y entre $\mathbf{B}$ y $\mathbf{H}$. Estas relaciones se denominan relaciones constitutivas de un medio. En nuestro modelo electromagnético hay tres constantes universales, estas constantes se relacionan con las propiedades del espacio libre:`,
      },
      {
        t: "list",
        items: [
          r`Velocidad de la luz (velocidad de las ondas electromagnéticas), en el espacio libre: $c_0 \approx 3 \cdot 10^8\ \mathrm{m/s}$.`,
          r`En el sistema SI de unidades se elige la permeabilidad del espacio libre como: $\mu_0 = 4\pi \cdot 10^{-7}\ \mathrm{H/m}$.`,
          r`Estableciendo la relación $c_0 \approx \frac{1}{\sqrt{\mu_0 \epsilon_0}}$ se obtiene la permitividad del espacio libre $\epsilon_0 = \frac{1}{c_0^2 \mu_0} = \frac{1}{36\pi \cdot 10^9}\ \mathrm{F/m}$: $\epsilon_0 \approx 8{,}85 \cdot 10^{-12}\ \mathrm{F/m}$.`,
        ],
      },
      {
        t: "p",
        text: r`Las herramientas matemáticas necesarias para desarrollar una teoría electromagnética macroscópica las constituyen el cálculo vectorial y las ecuaciones diferenciales en derivadas parciales. El campo vectorial mas general tiene divergencia y rotacional (rotor) distintos de cero. Si un campo tiene divergencia nula, $\nabla \cdot \mathbf{F} = 0$, se lo denomina solenoidal, y si un campo tiene rotor nulo, $\nabla \times \mathbf{F} = \mathbf{0}$, se lo llama irrotacional.`,
      },
      {
        t: "box",
        kind: "theorem",
        title: "Teorema 1 (de Helmholtz)",
        blocks: [
          {
            t: "p",
            text: "Un campo vectorial está determinado si su divergencia y su rotacional están especificados en todos los puntos.",
          },
        ],
      },
      {
        t: "p",
        text: "Para nuestros fines recordemos que la divergencia de un vector es una medida de la fuerza de la fuente de flujo (e indica las fuentes escalares del campo); y que el rotacional de un vector es una medida de la fuente de vórtice (e indica las fuentes vectoriales del campo). Nos apoyaremos en este teorema para el desarrollo axiomático del electromagnetismo. Finalmente, trabajaremos con el sistema SI de unidades que es adoptado de manera casi universal para el electromagnetismo. Es un sistema elaborado a partir de cuatro unidades fundamentales: Longitud [m], masa [kilogramo, kg], tiempo [segundo, s] y corriente eléctrica [Ampere, A]. Todas las otras unidades usadas en el electromagnetismo son unidades derivadas de las cuatro unidades fundamentales presentadas.",
      },
    ],
  },

  // ------------------------------------------------------------- Capítulo 2
  {
    id: "2.1",
    chapter: "2",
    title: "Electrostática",
    epigraph: {
      text: "«No puedes enseñarle nada a un hombre; sólo puedes ayudarlo a que lo descubra por sí mismo.»",
      author: "Galileo Galilei",
    },
    blocks: [
      {
        t: "fn",
        n: 1,
        text: "(Pisa; 15 de febrero de 1564 - Arcetri; 8 de enero de 1642) fue un astrónomo, filósofo, ingeniero, matemático y físico italiano, relacionado estrechamente con la revolución científica. Eminente hombre del Renacimiento, mostró interés por casi todas las ciencias y artes (música, literatura, pintura). Sus logros incluyen la mejora del telescopio, gran variedad de observaciones astronómicas, la primera ley del movimiento y un apoyo determinante al copernicanismo. Ha sido considerado como el «padre de la astronomía moderna», el «padre de la física moderna» y el «padre de la ciencia».",
      },
      {
        t: "p",
        text: "La electrostática es el estudio de los efectos de las cargas eléctricas en reposo y de los campos eléctricos que no cambian con el tiempo. La explicación de muchos fenómenos naturales (como los relámpagos y el efecto corona) y los principios de varias aplicaciones industriales (osciloscopios, las impresoras de chorro de tinta, teclados por efecto capacitivo, etc.) se basan en la electrostática. Desde un punto de vista histórico las relaciones cuantitativas de la electrostática comenzaron con los experimentos de Charles A. Coulomb, quién formuló su ley en 1.785.",
      },
      {
        t: "p",
        text: r`La intensidad de campo eléctrico $\mathbf{E}$, se define como la fuerza por unidad de carga que experimenta una carga de prueba estacionaria, muy pequeña, al colocarse en un región donde existe un campo eléctrico, es decir:`,
      },
      {
        t: "eq",
        tex: r`\mathbf{E} = \lim_{q \to 0} \frac{\mathbf{F}}{q}\ \left[\mathrm{V/m}\right].`,
      },
      {
        t: "p",
        text: r`La intensidad de campo eléctrico es proporcional a $\mathbf{F}$ y tiene su misma dirección. Por supuesto que la carga de prueba $q$ no puede tender a cero en la práctica, pues no puede ser menor que la carga de un electrón. Pero aún así no hará que el campo $\mathbf{E}$ medido difiera notablemente de su valor calculado. La fuerza sobre una carga estacionaria $q$ en un campo eléctrico $\mathbf{E}$ es $\mathbf{F} = q\mathbf{E}\ [\mathrm{N}]$. Los postulados de la electrostática en el espacio libre son:`,
      },
      {
        t: "box",
        kind: "note",
        blocks: [
          {
            t: "eq",
            tex: r`\begin{aligned}\nabla \cdot \mathbf{E} &= \frac{\rho_v}{\epsilon_0}\\ \nabla \times \mathbf{E} &= \mathbf{0}.\end{aligned}`,
          },
        ],
      },
      {
        t: "p",
        text: "La ecuación de divergencia señala que el campo eléctrico estático no es solenoidal y tiene como fuente escalar las cargas eléctricas. La ecuación de rotor establece que los campos eléctricos estáticos son irrotacionales, es decir es un campo conservativo. Los postulados anteriores son relaciones puntuales, se aplican en todos los puntos del espacio. En las aplicaciones prácticas interesa el campo total debido a un conjunto o una distribución de carga. Aplicando los teoremas integrales a las relaciones puntuales se obtiene relaciones que nos permiten cuantificar esa situación.",
      },
      {
        t: "eq",
        tex: r`\begin{aligned}\nabla \cdot \mathbf{E} = \frac{\rho_v}{\epsilon_0} &\Rightarrow \int_V (\nabla \cdot \mathbf{E})\, dV = \frac{1}{\epsilon_0} \int_V \rho_v\, dV\\ \oint_S \mathbf{E} \cdot d\mathbf{s} &= \frac{Q_e}{\epsilon_0},\end{aligned}`,
        num: "2.1",
      },
      {
        t: "p",
        text: r`en donde $Q_e$ es la carga total contenida dentro del volumen $V$ limitado por la superficie $S$. La expresión 2.1 es una forma de la ley de Gauss, una de las relaciones más importantes de la electrostática. Por otro lado,`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned}\nabla \times \mathbf{E} = \mathbf{0} &\Rightarrow \int_S (\nabla \times \mathbf{E}) \cdot d\mathbf{s} = \oint_C \mathbf{E} \cdot d\mathbf{l}\\ \oint_C \mathbf{E} \cdot d\mathbf{l} &= 0.\end{aligned}`,
        num: "2.2",
      },
      {
        t: "p",
        text: r`La circulación de la intensidad de campo eléctrico estático a lo largo de una trayectoria cerrada arbitraria, es nula. El producto escalar $\mathbf{E} \cdot d\mathbf{l}$ integrado a lo largo de cualquier trayectoria es la tensión eléctrica entre los extremos de dicha trayectoria. Por consiguiente la expresión 2.2 es una forma de la ley de tensiones de Kirchhoff de la teoría de circuitos, que indica que la suma algebraica de las caídas de tensión a lo largo de un circuito cerrado es cero. Esta ecuación también nos indica que la integral de línea escalar es independiente de la trayectoria y sólo depende de los puntos inicial y final de la misma.`,
      },
      {
        t: "h",
        id: "2.1.1",
        text: "Campo de la carga puntual: Ley de Coulomb",
      },
      {
        t: "p",
        text: r`Sea una carga puntual $q$ en reposo y considérese una superficie esférica de radio arbitrario $R$ con centro en $q$.`,
      },
      {
        t: "fig",
        src: "/notes/fig/2-01.webp",
        num: "2.1",
        caption: "Campo eléctrico de una carga puntual.",
      },
      {
        t: "eq",
        tex: r`\oint_S \mathbf{E} \cdot d\mathbf{s} = \frac{q}{\epsilon_0} \Rightarrow E\, 4\pi R^2 = \frac{q}{\epsilon_0}.`,
      },
      {
        t: "p",
        text: r`Como $q$ no tiene direcciones preferenciales su campo eléctrico es radial en todas partes:`,
      },
      {
        t: "eq",
        tex: r`\mathbf{E} = \frac{q}{4\pi\epsilon_0 R^2}\ \mathbf{a}_R.`,
      },
      {
        t: "p",
        text: "Si la carga no está situada en el origen de coordenadas resulta:",
      },
      {
        t: "fig",
        src: "/notes/fig/2-02.webp",
        num: "2.2",
        caption: "Campo eléctrico de una carga puntual fuera del origen.",
      },
      {
        t: "eq",
        tex: r`\mathbf{E}_p = \frac{q\ \mathbf{a}_q}{4\pi\epsilon_0 \left\|\mathbf{R} - \mathbf{R}'\right\|^2} = \frac{q}{4\pi\epsilon_0} \frac{\mathbf{R} - \mathbf{R}'}{\left\|\mathbf{R} - \mathbf{R}'\right\|^3}.`,
      },
      {
        t: "p",
        text: r`Cuando se coloca una carga puntual $q_2$ en el campo creado por otra carga puntual $q_1$, $q_2$ experimentará una fuerza $\mathbf{F}_2$ debida a la intensidad de campo eléctrico $\mathbf{E}_1$ de $q_1$.`,
      },
      {
        t: "eq",
        tex: r`\mathbf{F}_2 = q_2 \mathbf{E}_1 \Rightarrow \mathbf{F}_2 = \frac{q_1 q_2}{4\pi\epsilon_0 R_{12}^2}\ \mathbf{a}_{12}.`,
      },
      {
        t: "p",
        text: r`Esta expresión es una forma matemática de la ley de Coulomb. $\mathbf{F}_2$ será una fuerza de repulsión cuando $q_1$ y $q_2$ posean el mismo signo y una fuerza de atracción si $q_1$ y $q_2$ tienen signos opuestos.`,
      },
      {
        t: "fig",
        src: "/notes/fig/2-03.webp",
        num: "2.3",
        caption: "Fuerza electrostática entre dos cargas.",
      },
      { t: "h", id: "2.1.2", text: "Campo debido a distribuciones de carga" },
      {
        t: "p",
        text: r`Se supone que un grupo de $n$ cargas puntuales discretas situadas en diferentes posiciones crea un campo electrostático. Es aplicable el principio de superposición, y el campo total $\mathbf{E}$ en un punto, es la suma vectorial de los campos causados por todas las cargas individuales. A partir de relaciones anteriores se puede escribir:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned}\mathbf{E}_p &= \frac{1}{4\pi\epsilon_0} \left( \frac{q_1 \left(\mathbf{R} - \mathbf{R}'_1\right)}{\left\|\mathbf{R} - \mathbf{R}'_1\right\|^3} + \cdots + \frac{q_n \left(\mathbf{R} - \mathbf{R}'_n\right)}{\left\|\mathbf{R} - \mathbf{R}'_n\right\|^3} \right)\\ \mathbf{E}_p &= \frac{1}{4\pi\epsilon_0} \sum_{k=1}^{n} \frac{q_k \left(\mathbf{R} - \mathbf{R}'_k\right)}{\left\|\mathbf{R} - \mathbf{R}'_k\right\|^3}.\end{aligned}`,
      },
      {
        t: "p",
        text: r`Esta es una expresión en general complicada de usar, una estrategia más sencilla sería encontrar $\mathbf{E}$ a partir del potencial eléctrico, como se verá más adelante. Ahora supóngase una distribución continua de carga, se puede obtener el campo eléctrico integrando (superponiendo) la contribución de un elemento de carga a toda la distribución de carga.`,
      },
      {
        t: "p",
        text: r`$\rho_v$ es en general función de las coordenadas. Ya que un elemento diferencial de carga se comporta como una carga puntual, la contribución a la intensidad de campo eléctrico en el punto $P$ de la carga $\rho_v dV$ contenida en un elemento de volumen diferencial $dV$ es:`,
      },
      {
        t: "eq",
        tex: r`d\mathbf{E} = \mathbf{a}_R \frac{\rho_v dV}{4\pi\epsilon_0 R^2} \Rightarrow \mathbf{E} = \frac{1}{4\pi\epsilon_0} \int_V \frac{\rho_v}{R^2}\, dV\ \mathbf{a}_R.`,
      },
      {
        t: "fig",
        src: "/notes/fig/2-04.webp",
        num: "2.4",
        caption: "Distribución continua de carga.",
      },
      {
        t: "p",
        text: r`Si la carga está distribuida sobre una superficie con densidad de carga $\rho_s$:`,
      },
      {
        t: "eq",
        tex: r`\mathbf{E} = \frac{1}{4\pi\epsilon_0} \int_S \frac{\rho_s}{R^2}\, dS\ \mathbf{a}_R.`,
      },
      {
        t: "p",
        text: r`Para una carga lineal con densidad de carga $\rho_l$ y $L$ es la línea (no necesariamente recta) donde se distribuye la carga:`,
      },
      {
        t: "eq",
        tex: r`\mathbf{E} = \frac{1}{4\pi\epsilon_0} \int_L \frac{\rho_l}{R^2}\, dl\ \mathbf{a}_R.`,
      },
    ],
  },
  {
    id: "2.2",
    chapter: "2",
    title: "Potencial electrostático",
    blocks: [
      {
        t: "p",
        text: "Partiendo del postulado de irrotacionalidad del campo electrostático, es posible escribir este último como el gradiente de un campo escalar:",
      },
      {
        t: "eq",
        tex: r`\nabla \times \mathbf{E} = \mathbf{0} \Rightarrow \mathbf{E} = -\nabla V.`,
      },
      {
        t: "p",
        text: r`Aplicando propiedades matemáticas del cálculo vectorial se observa que $V$, denominada función potencial electrostático, verifica que:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned}\nabla V \cdot d\mathbf{l} = dV &= -\mathbf{E} \cdot d\mathbf{l}\\ \int_b^a dV = -\int_b^a \mathbf{E} \cdot d\mathbf{l} &= V_a - V_b.\end{aligned}`,
      },
      {
        t: "p",
        text: r`En una trayectoria de $b$ hasta $a$ hay que realizar un trabajo en contra de las fuerzas de campo para mover una carga (trabajo que incrementa la energía potencial de la carga). Este trabajo por unidad de carga está medido por la integral:`,
      },
      {
        t: "eq",
        tex: r`\frac{W}{q} = -\int_b^a \mathbf{E} \cdot d\mathbf{l} = V_a - V_b.`,
      },
      {
        t: "p",
        text: r`El signo menos debe ser incluido porque el potencial eléctrico aumenta al ir contra el campo. Si la carga se desplaza sobre una línea equipotencial $V_a - V_b = 0 \Rightarrow \mathbf{E} \cdot d\mathbf{l} = 0$, lo cual significa que el campo electrostático es perpendicular a la línea equipotencial.`,
      },
      {
        t: "h",
        id: "2.2.1",
        text: "Potencial debido a distribuciones de carga",
      },
      {
        t: "p",
        text: r`Sea un punto a una distancia $R$ de una carga puntual $q$. El potencial respecto al infinito es:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned}V &= -\int_{\infty}^{R} \left( \frac{q\ \mathbf{a}_R}{4\pi\epsilon_0 R^2} \right) \cdot \left(\mathbf{a}_R\, dR\right)\\ V &= \lim_{t \to \infty} \frac{q}{4\pi\epsilon_0} \left. \left( -\frac{1}{R} \right) \right|_t^R\\ V &= \lim_{t \to \infty} \left( \frac{q}{4\pi\epsilon_0 R} - \frac{q}{4\pi\epsilon_0 t} \right)\end{aligned}`,
      },
      {
        t: "box",
        kind: "note",
        blocks: [{ t: "eq", tex: r`V = \frac{q}{4\pi\epsilon_0 R}.` }],
      },
      {
        t: "p",
        text: r`Entre dos puntos $P_1$ y $P_2$ a distancias $R_1$ y $R_2$ de $q$ es:`,
      },
      {
        t: "eq",
        tex: r`V_{21} = \frac{q}{4\pi\epsilon_0} \left( \frac{1}{R_2} - \frac{1}{R_1} \right).`,
      },
      { t: "p", text: r`Para un sistema de $n$ cargas:` },
      {
        t: "fig",
        src: "/notes/fig/2-05.webp",
        num: "2.5",
        caption: "Potencial debido a un sistema de $n$ cargas.",
      },
      {
        t: "eq",
        tex: r`V = \frac{1}{4\pi\epsilon_0} \sum_{k=1}^{n} \frac{q_k}{\left\|\mathbf{R} - \mathbf{R}_k\right\|}.`,
      },
      { t: "p", text: "Para una distribución continua de carga, se tiene:" },
      {
        t: "eq",
        tex: r`\begin{aligned}V &= \frac{1}{4\pi\epsilon_0} \int_V \frac{\rho_v}{R}\, dV,\\ V &= \frac{1}{4\pi\epsilon_0} \int_S \frac{\rho_s}{R}\, ds,\\ V &= \frac{1}{4\pi\epsilon_0} \int_L \frac{\rho_l}{R}\, dl.\end{aligned}`,
      },
      {
        t: "h",
        id: "2.2.2",
        text: "Campo electrostático en un conductor. Rigidez dieléctrica.",
      },
      {
        t: "p",
        text: r`Suponiendo cargas positivas o negativas en el interior de un buen conductor, la fuerza que obra sobre las cargas hace que éstas emigren a la superficie; entonces $\rho_v = 0$ en el interior y por lo tanto $\mathbf{E} = \mathbf{0}$ en el interior del conductor:`,
      },
      {
        t: "eq",
        tex: r`\oint_S \mathbf{E} \cdot d\mathbf{s} = \oint_V \frac{\rho_v}{\epsilon_0}\, dV = 0 \Rightarrow \nabla \cdot \mathbf{E} = \frac{\rho_v}{\epsilon_0} = 0.`,
      },
      {
        t: "p",
        text: "En la superficie las cargas se distribuyen según la forma del conductor, la superficie es equipotencial y el campo es normal a ella.",
      },
      {
        t: "eq",
        tex: r`\begin{aligned}\oint_S \mathbf{E} \cdot d\mathbf{s} &= \frac{\rho_s}{\epsilon_0} \Delta S\\ E_n \Delta S &= \frac{\rho_s}{\epsilon_0} \Delta S\end{aligned}`,
      },
      {
        t: "box",
        kind: "note",
        blocks: [{ t: "eq", tex: r`E_n = \frac{\rho_s}{\epsilon_0}.` }],
      },
      {
        t: "p",
        text: "Si el campo eléctrico es muy fuerte puede romper las ligaduras de los electrones con las moléculas. Estos electrones se acelerarán bajo la acción del campo, chocarán contra la estructura molecular y dañarán el material. Puede presentarse un efecto de avalancha y el material se convertirá en conductor, a esto lo llamamos ruptura dieléctrica.",
      },
      {
        t: "box",
        kind: "def",
        blocks: [
          {
            t: "p",
            text: r`Rigidez dieléctrica es la máxima intensidad de campo $\mathbf{E}$ que puede resistir un material dieléctrico sin ruptura.`,
          },
        ],
      },
      {
        t: "p",
        text: "Para el aire a presión atmosférica la rigidez dieléctrica es aproximadamente de 3 kV/mm, si este campo se supera se producen descargas.",
      },
    ],
  },
  {
    id: "2.3",
    chapter: "2",
    title: "Capacidad eléctrica",
    blocks: [
      {
        t: "p",
        text: r`En un conductor aislado existe proporcionalidad entre su potencial y su carga. La constante de proporcionalidad se denomina capacidad eléctrica $C$:`,
      },
      { t: "eq", tex: r`Q = CV` },
      {
        t: "p",
        text: "El capacitor consiste en dos conductores separados por un dieléctrico; cuando se conecta una fuente de tensión ocurre:",
      },
      {
        t: "fig",
        src: "/notes/fig/2-06.webp",
        num: "2.6",
        caption: "Capacidad entre conductores cargados.",
      },
      {
        t: "p",
        text: "La capacidad de un capacitor es una propiedad física de un sistema de dos conductores; depende de la geometría de dicho sistema y de la permitividad del medio.",
      },
      {
        t: "box",
        kind: "example",
        title: "Ejemplo 1",
        blocks: [
          {
            t: "p",
            text: "Calcular la capacidad de un capacitor de placas paralelas como el de la figura 2.7:",
          },
          {
            t: "p",
            text: "Si se ignora el efecto en los bordes el campo es constante en el dieléctrico y vale:",
          },
          {
            t: "eq",
            tex: r`\begin{aligned}\mathbf{E} &= \frac{\rho_S}{\epsilon} \left(-\mathbf{a_y}\right) = \frac{Q}{S\epsilon} \left(-\mathbf{a_y}\right)\\ V &= -\int_0^d \mathbf{E} \cdot d\mathbf{l} = -\int_0^d \left(-\mathbf{a_y}\right) \frac{Q}{S\epsilon} \cdot \left(\mathbf{a_y}\, dy\right)\end{aligned}`,
          },
          {
            t: "fig",
            src: "/notes/fig/2-07.webp",
            num: "2.7",
            caption: "Capacitor de placas paralelas.",
          },
          {
            t: "eq",
            tex: r`V = \frac{Q}{S\epsilon} d \quad \Rightarrow \quad \boxed{C = \frac{Q}{V} = \frac{\epsilon S}{d}.}`,
          },
        ],
      },
      {
        t: "box",
        kind: "example",
        title: "Ejemplo 2",
        blocks: [
          { t: "p", text: "Calcular la capacidad de un capacitor cilíndrico:" },
          {
            t: "fig",
            src: "/notes/fig/2-08.webp",
            num: "2.8",
            caption: "Capacitor cilíndrico.",
          },
          { t: "p", text: "Por Gauss:" },
          {
            t: "eq",
            tex: r`\mathbf{E} = \frac{Q}{2\pi\epsilon l r}\ \mathbf{a}_r \quad a \le r \le b.`,
          },
          {
            t: "p",
            text: "La diferencia de potencial entre los conductores resulta:",
          },
          {
            t: "eq",
            tex: r`\Delta V = -\int_B^A \mathbf{E} \cdot d\mathbf{l} = -\int_b^a \frac{Q}{2\pi\epsilon l r}\, dr = \frac{Q}{2\pi\epsilon l} \ln\left(\frac{b}{a}\right).`,
          },
          { t: "p", text: "Finalmente, la capacidad es:" },
          {
            t: "eq",
            tex: r`\boxed{C = \frac{Q}{\Delta V} = \frac{2\pi\epsilon l}{\ln\left(\frac{b}{a}\right)}.}`,
          },
        ],
      },
    ],
  },
  {
    id: "2.4",
    chapter: "2",
    title: "Ecuación de Laplace y Poisson",
    blocks: [
      {
        t: "p",
        text: "La resolución de un problema electrostático es directa, para el caso en que la distribución de carga esté especificada en todo punto, a través de las integrales:",
      },
      {
        t: "eq",
        tex: r`\begin{aligned}V(\mathbf{x}) &= \frac{1}{4\pi\epsilon} \int_T \frac{dq}{\left\|\mathbf{r} - \mathbf{r}'\right\|}\\ \mathbf{E}(\mathbf{x}) &= \frac{1}{4\pi\epsilon} \int_T \frac{\mathbf{r} - \mathbf{r}'}{\left\|\mathbf{r} - \mathbf{r}'\right\|^3}\, dq\end{aligned}`,
      },
      {
        t: "p",
        text: r`Sin embargo muchos de los problemas encontrados en la práctica no son de este tipo; si la distribución de carga no se especifica de antemano puede ser necesario determinar primero el campo para posteriormente calcular dicha distribución. Por ejemplo en un problema electrostático pueden intervenir varios conductores, conociéndose el potencial de cada uno y no otro dato. Dado que el campo eléctrico puede ser calculado como el gradiente de una función potencial $V$, la divergencia del campo eléctrico resulta:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned}\mathbf{E} &= -\nabla V\\ \nabla \cdot \mathbf{E} &= \frac{\rho_v}{\epsilon}\\ \nabla \cdot (-\nabla V) = \frac{\rho_v}{\epsilon} &\Rightarrow \nabla^2 V = -\frac{\rho_v}{\epsilon}\end{aligned}`,
      },
      {
        t: "p",
        text: r`El operador laplaciano indica la derivación con respecto a más de una variable, en consecuencia la ecuación de Poisson es una ecuación diferencial en derivadas parciales. Este operador no hace referencia a ningún sistema de coordenadas en particular; para resolver un problema determinado se debe expresar $\nabla^2$ en función de alguno de los sistemas coordenados y establecer las condiciones de borde o frontera que debe cumplir la función solución $V$.`,
      },
      {
        t: "p",
        text: "La ecuación de Poisson describe la distribución del potencial en una región donde existe carga libre.",
      },
      {
        t: "p",
        text: r`En cierto tipo de problemas en los que intervienen conductores toda la carga se encuentra en la superficie de los mismos en forma de carga puntual fija. En estos casos $\rho_v$ es nulo en la mayoría de los puntos del espacio. Donde se anula la densidad de carga, la ecuación de Poisson se reduce a la forma más sencilla:`,
      },
      { t: "eq", tex: r`\nabla^2 V = 0,` },
      { t: "p", text: "que es la ecuación de Laplace." },
      {
        t: "p",
        text: r`Supóngase que se tiene un conjunto de $n$ conductores que se mantienen a los potenciales $V_1, V_2, \ldots, V_n$; el problema es hallar el potencial en todos los puntos del espacio exterior a los conductores. Esto puede lograrse encontrando una solución de la ecuación de Laplace que satisfaga los valores $V_1, V_2, \ldots, V_n$; sobre la superficie de los conductores. La solución de la ecuación de Laplace no se aplica al interior de los conductores, pues estos tienen carga superficial. Pero, como se ha visto, el interior de cada conductor es una región de potencial constante, de modo que la solución al problema es completa.`,
      },
      {
        t: "box",
        kind: "theorem",
        title: "Teorema 2",
        blocks: [
          {
            t: "p",
            text: r`Si $V_1, V_2, \ldots, V_n$ son soluciones de la ecuación de Laplace entonces $V = C_1 V_1 + C_2 V_2 + \ldots + C_n V_n$, con $C_i \in \mathbb{R}$, es también una solución de la ecuación.`,
          },
        ],
      },
      { t: "p", text: "Demostración. Resulta fácil ver que" },
      {
        t: "eq",
        tex: r`\begin{aligned}\nabla^2 V &= \nabla^2 \left(C_1 V_1 + C_2 V_2 + \cdots + C_n V_n\right)\\ \nabla^2 V &= C_1 \nabla^2 V_1 + C_2 \nabla^2 V_2 + \cdots + C_n \nabla^2 V_n\\ \nabla^2 V &= 0.\end{aligned}`,
      },
      { t: "p", text: r`$\square$` },
      {
        t: "p",
        text: "Esto significa que es posible superponer dos o más soluciones de la ecuación de Laplace de tal manera que la solución resultante satisfaga un conjunto de condiciones en la frontera.",
      },
      {
        t: "box",
        kind: "theorem",
        title: "Teorema 3 (de unicidad)",
        blocks: [
          {
            t: "p",
            text: "Dos soluciones de la ecuación de Laplace que satisfagan las mismas condiciones en la frontera difieren, a lo sumo, en una constante aditiva.",
          },
        ],
      },
      {
        t: "p",
        text: "La función solución de la ecuación de Laplace se denomina función armónica. En coordenadas cartesianas",
      },
      {
        t: "eq",
        tex: r`\nabla^2 V = \frac{\partial^2 V}{\partial x^2} + \frac{\partial^2 V}{\partial y^2} + \frac{\partial^2 V}{\partial z^2}.`,
      },
      {
        t: "p",
        text: "Existen desarrollos similares para coordenadas cilíndricas y esféricas.",
      },
      {
        t: "box",
        kind: "example",
        title: "Ejemplo 3",
        blocks: [
          {
            t: "p",
            text: r`Sea un capacitor de placas paralelas a potenciales $0$ y $V$ respectivamente (figura 2.9). Encontrar la distribución de potencial entre las placas.`,
          },
          {
            t: "fig",
            src: "/notes/fig/2-09.webp",
            num: "2.9",
            caption: "Capacitor de placas paralelas.",
          },
          {
            t: "p",
            text: "El propósito es encontrar el potencial en cualquier punto $P$ entre las placas. Es un problema bidimensional y se utilizarán coordenadas cartesianas.",
          },
          {
            t: "p",
            text: "Entre las placas no hay cargas libres, por lo tanto",
          },
          {
            t: "eq",
            tex: r`\nabla^2 V = \frac{\partial^2 V}{\partial x^2} + \frac{\partial^2 V}{\partial y^2} = 0.`,
          },
          {
            t: "p",
            text: r`El problema se reduce a $\frac{d^2 V}{dy^2} = 0$, puesto que no existe variación de potencial según el eje $x$. Se resuelve entonces la ecuación diferencial con sus condiciones de borde $V(0) = 0$ y $V(d) = V$:`,
          },
          {
            t: "eq",
            tex: r`\begin{aligned}\frac{d^2 V}{dy^2} = 0 &\Rightarrow \frac{dV}{dy} = K \Rightarrow dV = K\, dy,\\ \int dV = \int K\, dy &\Rightarrow V(y) = Ky + C.\end{aligned}`,
          },
          {
            t: "p",
            text: "Las constantes $K$ y $C$ son elegidas de modo tal que $V(y)$ cumpla con las condiciones de borde:",
          },
          {
            t: "eq",
            tex: r`\begin{aligned}V(0) &= K \cdot 0 + C \Rightarrow C = 0\\ V(d) &= Kd = V \Rightarrow K = \frac{V}{d}\ \therefore\end{aligned}`,
          },
          { t: "eq", tex: r`\boxed{V(y) = \frac{V}{d} y}` },
          {
            t: "p",
            text: r`con $0 \le y \le d$. Se obtiene entonces un resultado conocido.`,
          },
        ],
      },
      {
        t: "box",
        kind: "example",
        title: "Ejemplo 4",
        blocks: [
          {
            t: "p",
            text: r`Verificar la expresión del potencial debido a una carga puntual a una distancia $R$ de la misma.`,
          },
          {
            t: "p",
            text: "La expresión del potencial debido a una carga puntual es",
          },
          { t: "eq", tex: r`V(R) = \frac{q}{4\pi\epsilon R}.` },
          {
            t: "p",
            text: r`En esta condición existe simetría esférica, y el potencial sólo varía según $R$ (no hay variación según $\theta$ ni $\varphi$). Se calcula el Laplaciano de la función $V$:`,
          },
          {
            t: "eq",
            tex: r`\nabla^2 V = \frac{1}{R^2} \frac{\partial}{\partial R} \left( R^2 \frac{\partial V}{\partial R} \right) = \frac{1}{R^2} \frac{\partial}{\partial R} \left( R^2 \frac{-q}{4\pi\epsilon R^2} \right)`,
          },
          {
            t: "eq",
            tex: r`\boxed{\nabla^2 V = \frac{1}{R^2} \frac{\partial}{\partial R} \left( \frac{-q}{4\pi\epsilon} \right) = 0}`,
          },
          {
            t: "p",
            text: "por lo tanto $V$ es solución de la ecuación de Laplace (obtenida por otros medios).",
          },
        ],
      },
    ],
  },
];
