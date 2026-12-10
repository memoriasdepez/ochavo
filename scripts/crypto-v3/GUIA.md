# Guía para escribir el curso de Cripto (diciembre de 2026)

Vas a escribir **un mundo completo**: 10 lecciones + un examen de 10 preguntas, en un archivo `scripts/crypto-v3/world-NN.mjs`. El modelo de calidad es **`world-01.mjs`**: léelo entero antes de empezar e imita su estructura, su tono y su variedad.

## Por qué se rehace

El curso anterior tenía textos abstractos e inconexos, pistas genéricas («Busca qué dato justifica tu respuesta») y casi solo preguntas de opción múltiple. Cuesta aprender así. El nuevo curso tiene que ser **fácil de entender, visual, variado y práctico**.

## Público y tono

- Adultos en España que **no saben nada** de cripto ni de finanzas. Español de España, tuteo.
- Frases cortas. Una idea por pantalla. Palabras de uso diario. Si usas un término técnico, explícalo en la misma pantalla y añádelo a `terms`.
- Ejemplos concretos con personas y cantidades. Personajes recurrentes de todo el curso: **Lucía** (aprende cripto desde cero) y **Marcos** (su amigo, escéptico y a veces se equivoca). Puedes añadir personajes secundarios.
- Cada lección cuenta una mini historia: el `hook` plantea una situación de Lucía y las pantallas la resuelven.
- Neutral: **nunca** recomiendes comprar o vender nada concreto, ni prometas ganancias. Explica riesgos con naturalidad, sin sermones repetitivos.
- Prohibido: emojis, relleno, frases vacías, repetir la misma idea con otras palabras, pistas genéricas, «Situación inventada para aprender».

## Datos y veracidad

- **Datos reales** (reglas de protocolo, historia, cómo funciona una red): solo si son correctos y verificables. En los mundos de monedas concretas (19–30) **verifica con búsqueda web** en fuentes oficiales (documentación del proyecto, Banco de España, CNMV, ESMA) y añade esas URLs en `sources`.
- **Datos que cambian** (precios, capitalización, número de validadores, cuotas de mercado, rentabilidades de staking): **no los presentes como actuales**. Usa ejemplos inventados y dilo en el `caption` («ejemplo inventado») o redondea como orden de magnitud orientativo indicándolo.
- Las cifras de los ejercicios tienen que cuadrar. Comprueba cada cálculo.

## Estructura obligatoria (la comprueba `check.mjs`)

```js
export default {
  world:{title:'…', short:'…', sub:'…'},            // usa el título del mundo del temario
  lessons:[ /* exactamente 10 */ {
    title:'…', summary:'2–3 frases: qué aprende la persona', takeaway:'Una frase-resumen',
    hook:'Situación de Lucía que abre la lección',
    steps:[ /* exactamente 8, alternando */
      {type:'learn', …}, {ejercicio}, {type:'learn', …}, {ejercicio},
      {type:'learn', …}, {ejercicio}, {type:'learn', …}, {ejercicio}
    ]
  } ],
  exam:[ /* exactamente 10 preguntas, una por lección (review: 0…9) */ ],
  sources:[ {title:'…', url:'https://…'} ]
};
```

Reglas por lección:
- Pantallas `learn`: `title`, `body` (**25–120 palabras**; usa `\n\n` para párrafos y `**negrita**` para la idea clave), `takeaway` (una frase). Opcional: `terms`, `figure`, `explore`.
- Al menos **2 elementos visuales** por lección (`figure` en pantallas o ejercicios). Usa sobre todo los visuales nuevos de abajo.
- Los 4 ejercicios: al menos **3 tipos distintos**, al menos **2 interactivos** (actividades, `match`, `order`, `numeric`) y como mucho **1 opción múltiple simple** (`choice` sin actividad).
- En el mundo entero, al menos **10 tipos de ejercicio distintos**.
- Cada ejercicio: `hint` específica (≥20 caracteres, nunca repetida en el mundo) y `explanation` que diga **por qué** (≥40 caracteres).
- No pongas la respuesta correcta siempre en la misma posición.
- La lección 10 de cada mundo es un **caso práctico** que aplica todo lo del mundo; la última pantalla `learn` resume y enlaza con el mundo siguiente.

## Ejercicios disponibles

Ejercicios simples (`type`):
- `choice`: `options:['…','…'], answer:1` (2–4 opciones).
- `multi`: `options:[…], answers:[0,2]`.
- `match`: `pairs:[{left:'…',right:'…'}]` (2–4 parejas).
- `order`: `items:[…], answer:[2,0,1]` (2–4 elementos).
- `numeric`: `answer:170, unit:'€', tolerance:0.5, calculator:true`.

Actividades interactivas: pon `type:'choice'` y un objeto `activity` con `kind` e `instruction`. El título y el enunciado se toman del paso (`title`, `body`).
- `intruder` (encuentra el intruso): `options:[…], answer:2`.
- `truth` (verdadero/falso por filas): `rows:[{label:'…', options:['Verdadero','Falso'], answer:0}]` (1–4 filas; las opciones pueden ser otras, como «Sube/Baja»).
- `classify` (clasifica en grupos): `rows:[{label, options:[grupoA, grupoB], answer}]`; **todas las filas con las mismas opciones**.
- `table` (completa una tabla): `columnLabels:['…','…'], rows:[{label, options:[…], answer}]`.
- `diagram` (mapa de conceptos): `rows:[{label, options, answer}]`.
- `repair` (corrige la frase): `rows:[{label:'frase con error', wrongWord:'palabra', options:[…], answer}]`.
- `sort` (ordena): `items:[…], answer:[permutación]`. `build` (construye una frase con bloques): igual. **Ojo**: `answer[i]` es el índice del elemento que va en la posición `i`.
- `all` / `grid` (selecciona todas las correctas): `options:[…], answers:[…]`.
- `differences`: `versionLabels:['A','B'], options:[nombres de fila], before:[…], after:[…], answers:[filas que cambian]`.
- `sequence`: `sequence:['paso','paso','?'], options:[…], answer` (3–6 pasos, un único `'?'`).
- `reverse` (elige la pregunta): `response:'«respuesta»', options:[preguntas], answer`.
- `clues` (pistas progresivas): `clues:['…','…'], options:[…], answer`.
- `hotspot` (señala en un gráfico de barras): `options:[etiquetas], values:[números], axis:'…', unit:'%', answer`.
- `slider`: `min, max, step, initial, answer, unit` (y `tolerance` opcional).
- `interval` (marca un tramo en una escala ordenada): `options:[2–4 puntos], answer:[inicio, fin]`.
- `allocate` (reparte fichas): `labels:[…], budget:≤20, tokenUnit:'100 €', answer:[…]` (suma = budget).
- `short` numérico: `answer:numero, unit:'…'`.
Todas las listas de opciones tienen **entre 2 y 4** elementos.

## Visuales (`figure`)

Clásicos: `table` (`headers`, `rows`), `flow` (`items`), barras (`labels`, `values`, `unit`).

Nuevos, pensados para cripto:
- `chain`: `blocks:[{label:'Bloque 1', lines:['Ana → Luis: 2'], hash:'a1f3', prev:'—'}…]` (2–5), `broken:índice` opcional para mostrar un bloque alterado.
- `keys`: `steps:[{label:'Frase de recuperación', value:'…', note:'…', share:'secret'|'public'}…]` (2–5).
- `transfer`: `from, to, amount, unit, fee?, feeUnit?, decimals?, feeDecimals?, network?, confirmations? (0–6), required?`.
- `donut`: `labels:[…], values:[…], unit?, center?` (2–6 partes).
- `line`: `values:[3–40 números], labels?:[mismo largo], unit?, decimals?, min?, max?, marks?:[{at:índice,label}]`.
- `compare`: `columns:[{title, tone:'good'|'bad'|'neutral', items:[1–5]}]` (2–3 columnas).
- `meter`: `label, min, max, value, unit?, zones?:[{from,to,label,tone:'good'|'warn'|'bad'}]`.
- `timeline`: `events:[{when, label, highlight?}]` (2–7).
- `orderbook`: `unit, asks:[[precio,cantidad]…], bids:[[precio,cantidad]…]` (la venta más barata > la compra más cara).
Todos aceptan `caption` y `note`. Varía los visuales: no uses el mismo tipo en todas las pantallas.

## Explorar (opcional, muy recomendable)

En una pantalla `learn` puedes añadir pestañas: `explore:{prompt:'…', options:[{label:'…', title:'…', body:'…', figure?}]}` (2–3 opciones). Útil para comparar escenarios.

## Examen

10 preguntas nuevas (no copies los ejercicios de las lecciones), una por lección con `review:0…9`. Solo `choice`, `multi`, `match`, `order` o `numeric`, sin `activity` ni `hint`. Cada una con `explanation`.

## Cómo comprobar tu trabajo

```
node scripts/crypto-v3/check.mjs NN
```
Repite hasta que diga `✓`. Después relee el archivo entero como si fueras alguien que no sabe nada: ¿se entiende cada pantalla sin la anterior? ¿Hay una historia? ¿Los ejercicios practican lo explicado justo antes? Corrige lo que no.

No modifiques ningún otro archivo del proyecto.
