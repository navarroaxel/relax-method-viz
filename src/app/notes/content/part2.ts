import type { Section } from "../types";
const r = String.raw;
export const PART_2: Section[] = [
  {
    id: "2.5",
    chapter: "2",
    title: "Imágenes electrostáticas",
    blocks: [
      {
        t: "p",
        text: r`Para un conjunto dado de condiciones en la frontera, la solución de la ecuación de Laplace es única; de modo que si obtenemos una solución de $V(x;y;z)$ por cualquier medio y si esta $V$ satisface todas las condiciones en la frontera, entonces se ha encontrado una solución completa del problema. El método de las imágenes es un procedimiento para lograr este resultado sin resolver específicamente la ecuación diferencial.`,
      },
      {
        t: "p",
        text: r`Un número suficiente de problemas de interés caen dentro de esta categoría; se exponen a continuación algunos casos de estudio. Este método sustituye las superficies limitadoras por “cargas imagen apropiadas”, que reproducen las condiciones iniciales del problema; de esta forma se pueden determinar las distribuciones de potencial en forma bastante sencilla.`,
      },
      {
        t: "p",
        text: r`Ejemplo 5. Hallar la densidad de carga superficial debido a una carga situada por encima a un plano conductor a potencial nulo (plano de tierra, figura 2.10).`,
      },
      {
        t: "fig",
        src: "/notes/fig/2-10.webp",
        num: "2.10",
        caption: "Carga puntual frente a plano de tierra.",
      },
      {
        t: "p",
        text: r`Se observa que las líneas de campo no constituyen un modelo radial, por lo tanto no es viable la expresión $\mathbf{E} = \frac{q}{4\pi\epsilon R^2}\mathbf{a_R}$ para calcular el campo y por consiguiente tampoco es válida la expresión del potencial derivada de aquella, $V = \frac{q}{4\pi\epsilon R}$, para hallar el potencial de un punto en el espacio.`,
      },
      {
        t: "p",
        text: r`Para resolver el problema, se sustituye el plano conductor por una carga puntual imagen, la cual posee signo contrario a la original:`,
      },
      {
        t: "p",
        text: r`Como se observa en la figura 2.11, la situación no cambia en $y>0$ ni tampoco las condiciones de borde del problema. El potencial en un punto $P(x;y;z)$ debido a las dos cargas resulta:`,
      },
      {
        t: "eq",
        tex: r`V(x;y;z) = \frac{q}{4\pi\epsilon}\left(\frac{1}{R^{+}} - \frac{1}{R^{-}}\right)`,
      },
      {
        t: "eq",
        tex: r`V(x;y;z) = \begin{cases} \dfrac{q}{4\pi\epsilon}\left(\dfrac{1}{\sqrt{x^2+(y-d)^2+z^2}} - \dfrac{1}{\sqrt{x^2+(y+d)^2+z^2}}\right) & \text{si } y>0, \\ 0 & \text{si } y\le 0. \end{cases}`,
      },
      {
        t: "fig",
        src: "/notes/fig/2-11.webp",
        num: "2.11",
        caption: "Carga puntual e imagen.",
      },
      {
        t: "p",
        text: r`Puesto que se satisfacen las condiciones de borde, la ecuación del potencial es la solución correcta. El método de las imágenes puede usarse para determinar soluciones de potencial y campo únicamente en la región donde no se encuentran las cargas imágenes.`,
      },
      {
        t: "p",
        text: r`El campo en cualquier punto sobre el plano de tierra puede calcularse a partir del potencial:`,
      },
      {
        t: "eq",
        tex: r`\mathbf{E} = -\nabla V = \frac{q}{4\pi\epsilon}\left(\frac{x\,\mathbf{a_x}+(y-d)\,\mathbf{a_y}+z\,\mathbf{a_z}}{\left(x^2+(y-d)^2+z^2\right)^{3/2}} - \frac{x\,\mathbf{a_x}+(y+d)\,\mathbf{a_y}+z\,\mathbf{a_z}}{\left(x^2+(y+d)^2+z^2\right)^{3/2}}\right).`,
      },
      {
        t: "p",
        text: r`Finalmente es posible obtener la densidad superficial de carga en el plano conductor a través de`,
      },
      {
        t: "eq",
        tex: r`E = \frac{\rho_s}{\epsilon} \Rightarrow \rho_s = \|\mathbf{E}(x;0;z)\|\,\epsilon`,
      },
      {
        t: "eq",
        tex: r`\boxed{\rho_s = -\frac{qd}{2\pi\left(x^2+d^2+z^2\right)^{3/2}}.}`,
      },
      {
        t: "p",
        text: r`Ejemplo 6. Hallar la distribución de carga inducida sobre el plano conductor, debido a la configuración de potenciales de la figura 2.12:`,
      },
      {
        t: "fig",
        src: "/notes/fig/2-12.webp",
        num: "2.12",
        caption: "Cono a potencial frente a plano de tierra.",
      },
      {
        t: "p",
        text: r`El problema presenta simetría esférica; el potencial es constante en $R$ y $\varphi$, sólo existe variación del mismo según $\theta$. El laplaciano se reduce a`,
      },
      {
        t: "eq",
        tex: r`\nabla^2 V = \frac{1}{R^2\operatorname{sen}(\theta)}\frac{d}{d\theta}\left(\operatorname{sen}(\theta)\frac{dV}{d\theta}\right) = 0,`,
      },
      { t: "p", text: r`con lo cual el potencial resulta` },
      {
        t: "eq",
        tex: r`\begin{aligned} \frac{d}{d\theta}\left(\operatorname{sen}(\theta)\frac{dV}{d\theta}\right) = 0 &\Rightarrow \operatorname{sen}(\theta)\frac{dV}{d\theta} = K \\ dV = K\frac{d\theta}{\operatorname{sen}(\theta)} &\Rightarrow V = K\int \operatorname{cosec}(\theta)\,d\theta \end{aligned}`,
      },
      {
        t: "eq",
        tex: r`V(\theta) = K\ln\left(\tan\left(\frac{\theta}{2}\right)\right) + C \quad \text{sujeta a las condiciones} \quad \begin{cases} V(10^\circ) = 100\text{ V}, \\ V(90^\circ) = 0\text{ V}. \end{cases}`,
      },
      {
        t: "p",
        text: r`Hallando la solución particular del problema se obtiene:`,
      },
      {
        t: "eq",
        tex: r`\begin{cases} K\ln(\tan(5^\circ)) + C = 100\text{ V} \\ K\ln(\tan(45^\circ)) + C = 0\text{ V} \end{cases} \quad \text{de donde } K = \frac{100\text{ V}}{\ln(\tan(5^\circ))} \text{ y } C = 0.`,
      },
      { t: "p", text: r`Finalmente, el potencial resulta` },
      {
        t: "eq",
        tex: r`V(R;\theta;\varphi) = 100\text{ V}\,\frac{\ln\left(\tan\left(\frac{\theta}{2}\right)\right)}{\ln\left(\tan(5^\circ)\right)} \quad \text{para } 0^\circ\le\theta\le 90^\circ \wedge R>0,`,
      },
      { t: "p", text: r`y el campo eléctrico` },
      {
        t: "eq",
        tex: r`\begin{aligned} \mathbf{E}(R;\theta;\varphi) = -\nabla V(R;\theta;\varphi) &= -\frac{1}{R}\frac{dV}{d\theta}\mathbf{a}_\theta = -\frac{100\text{ V}}{R\operatorname{sen}(\theta)\ln(\tan(5^\circ))}\mathbf{a}_\theta \\ \mathbf{E}(R;\theta;\varphi) &\approx \frac{41{,}05\text{ V}}{R\operatorname{sen}(\theta)}\mathbf{a}_\theta \quad \text{para } 0^\circ\le\theta\le 90^\circ \wedge R>0. \end{aligned}`,
      },
      {
        t: "p",
        text: r`Para hallar las densidades de carga inducida en el plano se utiliza la condición de separación entre un conductor y el espacio libre para un campo electrostático:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned} E_n = \frac{\rho_s}{\epsilon} &\Rightarrow \rho_s = \|\mathbf{E}(R;90^\circ;\varphi)\|\,\epsilon. \\ \rho_s &\approx -\frac{41{,}05\text{ V}}{R}\cdot 8{,}85\cdot 10^{-12}\text{ F/m} \end{aligned}`,
      },
      {
        t: "eq",
        tex: r`\boxed{\rho_s \approx -\frac{3{,}63\cdot 10^{-10}\text{ C/m}}{R} \quad \text{para } \theta = 90^\circ \wedge R>0.}`,
      },
      {
        t: "p",
        text: r`El signo negativo se corresponde con la dirección del campo eléctrico en el plano conductor.`,
      },
    ],
  },
  {
    id: "2.6",
    chapter: "2",
    title: "Energía electrostática",
    blocks: [
      {
        t: "p",
        text: r`El potencial eléctrico en un punto de un campo eléctrico define el trabajo (energía) necesario para traer una unidad de carga positiva desde el infinito a dicho punto:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned} W_2 &= q_2 V_2 = q_2\frac{q_1}{4\pi\epsilon_0 R_{12}} \\ W_2 &= q_1 V_1 = q_1\frac{q_2}{4\pi\epsilon_0 R_{12}} \\ 2W_2 = q_1V_1 + q_2V_2 &\Rightarrow W_2 = \frac{1}{2}\left(q_1V_1 + q_2V_2\right) \end{aligned}`,
      },
      { t: "p", text: r`Para una distribución continua:` },
      { t: "eq", tex: r`W_E = \frac{1}{2}\int_{V'}\rho_v V\;dV'.` },
      {
        t: "p",
        text: r`$V$ es el potencial en el punto donde la distribución de carga es $\rho_v$ y $V'$ es la región donde existe $\rho_v$. Toda la energía potencial del conjunto de cargas se almacena como energía electrostática. Sin embargo es más útil definir una función puntual para calcular la energía electrostática de un sistema de cargas que produce un campo $\mathbf{E}$, (también se dice energía almacenada en el campo electrostático).`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned} w_E &= \frac{1}{2}\epsilon E^2 \\ W_E = \int_{V'} w_E\;dV' &= \frac{1}{2}\int_{V'}\epsilon E^2\;dV'. \end{aligned}`,
      },
      {
        t: "p",
        text: r`Ejemplo 7. Calcular la energía electrostática almacenada en un capacitor plano.`,
      },
      {
        t: "eq",
        tex: r`W_E = \frac{1}{2}\int_{V'}\epsilon\left(\frac{V}{d}\right)^2 dV' = \frac{1}{2}\epsilon V^2\frac{S}{d}`,
      },
      { t: "eq", tex: r`\boxed{W_E = \frac{1}{2}CV^2.}` },
      {
        t: "p",
        text: r`Existe siempre una relación entre la energía electrostática almacenada en un campo y la capacidad del sistema en donde se encuentra ese campo, la expresión $W_E = \frac{1}{2}CV^2$ es válida para todo capacitor.`,
      },
    ],
  },
  {
    id: "2.7",
    chapter: "2",
    title: "Fuerzas electrostáticas",
    blocks: [
      {
        t: "p",
        text: r`Considerese un sistema aislado de cuerpos conductores cargados. Se supone que las fuerzas electrostáticas (ley de Coulomb) han desplazado uno de los cuerpos una distancia $d\mathbf{l}$.`,
      },
      {
        t: "p",
        text: r`El trabajo mecánico realizado a expensas de la disminución de energía electrostática almacenada es:`,
      },
      { t: "eq", tex: r`dW = -dW_E = \mathbf{F}_E\cdot d\mathbf{l}` },
      { t: "p", text: r`La fuerza puede calcularse entonces como:` },
      {
        t: "eq",
        tex: r`dW_E = \nabla W_E\cdot d\mathbf{l} \Rightarrow \mathbf{F}_E = -\nabla W_E`,
      },
      {
        t: "p",
        text: r`Para un sistema de tres dimensiones en coordenadas cartesianas:`,
      },
      {
        t: "eq",
        tex: r`F_{Ex} = -\frac{\partial W_E}{\partial x};\qquad F_{Ey} = -\frac{\partial W_E}{\partial y};\qquad F_{Ez} = -\frac{\partial W_E}{\partial z}.`,
      },
    ],
  },
  {
    id: "2.8",
    chapter: "2",
    title: "Ejemplos de aplicación",
    blocks: [
      { t: "h", id: "2.8.1", text: "La línea bifilar" },
      {
        t: "p",
        text: r`El potencial eléctrico a una distancia $r$ de una línea de carga infinita, con densidad $\rho_l$, puede determinarse integrando el campo $\mathbf{E}$ producido por la línea:`,
      },
      {
        t: "eq",
        tex: r`\mathbf{E} = \frac{\rho_l}{2\pi\epsilon_0 r}\mathbf{a}_r \Rightarrow V = -\int_{r_0}^{r}\mathbf{E}\cdot d\mathbf{r},`,
      },
      {
        t: "eq",
        tex: r`V = -\frac{\rho_l}{2\pi\epsilon_0}\int_{r_0}^{r}\frac{dr}{r} = \frac{\rho_l}{2\pi\epsilon_0}\ln\left(\frac{r_0}{r}\right).`,
      },
      {
        t: "p",
        text: r`El punto de referencia $r_0$, a potencial cero, no puede en este caso estar en el infinito pues $V$ sería infinito en todos los demás puntos, lo cual es un absurdo. Sean dos líneas infinitas de carga separadas por una distancia $D$, y sea $a$ el radio de los conductores, cumpliéndose que $D\gg a$.`,
      },
      {
        t: "p",
        text: r`El potencial del punto $P$ resulta por superposición:`,
      },
      {
        t: "eq",
        tex: r`V_P = V_1 + V_2 = \frac{\rho_l}{2\pi\epsilon_0}\ln\left(\frac{r_0}{r_1}\right) - \frac{\rho_l}{2\pi\epsilon_0}\ln\left(\frac{r_0}{r_2}\right) = \frac{\rho_l}{2\pi\epsilon_0}\ln\left(\frac{r_2}{r_1}\right).`,
      },
      { t: "p", text: r`Considerando $P$ sobre las líneas de carga:` },
      {
        t: "fig",
        src: "/notes/fig/2-13.webp",
        num: "2.13",
        caption: "Esquema de la línea bifilar.",
      },
      {
        t: "eq",
        tex: r`\begin{aligned} V_A &= \frac{\rho_l}{2\pi\epsilon_0}\ln\left(\frac{D-a}{a}\right) \\ V_B &= \frac{\rho_l}{2\pi\epsilon_0}\ln\left(\frac{a}{D-a}\right) \end{aligned}`,
      },
      {
        t: "p",
        text: r`La diferencia de potencial entre conductores resulta:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned} V_A - V_B &= \frac{\rho_l}{2\pi\epsilon_0}\ln\left(\frac{D-a}{a}\right) - \frac{\rho_l}{2\pi\epsilon_0}\ln\left(\frac{a}{D-a}\right) = \frac{\rho_l}{2\pi\epsilon_0}\ln\left(\frac{D-a}{a}\right)^2, \\ V_A - V_B &= \frac{\rho_l}{\pi\epsilon_0}\ln\left(\frac{D-a}{a}\right). \end{aligned}`,
      },
      {
        t: "p",
        text: r`y la capacidad por unidad de longitud, admitiendo la condición $D\gg a$:`,
      },
      {
        t: "eq",
        tex: r`\boxed{C = \frac{\rho_l}{V_A - V_B} \approx \frac{\pi\epsilon_0}{\ln\left(\frac{D}{a}\right)}.}`,
      },
      {
        t: "p",
        text: r`El punto de referencia a potencial cero, a distancia $r_0$ de las líneas, está representado genéricamente por $P_0$; siendo $P_0$ cualquier punto sobre el eje normal al segmento que une los centros de los conductores y es equidistante a ellos. En efecto, si en la expresión $V_p = \frac{\rho_l}{2\pi\epsilon_0}\ln\left(\frac{r_2}{r_1}\right)$ se hace $r_1 = r_2 = r_0$, se obtiene $V_P = 0$.`,
      },
      {
        t: "p",
        text: r`Es posible hallar ahora las líneas de potencial constante en cualquier plano transversal a la línea bifilar infinita, pues dada la simetría del problema la distribución de potencial en estos planos es siempre la misma. De las ecuaciones anteriores se puede escribir:`,
      },
      {
        t: "eq",
        tex: r`\frac{\rho_l}{\pi\epsilon_0} = \frac{V_A - V_B}{\ln\left(\frac{D}{a}\right)} \Rightarrow V_P = \frac{V_A - V_B}{2\ln\left(\frac{D}{a}\right)}\ln\left(\frac{r_2}{r_1}\right),`,
      },
      {
        t: "p",
        text: r`y referido a un plano cartesiano, perpendicular a la línea, resulta:`,
      },
      {
        t: "eq",
        tex: r`\begin{gathered} V(x;y) = \frac{V_L}{2\ln\left(\frac{D}{a}\right)}\ln\left(\frac{\sqrt{\left(x-\frac{D}{2}\right)^2 + y^2}}{\sqrt{\left(x+\frac{D}{2}\right)^2 + y^2}}\right), \\ V(x;y) = C \Rightarrow \frac{\left(x-\frac{D}{2}\right)^2 + y^2}{\left(x+\frac{D}{2}\right)^2 + y^2} = k^2, \\ \left(x-\frac{D}{2}\right)^2 + y^2 = k^2\left(x+\frac{D}{2}\right)^2 + k^2y^2, \\ x^2 - Dx + \frac{D^2}{4} + y^2 = k^2x^2 + k^2Dx + k^2\frac{D^2}{4} + k^2y^2, \\ x^2\left(k^2-1\right) + Dx\left(k^2+1\right) + \frac{D^2}{4}\left(k^2-1\right) + y^2\left(k^2-1\right) = 0. \end{gathered}`,
      },
      {
        t: "p",
        text: r`Si $k=1$ se obtiene $V(x;y)=0$ y se corresponde con la línea equipotencial, de potencial cero, coincidente con el eje que equidista de los conductores (eje $y$ del esquema):`,
      },
      { t: "eq", tex: r`k=1 \Rightarrow 2Dx = 0 \Rightarrow x=0.` },
      {
        t: "p",
        text: r`Esta es la solución geométrica que se corresponde con la ecuación del eje $y$.`,
      },
      {
        t: "p",
        text: r`Para cualquier otro punto del plano, $k\neq 1$, la última expresión es de la forma:`,
      },
      { t: "eq", tex: r`Ax^2 + Bx + E + Ay^2 = 0,` },
      { t: "eq", tex: r`x^2 + \frac{B}{A}x + y^2 = -\frac{E}{A},` },
      {
        t: "p",
        text: r`y define las líneas equipotenciales del plano perpendicular a la línea bifilar, las cuales son circunferencias no concéntricas con sus centros desplazados según el eje x.`,
      },
      {
        t: "fig",
        src: "/notes/fig/2-14.webp",
        num: "2.14",
        caption: "Líneas equipotenciales de la línea bifilar.",
      },
      {
        t: "h",
        id: "2.8.2",
        text: "La línea unifilar frente al plano de tierra",
      },
      {
        t: "p",
        text: r`Considérese una línea unifilar de radio de conductor $a$, situada a una altura $h$ sobre el plano de tierra. Se propone determinar el potencial en cualquier punto $P$ de un plano transversal a la dirección de la línea, supuesta infinita, y su capacidad distribuida respecto a tierra.`,
      },
      {
        t: "p",
        text: r`Debido al modelo de campo se plantea el problema a través del método de las imágenes. Para ello se considera una línea imagen de carga lineal $-\rho_l$ equidistante del plano de tierra. Por superposición de efectos resulta:`,
      },
      {
        t: "eq",
        tex: r`V_P = \frac{\rho_l}{2\pi\epsilon_0}\ln\left(\frac{r_0}{r_1}\right) - \frac{\rho_l}{2\pi\epsilon_0}\ln\left(\frac{r_0}{r_2}\right),`,
      },
      {
        t: "fig",
        src: "/notes/fig/2-15.webp",
        num: "2.15",
        caption:
          "Esquema de la línea unifilar y equivalente por el método de las imágenes.",
      },
      {
        t: "eq",
        tex: r`V_P = \frac{\rho_l}{2\pi\epsilon_0}\ln\left(\frac{r_2}{r_1}\right) = \frac{\rho_l}{2\pi\epsilon_0}\ln\left(\frac{\sqrt{x^2+(y+h)^2}}{\sqrt{x^2+(y-h)^2}}\right),\ \text{con } y\ge 0.`,
      },
      {
        t: "p",
        text: r`Si $y=0$, $V_P=0$ satisfaciéndose las condiciones de frontera del problema. Para encontrar la capacidad distribuida respecto de tierra es necesario calcular la diferencia de potencial del conductor respecto de tierra, la cual es:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned} V_A &= \frac{\rho_l}{2\pi\epsilon_0}\ln\left(\frac{2h-a}{a}\right) \approx \frac{\rho_l}{2\pi\epsilon_0}\ln\left(\frac{2h}{a}\right),\ \text{con } h\gg a \\ V_B &= 0,\ \text{pues es la condición física real,} \\ V_A - V_B &= \frac{\rho_l}{2\pi\epsilon_0}\ln\left(\frac{2h}{a}\right). \end{aligned}`,
      },
      { t: "p", text: r`La capacidad distribuida resulta:` },
      {
        t: "eq",
        tex: r`\boxed{C = \frac{\rho_l}{V_A - V_B} = \frac{2\pi\epsilon_0}{\ln\left(\frac{2h}{a}\right)}.}`,
      },
      { t: "h", id: "2.8.3", text: "El hilo de guardia" },
      {
        t: "p",
        text: r`Se intenta hallar el potencial en un punto cualquiera del plano transversal a la dirección de un hilo de carga, conectado a tierra, en presencia de un campo atmosférico uniforme. Este modelo constituye una buena aproximación al comportamiento del conductor de guardia como medio de protección de líneas frente a descargas atmosféricas.`,
      },
      {
        t: "fig",
        src: "/notes/fig/2-16.webp",
        num: "2.16",
        caption: "Hilo de guardia frente a plano de tierra y nube cargada.",
      },
      {
        t: "p",
        text: r`Se plantea el problema por el método de las imágenes tomando en consideración el modelo de la línea unifilar. Utilizando superposición de efectos, el potencial en $P$ es:`,
      },
      {
        t: "eq",
        tex: r`V(x;y) = E_0 y + \frac{\rho_l}{2\pi\epsilon_0}\ln\left(\frac{\sqrt{x^2+(y+h)^2}}{\sqrt{x^2+(y-h)^2}}\right),\ \text{con } y\ge 0.`,
      },
      {
        t: "p",
        text: r`El hilo está a potencial cero, pues está conectado a tierra, utilizando esta condición se puede calcular la densidad de carga inducida en él:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned} V(0;h-a) = 0 \Rightarrow 0 &= E_0(h-a) + \frac{\rho_l}{2\pi\epsilon_0}\ln\left(\frac{\sqrt{(h-a+h)^2}}{\sqrt{(h-a-h)^2}}\right), \\ 0 &= E_0(h-a) + \frac{\rho_l}{2\pi\epsilon_0}\ln\left(\frac{2h-a}{a}\right), \end{aligned}`,
      },
      {
        t: "eq",
        tex: r`\boxed{\rho_l = -\frac{E_0 h\,2\pi\epsilon_0}{\ln\left(\frac{2h}{a}\right)},\ \text{con } h\gg a.}`,
      },
      {
        t: "p",
        text: r`Introduciendo datos para obtener un valor de estimación: $h = 12$ m, $E_0 = 1$ V/m, $a = 4$ mm, $\epsilon_0 = 8{,}85\cdot 10^{-12}$ F/m se obtiene $\rho_l = -7{,}67\cdot 10^{-11}$ C/m. Nótese que el valor de la carga en el hilo de guardia es negativo para una nube cargada positivamente.`,
      },
      { t: "h", id: "2.8.4", text: "Pararrayos: un modelo aproximado" },
      {
        t: "p",
        text: r`Se estudia la distribución de potencial, en un plano transversal al plano de tierra, de una configuración que posee simetría esférica. En cualquier plano perpendicular al plano de tierra se verifica la misma distribución de potencial. Se trata de una pequeña esfera de radio $a$ conectada a tierra, en presencia de un campo atmosférico uniforme. Este modelo constituye una aproximación al funcionamiento de pararrayo como dispositivo de protección frente a descargas atmosféricas.`,
      },
      {
        t: "fig",
        src: "/notes/fig/2-17.webp",
        num: "2.17",
        caption: "Pararrayos frente a plano de tierra y nube cargada.",
      },
      {
        t: "p",
        text: r`El potencial debido a la esfera se obtiene por el método de las imágenes utilizando la solución del problema de la carga puntual sobre el plano de tierra:`,
      },
      {
        t: "eq",
        tex: r`V_{\text{esf}} = \frac{Q}{4\pi\epsilon_0}\left(\frac{1}{R_1} - \frac{1}{R_2}\right) = \frac{\rho_s 4\pi a^2}{4\pi\epsilon_0}\left(\frac{1}{R_1} - \frac{1}{R_2}\right) = \frac{\rho_s a^2}{\epsilon_0}\left(\frac{1}{R_1} - \frac{1}{R_2}\right).`,
      },
      {
        t: "p",
        text: r`Para encontrar el potencial total en el punto $P$, debido a la acción del campo atmosférico y a la carga $\rho_s$ de la esfera, se utiliza el principio de superposición de efectos:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned} V_P = V_{\text{atm}} + V_{\text{esf}} &= E_0 y + \frac{\rho_s a^2}{\epsilon_0}\left(\frac{1}{R_1} - \frac{1}{R_2}\right), \\ V_P(x;y) = E_0 y + \frac{\rho_s a^2}{\epsilon_0}&\left(\frac{1}{\sqrt{x^2+(y-h)^2}} - \frac{1}{\sqrt{x^2+(y+h)^2}}\right),\ \text{para } y\ge 0. \end{aligned}`,
      },
      {
        t: "p",
        text: r`Finalmente, para hallar la carga inducida sobre la esfera se sabe que $V(0;h-a)=0$, pues la esfera está conectada a tierra en ese punto:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned} V(0;h-a) &= E_0(h-a) + \frac{\rho_s a^2}{\epsilon_0}\left(\frac{1}{\sqrt{(h-a-h)^2}} - \frac{1}{\sqrt{(h-a+h)^2}}\right), \\ 0 &= E_0(h-a) + \frac{\rho_s a^2}{\epsilon_0}\left(\frac{1}{a} - \frac{1}{2h-a}\right) \\ 0 &= E_0 h + \frac{\rho_s a^2}{\epsilon_0}\left(\frac{1}{a}\right),\ \text{con } h\gg a, \end{aligned}`,
      },
      { t: "eq", tex: r`\boxed{\rho_s = -\frac{E_0 h\epsilon_0}{a}.}` },
    ],
  },
  {
    id: "2.9",
    chapter: "2",
    title: "Solución numérica de la ecuación de Laplace",
    blocks: [
      {
        t: "p",
        text: r`Se investigará la solución numérica de la ecuación $\nabla^2 V = 0$ por el método de las diferencias finitas, en particular el Método de Relajación (Relax). Este método permite resolver la ecuación de Laplace en forma numérica, se explicará su uso para el caso bidimensional. Si el problema es bidimensional puede escribirse la fórmula de Taylor para un campo escalar $V$ de dos variables:`,
      },
      {
        t: "eq",
        tex: r`V(x+h;y+k) = V(x;y) + \frac{\partial V}{\partial x}h + \frac{\partial V}{\partial y}k + \frac{1}{2}\frac{\partial^2 V}{\partial x^2}h^2 + \frac{1}{2}\frac{\partial^2 V}{\partial y^2}k^2 + \frac{\partial^2 V}{\partial x\partial y}hk + O\left(h^3;k^3\right)`,
        num: "2.3",
      },
      {
        t: "p",
        text: r`Si se trunca la expresión 2.3 y retiene los términos hasta el segundo orden se obtiene una buena aproximación cuando $h\to 0$. Evaluando el polinomio resultante en puntos incrementados y decrementados se tiene:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned} V(x+h;y) &\approx V(x;y) + \frac{\partial V}{\partial x}h + \frac{1}{2}\frac{\partial^2 V}{\partial x^2}h^2, \\ V(x-h;y) &\approx V(x;y) - \frac{\partial V}{\partial x}h + \frac{1}{2}\frac{\partial^2 V}{\partial x^2}h^2, \\ V(x;y-h) &\approx V(x;y) - \frac{\partial V}{\partial y}h + \frac{1}{2}\frac{\partial^2 V}{\partial y^2}h^2, \\ V(x;y+h) &\approx V(x;y) + \frac{\partial V}{\partial y}h + \frac{1}{2}\frac{\partial^2 V}{\partial y^2}h^2. \end{aligned}`,
      },
      { t: "p", text: r`Sumando se concluye:` },
      {
        t: "eq",
        tex: r`V(x+h;y) + V(x-h;y) + V(x;y-h) + V(x;y+h) \approx 4V(x;y) + h^2\left(\frac{\partial^2 V}{\partial x^2} + \frac{\partial^2 V}{\partial y^2}\right).`,
        num: "2.4",
      },
      {
        t: "p",
        text: r`De acuerdo a la ecuación de Laplace en dos dimensiones para coordenadas cartesianas:`,
      },
      {
        t: "eq",
        tex: r`\nabla^2 V = 0 \Rightarrow \frac{\partial^2 V}{\partial x^2} + \frac{\partial^2 V}{\partial y^2} = 0.`,
        num: "2.5",
      },
      { t: "p", text: r`Reemplazando 2.5 en 2.4 queda:` },
      {
        t: "eq",
        tex: r`\boxed{V(x;y) \approx \frac{V(x+h;y) + V(x-h;y) + V(x;y-h) + V(x;y+h)}{4}.}`,
      },
      {
        t: "p",
        text: r`Si se discretiza el plano $xy$ de modo de formar una malla bidimensional como se ilustra, las coordenadas $(x;y)$ se reemplazan por los índices $(i;j)$.`,
      },
      {
        t: "fig",
        src: "/notes/fig/2-18.webp",
        num: "2.18",
        caption: "Grilla formada para cálculo mediante el método de Relax.",
      },
      {
        t: "p",
        text: r`Esto significa que si la función $V(x;y)$ satisface la ecuación de Laplace en dos dimensiones, el valor del potencial $V(i;j)$ en un punto de la grilla $(i;j)$ es igual al promedio del valor del potencial en los cuatro puntos vecinos. En el método de relajación se hace uso de esta propiedad de la solución numérica de la ecuación de Laplace. Existen dos tipos básicos de condiciones de borde en el caso de un diseño experimental; por un lado están los valores de potencial determinados por los electrodos metálicos, cuyos valores son constantes, aquí se aplica la condición de borde que se conoce como condición de Dirichlet. Por otro lado están las condiciones de borde en los límites de la región (sus paredes), que no son conductores, por lo tanto la corriente eléctrica sobre dicho límite solo puede tener componente paralela al mismo. Es decir que, sobre este borde, la componente perpendicular del campo eléctrico es nula:`,
      },
      {
        t: "eq",
        tex: r`E_\perp = 0 \Rightarrow \frac{\partial V}{\partial n} = 0.`,
      },
      {
        t: "p",
        text: r`Esta condición de contorno se denomina de Neumann. Operacionalmente esto se logra haciendo que los valores de las celdas que definen los bordes de la región sean iguales a los valores de las celdas contiguas interiores. Resulta muy útil al efecto de aplicar el método de relajación utilizar una planilla de cálculo que permite iteraciones sucesivas, hasta que los valores de las celdas no varíen según un valor prefijado (por ejemplo del 0,1 %).`,
      },
    ],
  },
  {
    id: "2.10",
    chapter: "2",
    title: "El campo electrostático en medios dieléctricos",
    blocks: [
      { t: "h", id: "2.10.1", text: "Efecto del medio material" },
      {
        t: "p",
        text: r`Cuando tratamos con materiales en electroestática, su efecto es el de reducir el campo eléctrico $\mathbf{E}$ en su interior. Estos efectos son causados por la “polarización” del material, y se manifestará de acuerdo a la estructura atómica y molecular del mismo.`,
      },
      { t: "h", id: "2.10.2", text: "Polarización" },
      {
        t: "p",
        text: r`A diferencia de los materiales conductores, en los cuales las cargas eléctricas son libres de circular dentro de su volumen, los materiales aislantes o dieléctricos se encuentran formados por moléculas y átomos ligados entre sí con cierta fuerza. Estas moléculas y átomos, a su vez, se encuentran formados por cargas eléctricas positivas y negativas vinculadas por medio de fuerzas electromagnéticas. La aplicación de un campo eléctrico externo $\mathbf{E_0}$ producirá la atracción / repulsión de estas cargas constitutivas dentro del material dieléctrico, tendiendo a alinearlas en forma de dipolo.`,
      },
      {
        t: "p",
        text: r`Un dipolo eléctrico se caracteriza por su momento dipolar eléctrico $\mathbf{p}$, el cual representa la facilidad del mismo para alinearse con un campo externo. El momento dipolar puede obtenerse a partir del par de fuerzas producido por una configuración de dos cargas de signo opuesto en presencia de un campo eléctrico externo, de acuerdo a la figura 2.20:`,
      },
      { t: "eq", tex: r`\tau = 2aF\operatorname{sin}(\theta).`, num: "2.6" },
      {
        t: "p",
        text: r`Ya que la fuerza sobre cada carga es $\mathbf{F} = q\mathbf{E}$, la expresión 2.6 puede reescribirse como:`,
      },
      { t: "eq", tex: r`\tau = 2aqE\operatorname{sin}(\theta).`, num: "2.7" },
      {
        t: "fig",
        src: "/notes/fig/2-19.webp",
        num: "2.19",
        caption:
          "Material dieléctrico: a) sin polarización. b) dipolos alineados.",
      },
      {
        t: "fig",
        src: "/notes/fig/2-20.webp",
        num: "2.20",
        caption: "Dipolo eléctrico en el seno de un campo eléctrico externo.",
      },
      {
        t: "p",
        text: r`Resulta útil expresar 2.6 en forma vectorial, lo cual puede lograrse mediante una operación de rotor y definiendo el momento dipolar como $\mathbf{p} = 2q\ \mathbf{a}$:`,
      },
      {
        t: "eq",
        tex: r`\boldsymbol{\tau} = \mathbf{p}\times\mathbf{E}.`,
        num: "2.8",
      },
      {
        t: "p",
        text: r`El valor promedio por unidad de volumen de los $N$ momentos dipolares que forman un cierto material se denomina densidad de polarización y se simboliza $\mathbf{P}$:`,
      },
      {
        t: "eq",
        tex: r`\mathbf{P} = \frac{1}{V}\sum_{i=1}^{N}\mathbf{p}_i.`,
        num: "2.9",
      },
      {
        t: "p",
        text: r`Es posible demostrar que la polarización puede ser considerada como si el material dieléctrico se encontrara cargado con una densidad de carga volumétrica de polarización equivalente, $\rho_{vp}$, la cual origina al vector polarización:`,
      },
      {
        t: "eq",
        tex: r`\rho_{vp} = -\nabla\cdot\mathbf{P}.`,
        num: "2.10",
      },
      { t: "h", id: "2.10.3", text: "Desplazamiento eléctrico" },
      {
        t: "p",
        text: r`Debido a que el dieléctrico polarizado da lugar a una densidad de carga volumétrica equivalente $\rho_{vp}$, el campo eléctrico dentro del mismo dependerá ahora de la carga neta:`,
      },
      {
        t: "eq",
        tex: r`\nabla\cdot\mathbf{E} = \frac{\rho_v + \rho_{vp}}{\epsilon_0}.`,
        num: "2.11",
      },
      { t: "p", text: r`Reemplazando 2.10 en 2.11 se obtiene:` },
      {
        t: "eq",
        tex: r`\begin{aligned} \nabla\cdot\epsilon_0\mathbf{E} &= \rho_v + \rho_{vp} = \rho_v - \nabla\cdot\mathbf{P} \\ \nabla\cdot\left(\epsilon_0\mathbf{E} + \mathbf{P}\right) &= \rho_v. \end{aligned}`,
      },
      {
        t: "p",
        text: r`Definiendo la cantidad vectorial $\mathbf{D} = \epsilon_0\mathbf{E} + \mathbf{P}$, denominada densidad de flujo eléctrico o desplazamiento eléctrico, es posible reescribir el postulado de las fuentes escalares de campo eléctrico en función de las cargas libres únicamente, evitándose de esta manera tratar directamente con el vector polarización o la densidad de carga de polarización:`,
      },
      {
        t: "eq",
        tex: r`\nabla\cdot\mathbf{D} = \rho_v.`,
        num: "2.12",
      },
      {
        t: "fig",
        src: "/notes/fig/2-21.webp",
        num: "2.21",
        caption:
          "a) Polarización de un material dieléctrico. b) Vector desplazamiento.",
      },
      {
        t: "p",
        text: r`Si las propiedades dieléctricas del medio son lineales y las mismas en todas direcciones (isotropía), la polarización $\mathbf{P}$ resulta proporcional al campo eléctrico externo, $\mathbf{P} = \epsilon_0\chi_e\mathbf{E}$, en donde la constante de proporcionalidad $\chi_e$ se denomina susceptibilidad eléctrica. Teniendo en cuenta esto, el vector desplazamiento puede reescribirse como:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned} \mathbf{D} &= \epsilon_0\left(\mathbf{E} + \chi_e\mathbf{E}\right) = \epsilon_0\left(1+\chi_e\right)\mathbf{E} \\ \mathbf{D} &= \epsilon_0\epsilon_r\mathbf{E} = \epsilon\mathbf{E}. \end{aligned}`,
        num: "2.13",
      },
      {
        t: "p",
        text: r`Se define $\epsilon_r = 1+\chi_e$ como la permitividad relativa del material y es una cantidad adimensional. Debido a que el desplazamiento eléctrico sólo depende de las cargas libres, cuanto mayor es la polarización en el material dieléctrico, menor será el campo eléctrico en el mismo. La densidad de carga de polarización en el dieléctrico dependerá de la densidad de carga libre y las características del medio; de las expresiones 2.11, 2.12 y 2.13 se concluye que:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned} \nabla\cdot\mathbf{E} = \frac{\rho_v + \rho_{vp}}{\epsilon_0},\quad \nabla\cdot\mathbf{D} = \rho_v,\quad \mathbf{D} = \epsilon_0\epsilon_r\mathbf{E}, \\ \nabla\cdot\mathbf{D} = \rho_v = \epsilon_0\epsilon_r\nabla\cdot\mathbf{E} \end{aligned}`,
      },
      {
        t: "eq",
        tex: r`\frac{\rho_v}{\epsilon_0\epsilon_r} = \frac{\rho_v + \rho_{vp}}{\epsilon_0}`,
      },
      {
        t: "eq",
        tex: r`\boxed{\rho_{vp} = \rho_v\left(\frac{1-\epsilon_r}{\epsilon_r}\right).}`,
      },
      {
        t: "h",
        id: "2.10.4",
        text: "Condiciones de frontera para campos electrostáticos",
      },
      {
        t: "p",
        text: r`Para resolver problemas relacionados con campos eléctricos en medios que tienen propiedades físicas diferentes, es necesario estudiar las condiciones que deben satisfacer los vectores $\mathbf{E}$ y $\mathbf{D}$ en las superficies de separación de los distintos medios.`,
      },
      {
        t: "fig",
        src: "/notes/fig/2-22.webp",
        num: "2.22",
        caption: "a) Volumen y superficie de cálculo, b) Camino de cálculo.",
      },
      {
        t: "p",
        text: r`A partir de $\nabla\cdot\mathbf{D} = \rho_v$ se llega a la conclusión que la componente normal de $\mathbf{D}$ no es, en general, continua a través de una superficie de separación entre los medios 1 y 2. En efecto, considerando la superficie $S$ que es frontera del cilindro de la figura 2.22, el flujo eléctrico resulta:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned} \oint_{S=\partial V}\mathbf{D}\cdot d\mathbf{s} &= \int_{V}\rho_v\;dV = Q \\ \int_{\Delta S_1}\mathbf{D}_1\cdot d\mathbf{s}_1 + \int_{\Delta S_2}\mathbf{D}_2\cdot d\mathbf{s}_2 + \int_{\Delta S_l}\mathbf{D}\cdot d\mathbf{s}_l &= Q. \end{aligned}`,
      },
      {
        t: "p",
        text: r`Tomando $h\to 0$ el flujo por la superficie lateral $\Delta S_l$ se anula resultando:`,
      },
      {
        t: "eq",
        tex: r`\begin{aligned} \int_{\Delta S_1}\mathbf{D}_1\cdot d\mathbf{s}_1 + \int_{\Delta S_2}\mathbf{D}_2\cdot d\mathbf{s}_2 &= \mathbf{n}\cdot\left(\mathbf{D}_1\,\Delta S - \mathbf{D}_2\,\Delta S\right) = Q \\ \mathbf{n}\cdot\left(\mathbf{D}_1 - \mathbf{D}_2\right) &= \frac{Q}{\Delta S} \end{aligned}`,
      },
      { t: "eq", tex: r`\boxed{D_{1n} - D_{2n} = \rho_s.}` },
      {
        t: "p",
        text: r`Se obtiene como conclusión que la componente del campo desplazamiento eléctrico normal a la superficie varia de un medio a otro dependiendo de la densidad superficial de carga libre. De no existir densidad de carga superficial, la componente normal resulta continua.`,
      },
      {
        t: "p",
        text: r`Por otro lado, partiendo de uno de los postulados de la electrostática, $\oint_{l=\partial S}\mathbf{E}\cdot d\mathbf{l} = 0$, se tiene:`,
      },
      {
        t: "eq",
        tex: r`\oint_{l}\mathbf{E}\cdot d\mathbf{l} = \int_{\Gamma_1}\mathbf{E}_1\cdot d\mathbf{l}_1 + \int_{\Gamma_2}\mathbf{E}\cdot d\mathbf{l}_2 + \int_{\Gamma_3}\mathbf{E}\cdot d\mathbf{l}_3 + \int_{\Gamma_4}\mathbf{E}_2\cdot d\mathbf{l}_4 = 0.`,
      },
      {
        t: "p",
        text: r`Tomando $h\to 0$ la circulación por los lados verticales $\Gamma_2$ y $\Gamma_3$ se anulan resultando:`,
      },
      {
        t: "eq",
        tex: r`\oint_{l}\mathbf{E}\cdot d\mathbf{l} = \int_{\Gamma_1}\mathbf{E}_1\cdot d\mathbf{l}_1 + \int_{\Gamma_4}\mathbf{E}_2\cdot d\mathbf{l}_4 = \int_{\Gamma}\left(\mathbf{E}_1 - \mathbf{E}_2\right)\cdot\mathbf{t}\times\mathbf{n}\;dl = 0.`,
      },
      { t: "p", text: r`Finalmente se obtiene:` },
      {
        t: "eq",
        tex: r`\left(\mathbf{E}_1 - \mathbf{E}_2\right)\cdot\mathbf{t}\times\mathbf{n} = 0`,
      },
      { t: "eq", tex: r`\boxed{E_{1\tau} = E_{2\tau}.}` },
      {
        t: "p",
        text: r`Con lo cual, la componente del campo desplazamiento eléctrico tangencial a la superficie resulta continua.`,
      },
    ],
  },
];
