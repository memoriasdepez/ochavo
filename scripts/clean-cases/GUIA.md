# Formato limpio de los casos prácticos (diciembre de 2026)

La persona responsable de Ochavo pidió para las lecciones: «hay demasiado texto, todo es muy pequeño, títulos y subtítulos redundantes; no se lee ni se hacen bien los ejercicios. La pantalla tiene que estar mucho más limpia, el texto más grande, simplifica todo lo que puedas, incluso si eso significa modificar preguntas, respuestas y ejercicios». Las lecciones de los cuatro cursos ya se rehicieron así y le gustó. Ahora pide **el mismo ejercicio con los casos prácticos**.

La app ya muestra los casos limpios con letra grande y sin rótulos: sin «Caso de estudio · empresa», sin etiqueta del tipo de ejercicio, sin «La idea clave» (`takeaway` no se ve) y sin pestañas. El periodo del caso solo sale en la primera pantalla. En pantalla quedan **título, cuerpo, gráfico y opciones**.

## Archivos

Cada caso está en `scripts/clean-cases/<curso>/case-<mundo>.mjs`: 6 pasos, uno por línea (JSON). Al construir, `apply.mjs` sustituye los pasos del caso por estos. **Modifica solo los archivos que te hayan asignado.** No toques `src/content/*.json`, los scripts de autoría ni el código.

Modelo obligatorio: `scripts/clean-cases/stocks/case-45.mjs` (Inditex), ya en formato limpio. Compáralo con el original (`git show origin/main:src/content/cases-stocks-v2.json`, caso `stocks-v2-1`) para ver el grado de simplificación esperado.

## Estructura que no cambia

- 6 pasos: `learn`, ejercicio, `learn`, ejercicio, `learn`, ejercicio, **con el mismo `type` en cada posición** que ahora (lo comprueba el comprobador). No uses `activity`: solo `choice`, `multi`, `match`, `order` y `numeric` con sus campos de siempre (`options`/`answer`/`answers`, `pairs`, `items`/`answer`, `answer`/`unit`/`tolerance`).
- Al menos 2 tipos de ejercicio distintos y **al menos un gráfico (`figure`)** en el caso. Sin `explore`. Quita `visual:"none"`.
- Si un `learn` declara `terms`, ese término debe estar explicado (en un `learn` anterior o en las lecciones) antes de que un ejercicio lo use. Si no hace falta, quita `terms`.
- Cada `learn` necesita `title`, `body` y `takeaway` corto.

## Contenido

- **El caso trata de una empresa, fondo, cripto o mercado real.** Conserva los datos reales que ya tiene (cifras, fechas, hechos de sus fuentes) y que sean exactos; no inventes datos reales nuevos ni cifras de actualidad. Si una cifra es inventada para practicar, el gráfico lo dice con `caption: "Ejemplo inventado"`.
- **Segunda persona** («si compras…», «tienes…»), dirigida a la persona que aprende. **Sin personajes con nombre** (Lucía, Marcos…; el comprobador los busca).
- Mantén lo que aprende la persona (los `learningGoals` del caso) y el orden de las ideas.

**Pantallas `learn`:**
- Título corto (≤40 caracteres) que diga la idea.
- Cuerpo de **25–75 palabras**, 1 o 2 párrafos cortos, frases simples, como mucho **una** `**negrita**`. Una idea por pantalla.
- Fuera frases de procedimiento y relleno: «Usaremos una empresa simplificada…», «Para esta práctica…», «En el siguiente reto…», «Esta documentación se consultó…».
- Cada cuerpo debe ser distinto de los de otros casos.

**Ejercicios:**
- **El título es la pregunta**, completa por sí sola: «¿Qué parte tienes?», «¿Puedes sacar tu 4 % de la caja?», «Ordena los pasos».
- Cuerpo: **una línea** de contexto (≤20 palabras; en `numeric` hasta 35, con todos los datos del cálculo). No repitas el título.
- **Pocas piezas:** máx. 3 opciones, 3 parejas y 4 elementos para ordenar. Textos de opción cortos (≤60 caracteres, mejor ≤35). Las incorrectas, claramente incorrectas para quien entendió la pantalla anterior.
- `hint`: una frase concreta (20–90 caracteres). `explanation`: 1–2 frases (40–170 caracteres) que digan por qué.
- Si cambias un ejercicio, recalcula y comprueba la respuesta. Reparte la respuesta correcta en posiciones distintas.
- `numeric`: si tiene `calculation` (Análisis técnico), la operación y los números deben seguir dando exactamente `answer` (redondeado a 2 decimales) y coincidir con los del enunciado. Lo más seguro: no cambies los números.

**Gráficos (`figure`):** solo `table`, `bars`, `flow` o `candles`. `caption` obligatorio y ≤32 caracteres. `table` máx. 4 filas y 3 columnas; `flow` máx. 4 pasos de ≤40 caracteres. Sin `note`.
- **Análisis técnico:** el gráfico de velas del paso 1 (`candles`, `labels`, `provenance`, `lineMode`, indicadores) es histórico y lo comprueba una prueba: **no lo cambies**, salvo acortar `caption`. Tampoco cambies los datos de otros gráficos de velas de los que dependa una respuesta.

## Cómo comprobar

```
node scripts/clean-cases/check.mjs 46 47
```
Repite hasta que cada caso salga con `✓`. Después relee cada pantalla como alguien que no sabe nada y lee en el móvil: si sobra una frase, quítala.

Escribe en español de España, claro y correcto (tildes, ¿¡, comillas «»).

## Registro

Al terminar, deja en `/tmp/claude-0/s/141828407714/scratchpad/casos/<tu-ámbito>.md` una línea por caso con lo más relevante que cambiaste y cualquier dato que te haya parecido dudoso.
