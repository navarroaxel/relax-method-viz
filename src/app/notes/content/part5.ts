import type { Section } from "../types";

const r = String.raw;

export const PART_5: Section[] = [
  {
    id: "7.1",
    chapter: "7",
    title: "El problema de los distintos observadores",
    epigraph: {
      text: '«"Si he logrado ver más lejos es porque he subido a hombros de gigantes" escribió Isaac Newton a su rival Robert Hooke en 1676. Doscientos cincuenta años después, durante una de las visitas que Albert Einstein realizó a Cambridge (Inglaterra), alguien le señaló que él había llegado tan lejos porque se había subido a hombros de Newton. Einstein le replicó tajante: Eso no es cierto, estoy subido a hombros de Maxwell»',
    },
    blocks: [
      {
        t: "p",
        text: r`Considérese, según se muestra en la figura 7.1, una carga positiva $q$ que se encuentra a una distancia $r$ de un conductor recto y largo por el que fluye una corriente de intensidad $I$.`,
      },
      {
        t: "p",
        text: r`El conjunto es observado desde el sistema inercial $O$ en el que el conductor y la carga están en reposo. En el interior del conductor hay electrones que se mueven con una velocidad $\mathbf{u} = u\mathbf{a}_x$ y núcleos de iones positivos en reposo; en cualquier longitud de conductor, el número de electrones es igual al de núcleos positivos, y la carga neta es cero por lo que el campo eléctrico también lo es:`,
      },
      {
        t: "eq",
        tex: r`\rho_p = -\rho_n = 0 \Rightarrow \rho = \rho_p + \rho_n = 0 \Rightarrow \mathbf{E} = \frac{\rho V}{2\pi\epsilon_0 r}\mathbf{a}_y = \mathbf{0}.`,
      },
      {
        t: "p",
        text: "Por otro lado, el campo magnético creado por la corriente de núcleos negativos resulta:",
      },
      {
        t: "fig",
        src: "/notes/fig/7-01.webp",
        num: "7.1",
        caption: "Carga frente a conductor por el cual circula corriente.",
      },
      {
        t: "eq",
        tex: r`\mathbf{B} = \frac{\mu_0 I}{2\pi r}\left(-\mathbf{a}_z\right) = \frac{\mu_0 V \rho_n u}{2\pi r}\left(-\mathbf{a}_z\right).`,
      },
      {
        t: "p",
        text: "Pero como la carga $q$ se encuentra en reposo, la fuerza total sobre la misma es nula:",
      },
      {
        t: "eq",
        tex: r`\mathbf{F} = q\left(\mathbf{E} + \mathbf{v}\times\mathbf{B}\right) = q\left(\mathbf{0} + \mathbf{0}\times\mathbf{B}\right) = \mathbf{0}.`,
      },
      {
        t: "p",
        text: r`Como en este sistema de referencia la fuerza neta sobre $q$ es cero, el observador $O$ concluye que la carga no se desplazará y permanecerá estática. Se considera ahora la situación desde un sistema inercial $O'$ que se mueve paralelo al conductor a la misma velocidad $\mathbf{u}$ que la de los electrones, como se observa en la figura 7.2:`,
      },
      {
        t: "p",
        text: r`En esta referencia los electrones están en reposo y los núcleos positivos y la carga $q$ se mueven hacia la izquierda con velocidad $\mathbf{u}' = -u\mathbf{a}_{x'}$. En este caso, la fuerza sobre la misma no será nula:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned}\mathbf{B}' &= \frac{\mu_0 I'}{2\pi r'}\left(-\mathbf{a}_{z'}\right) = \frac{\mu_0 V' \rho_p' u}{2\pi r'}\left(-\mathbf{a}_{z'}\right),\\ \mathbf{F}' &= q'\left(\mathbf{E}' + \mathbf{v}'\times\mathbf{B}'\right) = q'\left(\mathbf{0} + \mathbf{u}'\times\mathbf{B}'\right),\end{aligned}`,
      },
      {
        t: "fig",
        src: "/notes/fig/7-02.webp",
        num: "7.2",
        caption:
          "Carga en movimiento frente a conductor por el cual circula corriente.",
      },
      {
        t: "eq",
        tex: r`\begin{aligned}\mathbf{F}' &= q' u B'\left(-\mathbf{a}_{x'}\right)\times\left(-\mathbf{a}_{z'}\right) = q' u B'\left(-\mathbf{a}_{y'}\right),\\ \mathbf{F}' &= \frac{\mu_0 V' \rho_p' u^2 q'}{2\pi r'}\left(-\mathbf{a}_{y'}\right).\end{aligned}`,
      },
      {
        t: "p",
        text: r`De esta manera, un observador en $O'$ concluirá que la carga $q$ se acelerará acercándose al conductor, contradictoriamente a lo observado por $O$. Dicho de otra manera, distintos observadores obtendrán resultados físicamente distintos si aplicaran las mismas leyes físicas, lo cual no es posible. Sin embargo, las leyes aplicadas derivan de los postulados del electromagnetismo, por lo cual existen dos opciones: estas leyes son incorrectas, o las magnitudes medidas por los distintos observadores ($q$ y $q'$, $V$ y $V'$, etc) no son iguales. Esto implicaría, por ejemplo para el caso de $q$ y $q'$, que la carga no se conserva al cambiar de sistema de referencia, cosa que contradice a la experiencia. Por otro lado, que los volúmenes $V$ y $V'$ sean diferentes implicaría que distintos observadores miden distintas longitudes, algo también, a priori, en contradicción con lo observado a diario. Sin embargo, se demuestra que esto último es lo que efectivamente sucede, permitiendo que distintos observadores obtengan los mismos resultados al aplicar las leyes del electromagnetismo.`,
      },
    ],
  },
  {
    id: "7.2",
    chapter: "7",
    title: "Introducción general a la teoría",
    blocks: [
      {
        t: "p",
        text: "La teoría de la relatividad se compone de dos teorías bastantes diferentes, la teoría de la relatividad restringida y la teoría de la relatividad generalizada o general. El presente texto se ocupa en algún detalle acerca de la primera de ellas, que fue elaborada principalmente por el científico Albert Einstein en 1905, y solo se harán algunas referencias generales sobre la segunda en cuestión, la cual fue desarrollada alrededor de 1916. La teoría restringida se refiere fundamentalmente a la comparación de las medidas realizadas en diferentes sistemas de referencia inerciales con velocidad relativa constante entre sí. Sus consecuencias pueden deducirse con un mínimo de matemáticas. Por otra parte la teoría general trata de los sistemas de referencia acelerados y de la gravedad. Para su comprensión se exige unas matemáticas muy complicadas, como por ejemplo, el cálculo tensorial. En la física e ingeniería la teoría restringida tiene aplicaciones en numerosos problemas, en tanto que la teoría general cae en el área de la gravitación y es muy importante en cosmología. Comencemos aclarando sucesivamente los pasos de los cuales resulta la teoría restringida y veamos para esto algunos conceptos fundamentales.",
      },
      {
        t: "p",
        text: r`Sistemas de referencia: En la física es necesario el proponer un sistema de referencia (un origen), para la medición adecuada de los fenómenos o acontecimientos, fundamentalmente en problemas de cinemática y dinámica en donde intervienen magnitudes tales como la distancia y el tiempo, magnitudes estas que exigen un origen de coordenadas (o un sistema de referencia) para ser medidas correctamente. Un sistema de referencia cuyo estado de movimiento es tal que, con respecto a él, se mantiene la validez de la ley de inercia es denominado “sistema de coordenadas galileano”, o bien sistema de referencia inercial. Las leyes de la mecánica de Galileo y Newton son válidas para los sistemas inerciales. Si una masa $m$ efectúa un movimiento rectilíneo y uniforme con respecto a un sistema de coordenadas $S$, también ejecuta un movimiento rectilíneo y uniforme con respecto a otro sistema de coordenadas $S'$ que efectúe un movimiento de traslación uniforme respecto a $S$, de donde resulta:`,
      },
      {
        t: "box",
        kind: "note",
        blocks: [
          {
            t: "p",
            text: r`Si $S$ es un sistema inercial, entonces cualquier otro sistema de coordenadas $S'$ que ejecuta un movimiento uniforme sin rotación con respecto a $S$ es igualmente un sistema inercial.`,
          },
        ],
      },
      {
        t: "p",
        text: r`Las leyes de la mecánica de Galileo - Newton con respecto a $S'$ son tan válidas como con respecto a $S$, en general los procesos de la naturaleza se desarrollan con respecto a $S'$ conforme lo hacen respecto a $S$. A este enunciado lo llamamos “principio de la relatividad” (en sentido restringido). Si este principio no fuese válido entonces los sistemas inerciales $S, S', S'', \dots$, que ejecutan movimientos uniformes los unos con respecto a los otros no serían equivalentes para la descripción de las leyes de la naturaleza. Se estaría inclinado a creer que dichas leyes no pueden ser formuladas de una forma simple, salvo en el caso de escoger un sistema de referencia $S_0$ que estuviera animado de un movimiento particular, o bien en reposo absoluto. Entonces habría un sistema de referencia privilegiado para la descripción de los fenómenos, y las leyes descriptas respecto a $S_0$ no serían igualmente válidas respecto a $S$. Un gran experimento como lo fue el de Michelson - Morley logró probar que no puede detectarse el movimiento absoluto y por lo tanto es un argumento de gran peso en favor del principio de la relatividad antes enunciado.`,
      },
      {
        t: "p",
        text: r`La adición de velocidades: Supongamos ahora un tren que avanza con velocidad constante $v$ y que un hombre se desplaza dentro de uno de sus vagones con velocidad constante $w$. ¿Con qué rapidez avanza el hombre respecto al terraplén? El resultado lo proporciona la ley de adición de velocidades de la mecánica clásica:`,
      },
      {
        t: "fig",
        src: "/notes/fig/7-03.webp",
        num: "7.3",
        caption: "Adición clásica de velocidades.",
      },
      {
        t: "p",
        text: r`Respecto del terraplén, la velocidad del hombre sería $V = v + w$. Luego veremos que este resultado no se puede mantener y por consiguiente la ley anterior no es enteramente exacta.`,
      },
      {
        t: "p",
        text: r`Una de las leyes más simples en la física es la ley de propagación de la luz. La misma fue medida a través de varios experimentos (como el de Fizeau) que arrojan un resultado parecido, siendo hoy uno de los mas aceptados: 299,792 km/s en el vacío. A efectos de cálculos se considera que: $c_0 = 300{,}000$ km/s $= 3\cdot 10^{8}$ m/s, donde $c_0$ es la velocidad de la luz en el vacío. El proceso de propagación de la luz como cualquier otro tiene que estar vinculado con un sistema de referencia. Escogemos como sistema de referencia el terraplén del ejemplo anterior, supongamos que se envía un rayo de luz que se propaga a lo largo del terraplén con velocidad $c$ (suponemos igual la velocidad de la luz en el aire que en el vacío). Suponemos que sobre las vías se desplaza un tren con velocidad constante $v$ en el mismo sentido que el rayo de luz. ¿Cuál será la velocidad de propagación del rayo luminoso respecto al vagón? Según la ley de adición de velocidades de la mecánica clásica esta sería $V = c - v$, por consiguiente la velocidad de propagación del rayo luminoso respecto al tren resulta ser menor que $c$. Por otro lado el desarrollo de la física teórica desde Maxwell hasta las investigaciones de H.A. Lorentz con respecto a los procesos electrodinámicos y ópticos que se producen en los cuerpos en movimiento, han demostrado que las experiencias realizadas en ese dominio conducen necesariamente a una teoría de los procesos electromagnéticos que tiene como consecuencia inevitable la constancia de la velocidad de la luz en el vacío. O bien el principio de la relatividad está errado, o se debe abandonar la ley simple de propagación de la luz en el vacío. Pero ocurre que de ninguna forma hay contradicción en ambas descripciones, el principio de la relatividad debe ser mantenido y la velocidad de la luz en el vacío es constante como lo demuestra la teoría electromagnética. Aquí es donde intervino la Teoría de la Relatividad debida a A. Einstein, y la misma nos conduce mediante un análisis de los conceptos físicos de tiempo y espacio a salvar aquella aparente contradicción en una teoría lógica que se encuentra a salvo de cualquier objeción. La Teoría de la Relatividad restringida o especial, surgió de los estudios que realizó Einstein de las teorías de la electricidad y el magnetismo, y de la propiedad que tienen las ondas electromagnéticas de propagarse en el vacío. Para desarrollarla Einstein formuló dos postulados:`,
      },
      {
        t: "list",
        items: [
          "No es posible detectar el movimiento absoluto.",
          "La velocidad de la luz es independiente del movimiento de la fuente emisora.",
        ],
      },
      {
        t: "p",
        text: "Desde un sistema en reposo respecto de la Tierra se mide la misma velocidad de propagación, para un rayo de luz, que desde uno animado con movimiento. Señalemos que estos postulados están efectivamente de acuerdo a la experiencia. La Teoría de la Relatividad restringida contiene a las proposiciones de la mecánica clásica en el caso en que se analizan sistemas con velocidades mucho menores que la de la luz, o sea, la mecánica clásica explica claramente el comportamiento de la naturaleza en el dominio de las bajas velocidades. Pero cuando los sistemas estudiados se encuentran a velocidades cercanas a la de la luz es necesario estudiarlos bajo la óptica de la Teoría de la Relatividad restringida, la mecánica clásica resulta inexacta.",
      },
      {
        t: "p",
        text: r`Antes de pasar al tratamiento específico de la teoría, vamos a retomar el concepto de sistema inercial y verificar que en ellos se cumplen las leyes de la mecánica clásica. Consideremos un sistema de coordenadas $S$ y un sistema $S'$ en movimiento uniforme y sin rotación respecto a $S$ y consideremos a su vez el movimiento de una partícula $p$ a lo largo del eje $x$. Nuestro propósito es determinar primero la coordenada de la partícula, según $x$, en un instante dado en ambos sistemas.`,
      },
      {
        t: "fig",
        src: "/notes/fig/7-04.webp",
        num: "7.4",
        caption: r`Partícula $p$ moviéndose a lo largo del eje $x$.`,
      },
      {
        t: "p",
        text: r`En la figura 7.4 $t$ es el instante considerado a partir de $t = 0$ en donde $O$ y $O'$ son coincidentes. La partícula se mueve con respecto a $S'$ con velocidad $w$:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned}x &= x' + vt\\ x' &= x - vt\end{aligned}`,
      },
      {
        t: "p",
        text: r`Si $x$ y $x'$ son coordenadas espaciales en función del tiempo, podemos obtener la velocidad de la partícula medida en ambos sistemas, derivando respecto al tiempo. Por ejemplo utilicemos la relación $x' = x - vt$:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned}\frac{dx'}{dt} &= \frac{d}{dt}\left(x - vt\right) = \frac{dx}{dt} - \frac{d}{dt}\left(vt\right),\\ \frac{dx'}{dt} &= \frac{dx}{dt} - v \Rightarrow w = V - v \Rightarrow V = w + v.\end{aligned}`,
      },
      {
        t: "p",
        text: r`En donde $V = \frac{dx}{dt}$ es la velocidad de la partícula medida desde el sistema $S$. Vemos que surge naturalmente la ley de adición de velocidades. Derivando otra vez respecto al tiempo las expresiones de velocidades, encontramos las expresiones de la aceleración de la partícula:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned}\frac{d}{dt}\left(\frac{dx'}{dt}\right) &= \frac{d}{dt}\left(\frac{dx}{dt} - v\right),\\ \frac{d^2x'}{dt^2} &= \frac{d^2x}{dt^2} - \frac{dv}{dt},\\ \text{como } v = cte \Rightarrow \frac{dv}{dt} &= 0\\ \frac{d^2x'}{dt^2} &= \frac{d^2x}{dt^2}, \text{ es decir } a_x = a_{x'}.\end{aligned}`,
      },
      {
        t: "p",
        text: "La aceleración medida en ambos sistemas es la misma, si multiplicamos miembro a miembro por la masa $m$ de la partícula será:",
      },
      {
        t: "eq",
        tex: r`\begin{aligned}m a_x &= m a_{x'},\\ F_x &= F_{x'}\end{aligned}`,
      },
      {
        t: "p",
        text: r`La segunda ley de Newton tiene la misma forma en ambos sistemas. A esto nos referíamos cuando dijimos que los sistemas inerciales son equivalentes entre si para describir los procesos naturales. Es decir, se conservan las leyes de la mecánica en los sistemas inerciales. Este análisis se ha efectuado considerando que $v \ll c$, si así no fuere se deben introducir consideraciones relativistas.`,
      },
    ],
  },
  {
    id: "7.3",
    chapter: "7",
    title: "Consecuencias de los postulados de Einstein",
    blocks: [
      {
        t: "p",
        text: "Una consecuencia inmediata es: “Todo observador mide el mismo valor para la velocidad de la luz independientemente del movimiento relativo de las fuentes y observadores”. Einstein se dio cuenta que su postulado tenía consecuencias para la medición de intervalos de tiempo e intervalos de espacio, lo mismo que para velocidades relativas. Demostró que el valor de los intervalos de tiempo y espacio entre dos sucesos dependen del sistema de referencia en el que estos se observan. Las variaciones de estas medidas de un sistema de referencia a otro se denominan:",
      },
      {
        t: "list",
        items: ["Dilatación del tiempo.", "Contracción de las longitudes."],
      },
      {
        t: "p",
        text: "Deduciremos estos efectos directamente a partir de los postulados de Einstein, y luego sí expondremos el tratamiento matemático formal de la teoría conocido como Transformación de Lorentz.",
      },
      {
        t: "p",
        text: r`Dilatación del tiempo y contracción de la longitud: Un acontecimiento útil para poner de manifiesto los efectos relativistas es indudablemente la medición de intervalos producidos por destellos luminosos. Consideremos a un observador $O'$ en reposo en el sistema $S'$ a una distancia $D$ de un espejo según el esquema de la figura 7.5.`,
      },
      {
        t: "fig",
        src: "/notes/fig/7-05.webp",
        num: "7.5",
        caption: "Dilatación del tiempo y contracción de la longitud.",
      },
      {
        t: "p",
        text: r`El observador dispara un destello y mide el intervalo de tiempo $\Delta t'$ entre el destello original y el destello de vuelta al espejo, este tiempo es $\Delta t' = \frac{2D}{c}$. Consideremos ahora estos mismos sucesos, el destello de ida y el de vuelta, según serán observados en el sistema $S$, en donde el observador $O'$ y el espejo se están moviendo con velocidad constante $v$ hacia la derecha. Los sucesos ocurren en dos lugares diferentes $x_1$ y $x_2$ en el sistema $S$ debido a que entre el destello original y el de vuelta el observador $O'$ se ha movido una distancia horizontal $v\Delta t$, en donde $\Delta t = t_2 - t_1$ es el intervalo de tiempo que transcurre entre los sucesos vistos desde $S$. El camino recorrido por la luz es mayor en $S$ que en $S'$, sin embargo debido al postulado de Einstein la luz se mueve con la misma velocidad en $S$ que en el sistema $S'$. Puesto que en $S$ la luz recorre mayor distancia con la misma velocidad, deberá emplear mas tiempo en alcanzar el espejo y volver. El intervalo de tiempo medido en $S$ es por tanto mas largo que en $S'$, calculemos este $\Delta t$ en función de $\Delta t'$. Considerando el triángulo precedente tenemos:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned}\left(\frac{c\Delta t}{2}\right)^2 &= D^2 + \left(\frac{v\Delta t}{2}\right)^2,\\ \frac{c^2\Delta t^2}{4} - \frac{v^2\Delta t^2}{4} &= D^2,\\ \frac{\Delta t^2}{4}\left(c^2 - v^2\right) = D^2 &\Rightarrow \Delta t^2 = \frac{4D^2}{c^2 - v^2}.\end{aligned}`,
      },
      {
        t: "eq",
        tex: r`\Delta t = \frac{2D}{\sqrt{c^2 - v^2}} = \frac{2D}{c}\,\frac{1}{\sqrt{1 - \frac{v^2}{c^2}}} \text{ y como } \Delta t' = \frac{2D}{c} \text{ resulta}`,
      },
      {
        t: "eq",
        tex: r`\boxed{\Delta t = \frac{\Delta t'}{\sqrt{1 - \frac{v^2}{c^2}}} = \gamma\Delta t'} \quad \text{con } \gamma \geq 1,`,
      },
      {
        t: "p",
        text: r`en donde si $v \ll c \Rightarrow \gamma \to 1$ y se observa que $\Delta t \approx \Delta t'$, siendo esta la predicción clásica, o sea que el efecto es muy poco observable. Los observadores en $S$ dirán que el reloj que tiene $O'$ en $S'$ retrasa puesto que $O'$ señala un intervalo de tiempo mas corto ($\Delta t'$) entre estos dos sucesos. En $S'$ puede utilizarse un único reloj para medir el intervalo de tiempo puesto estos ocurren en el mismo lugar, en cambio en $S$ deben utilizarse dos relojes sincronizados puesto que estos ocurren en dos lugares distintos. El tiempo entre sucesos que ocurren en el mismo lugar en un sistema de referencia se denomina tiempo propio (en nuestro caso $\Delta t'$). El intervalo de tiempo medido en cualquier otro sistema de referencia es siempre mayor que el tiempo propio. Este aumento o expansión se denomina dilatación del tiempo. Este fenómeno está relacionado con otro, la contracción de las longitudes. La longitud de un objeto medido en el sistema de referencia en el cuál el objeto está en reposo se denomina su longitud propia. En un sistema de referencia en el cuál el objeto se está moviendo la longitud medida es mas corta que su longitud propia. Supóngase en el ejemplo anterior que en $x_1$ y $x_2$ están los extremos de una varilla de longitud $L_0 = x_2 - x_1 = v\Delta t$, esto es observado desde el sistema $S$. De acuerdo con el observador $O'$ situado en el sistema $S'$ la varilla se mueve con la velocidad $v$ y emplea un tiempo $\Delta t'$ para moverse pasando delante de él. La longitud de la varilla en este sistema es $L' = v\Delta t'$ y como el intervalo de tiempo $\Delta t'$ es menor que $\Delta t$, la longitud $L'$ es menor que $L_0$:`,
      },
      {
        t: "eq",
        tex: r`L' = v\Delta t' = v\frac{\Delta t}{\gamma}`,
      },
      {
        t: "eq",
        tex: r`\boxed{L' = L_0\sqrt{1 - \frac{v^2}{c^2}} = \frac{L_0}{\gamma}} \quad \text{contracción de la longitud.}`,
      },
      {
        t: "p",
        text: "Se suele referirse a esta última como contracción de Lorentz - Fitzgerald. Es importante señalar, en ambos fenómenos, que los observadores situados en ambos sistemas de referencia miden la misma velocidad relativa. Siguiendo este análisis se verá que desde el advenimiento de la Teoría de la Relatividad el tiempo ha perdido el carácter de absoluto que mantuvo en la Física durante muchos años, lo mismo ocurrió con la longitud. Ahora estas dos magnitudes resultan relativas al sistema de referencia respecto del cual se miden.",
      },
    ],
  },
  {
    id: "7.4",
    chapter: "7",
    title: "Sobre el concepto de simultaneidad",
    blocks: [
      {
        t: "p",
        text: r`Supóngase que en dos puntos $A$ y $B$ muy distantes el uno del otro sobre la vía de un ferrocarril ha caído un rayo, y que además se afirma que esos dos rayos han sido simultáneos. Es necesario definir que se entiende por simultaneidad:`,
      },
      {
        t: "box",
        kind: "def",
        title: "1 (Simultaneidad)",
        blocks: [
          {
            t: "p",
            text: "Dos sucesos en un sistema de referencia son simultáneos si las señales luminosas procedentes de ellos alcanzan en el mismo instante a un observador situado a mitad de camino entre dichos sucesos.",
          },
        ],
      },
      {
        t: "p",
        text: r`Esto es cierto puesto que la luz, dada su velocidad constante $c$ necesita el mismo tiempo para recorrer la distancia $\bar{AM}$ que la distancia $\bar{BM}$. Ahora bien supóngase que en esa vía avanza un tren muy largo con una velocidad constante $v$.`,
      },
      {
        t: "p",
        text: r`Cuando se dice que los relámpagos $A$ y $B$ son simultáneos con respecto a la vía férrea, eso significa que los rayos luminosos que parten de los puntos $A$ y $B$ se encuentran en el punto medio $M$ de $\bar{AB}$. Pero los acontecimientos $A$ y $B$ corresponden también a los lugares $A$ y $B$ en el tren. Sea $M'$ el punto medio de la recta $\bar{AB}$ del tren en marcha, es cierto que este punto $M'$ coincide con $M$ en el instante en que se produce el relámpago visto desde la vía, pero en el diagrama dicho punto $M'$ se desplaza hacia la derecha con velocidad $v$.`,
      },
      {
        t: "p",
        text: r`Un observador colocado en $M'$, al producirse el fenómeno, avanza hacia el rayo $B$ mientras que se adelanta al rayo de luz proveniente de $A$ (visto esto desde el terraplén). Por consiguiente el observador verá el rayo de luz proveniente de $B$ antes que el rayo proveniente de $A$, lógicamente dado que al acercarse hacia el punto $B$ y siendo la velocidad de la luz una constante entonces tardará menos tiempo en alcanzarlo debido a que recorre una distancia menor. Los observadores que utilizan el tren como sistema de referencia deben llegar a la conclusión de que el relámpago $B$ se produjo antes que el relámpago $A$, arribamos entonces al resultado que sigue:`,
      },
      {
        t: "fig",
        src: "/notes/fig/7-06.webp",
        num: "7.6",
        caption: "Simultaneidad de eventos. Sistema S.",
      },
      {
        t: "fig",
        src: "/notes/fig/7-07.webp",
        num: "7.7",
        caption: "Simultaneidad de eventos. Sistema S’.",
      },
      {
        t: "box",
        kind: "def",
        title: "2 (Relatividad de la Simultaneidad)",
        blocks: [
          {
            t: "p",
            text: "Dos sucesos que son simultáneos en un sistema de referencia no lo son en otro sistema que se mueva respecto del primero.",
          },
        ],
      },
      {
        t: "p",
        text: r`Este análisis permite plantear el problema de la sincronización de relojes. Cada sistema tiene su tiempo propio (según se ha visto); una indicación de tiempo solo tiene significado cuando se indica el sistema de referencia al que se refiere. ¿Cómo puede sincronizarse dos relojes separados en el espacio? Un método evidente consiste en poner juntos los relojes y hacer que marquen el mismo tiempo, llevándolos luego a sus posiciones originales. Pero esto tiene el problema de que, como se ha visto, cada reloj marcha mas lento durante el tiempo que se está moviendo, según el resultado de la dilatación del tiempo. Si los relojes están en reposo en los puntos $A$ y $B$ distantes $L$ en el sistema $S$ y un observador en $A$ mira el reloj en $B$ haciendo que su reloj marque el mismo tiempo, los relojes no estarán sincronizados debido al tiempo $\frac{L}{c}$ que tarda la luz en recorrer el espacio que separa un reloj de otro. Para efectuar la sincronización deberá hacer la corrección $\frac{L}{c}$ en su marca de tiempo. Después de haber discutido el concepto de simultaneidad relativa y de la sincronización es posible afirmar: “Los relojes sincronizados en un sistema de referencia no lo están en ningún otro sistema que se mueva respecto al primero”. La comprensión de estos hechos normalmente resuelve todas las paradojas de la relatividad. Desgraciadamente la creencia intuitiva (e incorrecta) de que la simultaneidad es una relación absoluta es difícil de eliminar.`,
      },
    ],
  },
  {
    id: "7.5",
    chapter: "7",
    title: "Transformación de Lorentz",
    blocks: [
      {
        t: "p",
        text: r`La relación más general entre las coordenadas de dos sistemas o marcos de referencia inerciales corresponde a una transformación lineal $\mathbf{T}$. Considerando dos sistemas de coordenadas, $S\,(x, y, z, t)$ y $S'\,(x', y', z', t')$, cuyos orígenes coinciden para $t = t' = 0$, sus ejes son paralelos ($x \parallel x'$, $y \parallel y'$, $z \parallel z'$) y estos permanecen perpendiculares entre sí, y que se desplazan uno del otro a lo largo del eje $x, x'$ a velocidad constante $u$$^{1}$ se tiene:`,
      },
      {
        t: "fn",
        n: 1,
        text: "Estas suposiciones se adoptan para simplificar las relaciones entre las coordenadas y facilitar el análisis sin perder generalidad.",
      },
      {
        t: "eq",
        tex: r`\left(x'; t'\right) = \mathbf{T}\left(x; t\right) = \begin{cases} x' = ax + bt \\ t' = mx + nt \end{cases}`,
      },
      {
        t: "p",
        text: r`Una situación que debe cumplirse es que si un objeto en reposo en $S'$ en la posición $x' = 0$ se mueve a velocidad constante $u = \frac{dx}{dt} = \frac{x}{t}$ en $S$, $x'$ no debe cambiar para ningún instante de tiempo $t$:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned}\forall t:\ x' = 0 = ax + bt \;\therefore\; b &= -a\frac{x}{t} = -au,\\ x' &= a\left(x - ut\right).\end{aligned}`,
      },
      {
        t: "p",
        text: "De esta manera, $u$ es la velocidad relativa entre los marcos de referencia:",
      },
      {
        t: "eq",
        tex: r`\left(x'; t'\right) = \mathbf{T}\left(x; t\right) = \begin{cases} x' = a\left(x - ut\right) \\ t' = mx + nt \end{cases}`,
      },
      {
        t: "p",
        text: r`De acuerdo al principio de la relatividad, el análisis anterior debe ser igualmente válido para el observador en $S'$, ya que ningún sistema inercial tiene privilegio sobre otro; en función de sus coordenadas deberá poder obtener las del marco $S$ empleando la misma transformación, considerando en su caso una velocidad relativa de signo opuesto:`,
      },
      {
        t: "eq",
        tex: r`\left(x; t\right) = \mathbf{T}\left(x'; t'\right) = \begin{cases} x = a\left(x' + ut'\right) \\ t = mx' + nt' \end{cases}`,
      },
      {
        t: "p",
        text: r`Para obtener $m$ y $n$ se debe decidir que magnitud será invariable o absoluta para todos los marcos de referencia. En el caso de la transformación de Galileo, esta magnitud es el tiempo, por lo que:`,
      },
      {
        t: "eq",
        tex: r`\forall t:\ t' = mx + nt = t \;\therefore\; m = 0,\ n = 1.`,
      },
      {
        t: "p",
        text: r`Comparando las transformaciones de $S'$ a $S$ y viceversa se deduce que $a = 1$ quedando:`,
      },
      {
        t: "eq",
        tex: r`\left(x'; t'\right) = \mathbf{G}\left(x; t\right) = \begin{cases} x' = x - ut \\ y' = y \\ z' = z \\ t' = t \end{cases}`,
      },
      {
        t: "p",
        text: "De esta manera, la transformación de Galileo conduce a la familiar «ley de adición de velocidades»:",
      },
      {
        t: "eq",
        tex: r`\begin{aligned}v_x' = \frac{dx'}{dt'} &= \frac{dx'}{dt}\frac{dt}{dt'} = \frac{d}{dt}\left(x - ut\right)\frac{d}{dt'}\left(t'\right) = \frac{dx}{dt} - u\\ v_x' &= v_x - u\end{aligned}`,
      },
      {
        t: "p",
        text: r`Debe quedar claro que esta transformación no está de acuerdo con los postulados de Einstein de la relatividad especial. Si la luz se mueve a lo largo del eje $x$ con velocidad $c$, estas expresiones implican que $v_x' = c - u$ en lugar de $v_x' = c$, estando esta última de acuerdo con la experiencia y con los postulados de Einstein. Las ecuaciones de transformación clásicas deben modificarse para estar de acuerdo con los postulados de Einstein y para reducirse a las ecuaciones clásicas cuando $u$ sea mucho menor que $c$. Entonces, si un rayo de luz es emitido desde el origen de coordenadas de dos marcos de referencia $x = x' = 0$ en $t = t' = 0$, los cuales se desplazan entre sí a una velocidad $u$, ambos observadores deben medir la progresión de este rayo a velocidad $c$:`,
      },
      {
        t: "eq",
        tex: r`c = \frac{x}{t} = \frac{x'}{t'} \;\Rightarrow\; \begin{cases} x' = a\left(x - ut\right) = ax\left(1 - \frac{u}{c}\right) \\ x = a\left(x' + ut'\right) = ax'\left(1 + \frac{u}{c}\right) \end{cases}`,
      },
      {
        t: "p",
        text: "Multiplicando miembro a miembro las expresiones se obtiene el valor de la constante $a$:",
      },
      {
        t: "eq",
        tex: r`\begin{aligned}x'x &= ax\left(1 - \frac{u}{c}\right)ax'\left(1 + \frac{u}{c}\right) = a^2 x'x\left(1 - \frac{u^2}{c^2}\right),\\ \gamma \doteq a &= \frac{1}{\sqrt{1 - \frac{u^2}{c^2}}}.\end{aligned}`,
      },
      {
        t: "p",
        text: r`Quedando la transformación de la coordenada espacial $x' = \gamma\left(x - ut\right)$ y $x = \gamma\left(x' + ut'\right)$. Despejando $t'$ de la segunda y reemplazando $x'$ de la primera se obtiene:`,
      },
      {
        t: "eq",
        tex: r`t' = \frac{\frac{x}{\gamma} - x'}{u} = \frac{\frac{x}{\gamma} - \gamma\left(x - ut\right)}{u} = \gamma t + \left(\frac{1 - \gamma^2}{\gamma}\right)\frac{x}{u}.`,
      },
      {
        t: "p",
        text: r`Ya que $\frac{1-\gamma^2}{\gamma} = -\gamma\frac{u^2}{c^2}$, queda:`,
      },
      {
        t: "eq",
        tex: r`t' = \gamma t - \gamma\frac{u}{c^2}x`,
      },
      {
        t: "p",
        text: r`Por comparación de términos, las constantes resultan $m = -\gamma\frac{u}{c^2}$ y $n = \gamma$. Esta transformación se denomina de Lorentz:`,
      },
      {
        t: "eq",
        tex: r`\left(x'; t'\right) = \mathbf{L}\left(x; t\right) = \begin{cases} x' = \gamma\left(x - ut\right) \\ y' = y \\ z' = z \\ t' = \gamma\left(t - \frac{u}{c^2}x\right) \end{cases}`,
      },
      {
        t: "p",
        text: "Para obtener la correcta transformación de velocidades de un sistema a otro se deriva adecuadamente:",
      },
      {
        t: "eq",
        tex: r`\begin{aligned}v_x' = \frac{dx'}{dt'} &= \frac{dx'}{dt}\frac{dt}{dt'} = \frac{d}{dt}\left(\gamma\left(x - ut\right)\right)\frac{d}{dt'}\left(\gamma\left(t' + \frac{u}{c^2}x'\right)\right)\\ v_x' &= \gamma^2\left(\frac{dx}{dt} - u\right)\left(1 + \frac{u}{c^2}\frac{dx'}{dt'}\right) = \gamma^2\left(v_x - u\right)\left(1 + \frac{u}{c^2}v_x'\right)\\ v_x' &= \gamma^2\left(v_x - u\right) + \gamma^2\frac{u}{c^2}\left(v_x - u\right)v_x'\\ v_x' &= \frac{\gamma^2\left(v_x - u\right)}{1 - \gamma^2\frac{u}{c^2}\left(v_x - u\right)} = \frac{\left(v_x - u\right)}{\frac{1}{\gamma^2} - \frac{u\,v_x}{c^2} + \frac{u^2}{c^2}}\end{aligned}`,
      },
      {
        t: "p",
        text: r`Dado que $\frac{1}{\gamma^2} = 1 - \frac{u^2}{c^2}$ resulta finalmente:`,
      },
      {
        t: "eq",
        tex: r`v_x' = \frac{\left(v_x - u\right)}{1 - \frac{u\,v_x}{c^2}} \quad \text{y} \quad v_x = \frac{\left(v_x' + u\right)}{1 + \frac{u\,v_x'}{c^2}}`,
      },
      {
        t: "p",
        text: r`Se observa que estas expresiones tienden a la transformación de Galileo cuando $u \ll c$:`,
      },
      {
        t: "eq",
        tex: r`\text{si } u \ll c \Rightarrow \frac{u}{c^2} \to 0 \Rightarrow \begin{cases} v_x' \to v_x - u \\ v_x \to v_x' + u \end{cases}`,
      },
      {
        t: "p",
        text: r`¿Qué ocurre entonces cuando un pulso de luz que viaja con velocidad $v_x' = c$ en $S'$ se mide en $S$? Por la transformación vista es:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned}v_x &= \frac{\left(v_x' + u\right)}{1 + \frac{u\,v_x'}{c^2}} = \frac{\left(c + u\right)}{1 + \frac{u}{c}} = \frac{c + u}{\frac{c+u}{c}}\\ v_x &= c.\end{aligned}`,
      },
      {
        t: "p",
        text: r`Esto muestra que la velocidad de la luz es límite, ya que $S$ mide $c$ y no $c + u$. No se cumple la ley de adición de velocidades de la mecánica clásica. Por otro lado, si $S'$ se mueve con velocidad constante $u = c$, ocurre que:`,
      },
      {
        t: "eq",
        tex: r`v_x = \frac{\left(v_x' + u\right)}{1 + \frac{u\,v_x'}{c^2}} = \frac{\left(c + c\right)}{1 + \frac{c^2}{c^2}} = \frac{2c}{2} = c.`,
      },
      {
        t: "p",
        text: r`La velocidad de la luz es independiente del movimiento de la fuente emisora. Se cumple el segundo postulado de Einstein, estas ecuaciones están de acuerdo a los postulados y a la experiencia. Se comprueba toda la teoría expuesta a partir de la transformación de Lorentz, siendo las ecuaciones de transformación de velocidades entre ambos sistemas:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned}v_x' &= \frac{\left(v_x - u\right)}{1 - \frac{u\,v_x}{c^2}} & v_x &= \frac{\left(v_x' + u\right)}{1 + \frac{u\,v_x'}{c^2}}\\[1.2em] v_y' &= \frac{v_y}{\gamma\left(1 - \frac{u\,v_x}{c^2}\right)} & v_y &= \frac{v_y'}{\gamma\left(1 + \frac{u\,v_x'}{c^2}\right)}\\[1.2em] v_z' &= \frac{v_z}{\gamma\left(1 - \frac{u\,v_x}{c^2}\right)} & v_z &= \frac{v_z'}{\gamma\left(1 + \frac{u\,v_x'}{c^2}\right)}\end{aligned}`,
      },
    ],
  },
  {
    id: "7.6",
    chapter: "7",
    title: "Energía relativista",
    blocks: [
      {
        t: "p",
        text: r`En la mecánica clásica, la segunda ley de Newton demostraba que si $\sum_i \mathbf{F}_i = m\mathbf{a}$ es válido en un sistema de referencia, es válido en cualquier sistema de referencia que se mueva con velocidad constante respecto al primero. De acuerdo a la transformación de Galileo las aceleraciones en los dos sistemas son iguales (según se demostró anteriormente). Sin embargo según la transformación de Lorentz las aceleraciones medidas no son las mismas en los dos sistemas de referencia. Si una partícula tiene una aceleración $a_x$ y una velocidad $v_x$ en el sistema $S$, su aceleración en $S'$ se demuestra que es:`,
      },
      {
        t: "eq",
        tex: r`a_x' = \frac{a_x}{\gamma^3\left(1 - \frac{v_x u}{c^2}\right)^3}.`,
      },
      {
        t: "p",
        text: r`O bien las fuerzas se transforman de un modo semejante o la segunda ley de Newton no sigue siendo válida. Es razonable esperar que $\sum_i \mathbf{F}_i = m\mathbf{a}$ no sea válida a velocidades altas, porque esta ecuación implica que una fuerza constante acelerará a una partícula hasta una velocidad sin límite si actúa durante un tiempo suficientemente largo. Sin embargo si la velocidad fuese mayor que $c$ en algún sistema $S$, no podríamos realizar la transformación desde $S$ hasta el sistema $S'$ (por ejemplo en el cual la partícula esté en reposo), debido a que $\gamma$ se hace imaginario si $u > c$. Aparte según las ecuaciones de transformación de velocidades, si la velocidad de una partícula es menor que $c$ en el sistema $S$, es menor que $c$ en todos los sistemas que se mueven respecto a $S$ con velocidad menor que $c$. Es razonable la conclusión que las partículas nunca tienen velocidades mayores a $c$. Al abordar el problema de la transformación de las fuerzas se define la cantidad de movimiento relativista de modo que coincida con $\sum_i m_i\mathbf{v}_i$ de la mecánica clásica, magnitud que se conserva. Pero la cantidad de movimiento no se conserva relativísticamente, es decir que la conservación de la cantidad de movimiento de las partículas que componen un sistema, $\sum_i m_i\mathbf{v}_i$, es una aproximación que solamente es válida a bajas velocidades. Se define la cantidad de movimiento relativista de una partícula de modo que posea las siguientes propiedades:`,
      },
      {
        t: "list",
        ordered: true,
        items: [
          r`$\mathbf{P}$ se conserva en las colisiones.`,
          r`$\mathbf{P}$ tiende a $m\mathbf{v}$ cuando $\frac{v}{c} \to 0$.`,
        ],
      },
      {
        t: "eq",
        tex: r`\mathbf{P} = \frac{m\mathbf{u}}{\sqrt{1 - \frac{u^2}{c^2}}},`,
      },
      {
        t: "p",
        text: r`donde $\mathbf{u}$ es la velocidad de la partícula (y $u$ su módulo). Una interpretación de la expresión anterior es que la masa de un objeto aumenta con la velocidad. Para facilitar la comprensión de los conceptos anteriores se suele utilizar la expresión siguiente para determinar la masa relativista:`,
      },
      {
        t: "eq",
        tex: r`m^* = \gamma m_0 = \frac{m_0}{\sqrt{1 - \frac{u^2}{c^2}}} \Rightarrow \mathbf{P} = \gamma m_0 \mathbf{u}.`,
      },
      {
        t: "p",
        text: r`La masa del cuerpo en el sistema en que está en reposo se escribe $m_0$ y se denomina masa en reposo. Si ahora se definiesen las fuerzas como $\sum_i \mathbf{F}_i = \frac{d\mathbf{P}}{dt}$ lo mismo que en la mecánica clásica, podríamos a su vez definir energía cinética como el trabajo realizado por una fuerza no equilibrada al acelerar una partícula desde el reposo hasta cierta velocidad final:`,
      },
      {
        t: "eq",
        tex: r`E_C = \int_A^B \sum_i \mathbf{F}_i \cdot d\mathbf{l} = \int_A^B \frac{d}{dt}\left(\gamma m_0 \mathbf{u}\right)\cdot d\mathbf{l}`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned}E_C &= \int_0^u d\left(\gamma m_0 \mathbf{u}\right)\cdot\mathbf{u}, \text{ siendo } \frac{d\mathbf{l}}{dt} = \mathbf{u},\\ d\left(\gamma m_0 \mathbf{u}\right) &= m_0\left(1 - \frac{u^2}{c^2}\right)^{-\frac{3}{2}} d\mathbf{u},\\ E_C &= \int_0^u m_0\left(1 - \frac{u^2}{c^2}\right)^{-\frac{3}{2}}\mathbf{u}\cdot d\mathbf{u} = m_0 c^2\left(\frac{1}{\sqrt{1 - \frac{u^2}{c^2}}} - 1\right)\\ E_C &= m^* c^2 - m_0 c^2.\end{aligned}`,
      },
      {
        t: "p",
        text: r`La expresión correspondiente a la energía cinética se compone de dos términos. Uno de ellos $m^* c^2$ depende de la velocidad de la partícula, y el otro $m_0 c^2$ es independiente de la velocidad, a este se lo denomina energía en reposo de la partícula. La energía total $E$ se define entonces como la suma de la energía cinética y la energía en reposo.`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned}E &= \gamma m_0 c^2 = m^* c^2\\ E &= E_C + m_0 c^2\\ E &= m_0 c^2 + K.\end{aligned}`,
      },
      {
        t: "eq",
        tex: r`\boxed{E = \frac{m_0 c^2}{\sqrt{1 - \frac{u^2}{c^2}}}} \quad \text{Definición de energía total.}`,
      },
      {
        t: "p",
        text: r`Así pues el trabajo realizado por una fuerza no equilibrada aumenta la energía desde un valor en reposo $m_0 c^2$ hasta $\gamma m_0 c^2$ (o bien aumenta la masa desde $m_0$ hasta $\gamma m_0$). La física prerrelativista consideraba dos principios de conservación como lo son, el principio de conservación de la energía y el de conservación de la masa, y estos eran considerados independientes uno del otro. En virtud de la teoría de la Relatividad dichos principios han quedado reunidos en uno solo, si un cuerpo estando en movimiento absorbe una cantidad de energía su masa inercial aumenta. La masa inercial de un sistema de cuerpos puede ser considerada como la medida de su energía.`,
      },
      {
        t: "p",
        text: "La mecánica clásica ha tenido que sufrir una transformación para estar conforme al postulado de la teoría de la relatividad restringida. Sin embargo esta modificación se refiere fundamentalmente a las leyes de los movimientos rápidos en los cuales la velocidad de la materia no es demasiado pequeña en comparación con la velocidad de la luz. La experiencia nos muestra que las partícula atómicas (electrones, iones) se encuentran animadas de esos movimientos tan rápidos, en cuanto a los otros movimientos las divergencias con respecto a las leyes de la mecánica clásica son tan pequeñas que no pueden ser observadas en la práctica. Tampoco es posible hacer una comparación directa del principio de conservación de la masa - energía con la experiencia, debido a que las variaciones de energía que se pueden comunicar a un sistema no son suficientemente grandes para hacer perceptible el cambio de la masa inercial del sistema.",
      },
    ],
  },
  {
    id: "7.7",
    chapter: "7",
    title: "Teoría de la Relatividad Generalizada",
    blocks: [
      {
        t: "p",
        text: r`Las ideas fundamentales expresadas hasta aquí han sido las concernientes al principio de la relatividad restringida, es decir el principio de la relatividad física de todo movimiento uniforme. Se ha enunciado que para la descripción física de los procesos de la naturaleza ninguno de los sistemas de referencia puede ser preferido al otro, por ejemplo entre $S$ y $S'$. Por ejemplo una partícula material abandonada a sí misma y suficientemente alejada de todas las otras partículas materiales, se encuentra animada de un movimiento rectilíneo y uniforme. Con respecto a $S$ la ley de dicho movimiento debe ser tan simple como sea posible, sin embargo además de $S$ todos los otros sistemas de referencia $S'$ deben ser equivalentes para la formulación de dicha ley, cuando los mismos ejecutan con respecto a $S$ un movimiento rectilíneo y uniforme sin rotación. El paso de las coordenadas que determinan la posición espacial y temporal de un acontecimiento entre los sistemas de referencia está dado por la transformación de Lorentz, que contiene a la de Galileo y se transforma en esta, cuando las velocidades relativas de los sistemas y sucesos eran bajas en comparación con la de la luz. Aparte esta transformación está de acuerdo a la experiencia y fue deducida de los postulados de Einstein. Todos estos sistemas son tratados bajo el principio de la Relatividad restringida, o bien, Teoría de la Relatividad restringida. El principio de la Relatividad generalizada dice que: “Todos los cuerpos de referencia, cualquiera sea su estado de movimiento, son equivalentes para la descripción de la naturaleza”. Esto nos dice que no hay sistema de referencia privilegiado para realizar tal descripción, todos son equivalentes entre si. La base de la Teoría de la Relatividad generalizada es el principio de equivalencia: “Un campo gravitatorio homogéneo es completamente equivalente a un sistema de referencia acelerado uniformemente”. Este principio surge de la mecánica de Newton:`,
      },
      {
        t: "list",
        items: [
          r`$F = m_i a$ en donde $m_i$ es la masa inercial del cuerpo acelerado.`,
          r`$F = m_g g$ si la gravitación es la causa de la aceleración, en donde $m_g$ es la masa gravitatoria de dicho cuerpo.`,
        ],
      },
      {
        t: "p",
        text: r`Entonces es $a = \frac{m_i}{m_g}g$. Si, como lo demuestra la experiencia, la aceleración producida por un cierto campo gravitatorio es siempre la misma independientemente de la naturaleza y del estado del cuerpo, entonces la relación entre la masa gravitatoria y la masa inercial debe ser la misma para todos los cuerpos. Eligiendo convenientemente las unidades se puede hacer que dicha relación sea igual a la unidad obteniéndose el enunciado siguiente: “la masa gravitatoria de un cuerpo es igual a su masa inercial”. Einstein supuso que esta equivalencia se aplicaba a toda la física y no solo a la mecánica. De hecho, los resultados obtenidos en experiencias realizadas en un sistema de referencia acelerado no pueden distinguirse de las realizadas en un campo gravitatorio uniforme, si la aceleración $a$ y el campo gravitatorio $g$ poseen el mismo valor.`,
      },
      {
        t: "fig",
        src: "/notes/fig/7-08.webp",
        num: "7.8",
        caption:
          "Experimento realizado en un sistema acelerado vs en presencia de un campo gravitatorio.",
      },
      {
        t: "p",
        text: r`En ambos casos se mide el mismo tiempo de caída hasta el suelo. No puede realizarse dentro del compartimiento ningún experimento mecánico que permita distinguir si el compartimiento está realmente acelerándose en el espacio, o si está en reposo (o moviéndose con velocidad uniforme) en presencia de un campo gravitatorio uniforme $g = -a$. A modo informativo se exponen algunas de las consecuencias de dicha hipótesis.`,
      },
      {
        t: "list",
        items: [
          r`La primer consecuencia del principio de equivalencia es la desviación de un haz luminoso dentro de un campo gravitatorio; esta fue de las primeras que se comprobaron experimentalmente. Un haz luminoso se acelerará en un campo gravitatorio del mismo modo que lo hacen objetos de mayor masa. Por ejemplo cerca de la superficie de la Tierra la luz “caerá” con una aceleración de $9{,}81$ m/s$^2$, esto es muy difícil de observar debido a la enorme velocidad del haz luminoso. En una distancia de 3000 km, que es recorrida por la luz en solo $0{,}01$ s, dicho haz caerá aproximadamente en $0{,}5$ mm.`,
        ],
      },
      {
        t: "fig",
        src: "/notes/fig/7-09.webp",
        num: "7.9",
        caption: "Posición aparente de una estrella oculta tras el sol.",
      },
      {
        t: "p",
        text: "Einstein supuso que la desviación del haz de luz podría observarse cuando la luz procedente de una estrella lejana pasara cerca del Sol. Dicha desviación fue observada por primera vez en 1.919 durante un eclipse de Sol.",
      },
      {
        t: "list",
        items: [
          r`Otra predicción que se deduce de la teoría de la Relatividad General es el exceso de precesión del perihelio de la órbita de Mercurio en $0{,}01^\circ$ aproximadamente. Este efecto fue conocido desde hace tiempo, pero la mecánica newtoniana de los cuerpos celestes no lo pudo explicar.`,
          "Una tercer predicción se refiere a la variación de los intervalos de tiempo y frecuencias de la luz en un campo gravitatorio. Un reloj situado en una región de potencial gravitatorio bajo irá mas despacio que otro colocado en una región de potencial elevado. Como un átomo en vibración puede considerarse como un reloj, la frecuencia de vibración en una región de bajo potencial será inferior que la del mismo átomo colocado en una región de alto potencial. Este desplazamiento hacia las frecuencias inferiores y por consiguiente hacia las longitudes de onda mas largas se denomina “corrimiento hacia el rojo gravitatorio”.",
          "Una predicción mas, la constituye la posible existencia de los agujeros negros, hecha en 1.939. De acuerdo con la teoría si la densidad de un objeto como una estrella, es suficientemente grande, la atracción gravitatoria será tan elevada que no podrá escapar de ella nada, ni siquiera la luz u otra radiación electromagnética. Una consecuencia de un objeto así es que nada de lo que ocurre en su interior puede comunicarse al mundo exterior.",
        ],
      },
    ],
  },
];
