# Formato limpio de Acciones, ETFs y Análisis técnico (diciembre de 2026)

## Navegación dentro de Ochavo

Las lecciones, los ejercicios, los exámenes, los casos y las copias de lectura deben poder recorrerse sin salir de Ochavo. No añadas enlaces externos ni botones que abran el navegador. Conserva las referencias y sus direcciones como metadatos de verificación editorial. No muestres enlaces, citas ni desplegables de fuentes al final de las explicaciones. El alumno debe tener en la propia pantalla toda la información necesaria para resolver cada reto.

## Acciones, mundos 1–5 · Revisión 0.36.9

Para los puntos 450–499 prevalece esta revisión sobre las notas históricas que siguen. Los archivos `stocks/world-45.mjs` a `stocks/world-49.mjs` son la fuente de títulos, resúmenes, explicaciones, retos, casos finales y exámenes. Se conservan las diez posiciones por mundo, incluidos el caso práctico en la décima, y las claves de recompensa. El orden de desbloqueo empieza por 47, 45, 46, 48 y 49. Al publicar, actualizar juntos el catálogo de saltos y las reglas de Firestore. Los estudios de empresa de la pestaña Casos son independientes.

| Mundo | Qué aprende a hacer | Caso del punto 10 | Qué se reserva para más adelante |
|---|---|---|---|
| 1 | Entender cómo abre el mercado, qué separa la compra de la venta, cuándo cuesta vender y cómo interpretar una noticia | ¿Qué ha pasado en Lumbre? | Priorizar el razonamiento en 1.4–1.6. Evitar desempates de subasta, cálculos relativos de horquillas y tablas de profundidad. Las instrucciones al intermediario y sus tarifas corresponden al 6. |
| 2 | Identificar la sociedad, separar funciones y obligaciones, reconstruir participaciones y decidir según un acuerdo | El cine de la plaza | La lección 3.8 solo menciona los dividendos. Gobierno corporativo y clases de voto se estudian en el 33. |
| 3 | Conectar la marcha del negocio con el precio de la acción y el resultado del accionista | El imperio del café | La 3.8 introduce la asignación de capital. Reservar el análisis de cada alternativa para un mundo propio. |
| 4 | Entender el horizonte, el interés compuesto, la inflación y la recuperación porcentual | El piano de tu escuela | El punto 4.9 explica la base de cálculo. La duración de las caídas se trabaja en el mundo 5. |
| 5 | Distinguir déficit, volatilidad y caída máxima y comprobar si un pago sigue siendo viable bajo tensión | La gira de Orilla | La diversificación de la cartera se desarrolla en el 7. |

Al recuperar una noción, cambia la decisión que debe tomar el alumno. Por ejemplo, el mundo 4 demuestra cuándo el orden de las tasas deja invariante el resultado y el 5 estudia cómo rompe esa propiedad una retirada obligatoria. Cada examen plantea diez situaciones nuevas, una por punto, y enlaza cada error con el punto correspondiente mediante `reviewLesson`.

Ejecuta `node scripts/clean-courses/check.mjs 45 46 47 48 49` y reconstruye con `pnpm run prebuild`. Las pruebas de `tests/stocks-foundations.test.js` comparan con la edición 0.36.8, comprueban las claves y simulan el cambio de dispositivo. Si cambian las respuestas o se reordenan los pasos, actualiza la revisión de los borradores afectados en `apply.mjs`. Las reediciones de estilo mantienen su revisión. La copia de lectura se genera con `node scripts/clean-courses/review-foundations.mjs ruta-de-salida.html` fuera de la carpeta de publicación.

## Notas de la edición anterior

La persona responsable de Ochavo se quejó: «hay demasiado texto, todo es muy pequeño, títulos y subtítulos redundantes; no se lee ni se hacen bien los ejercicios». El curso de Cripto ya se rehízo así y le gustó. Ahora toca Acciones (mundos 45–94), ETFs (95–114) y Análisis técnico (145, 146, 148–174).

La app ya muestra estas lecciones en el **formato limpio**: letra grande, sin ruta, sin etiqueta del tipo de ejercicio, sin «La idea clave» (`takeaway` no se ve en la lección), sin la frase de la historia, sin «Volver a la explicación» y **sin la instrucción de la actividad** (`activity.instruction` no se ve). En pantalla solo quedan **título**, **cuerpo**, gráfico y opciones/actividad.

## Archivos

Cada mundo está en `scripts/clean-courses/<curso>/world-<id>.mjs`: una lección por bloque, un paso por línea (JSON). Al construir el curso, `apply.mjs` sustituye los pasos de cada lección por los de este archivo. **Modifica solo los archivos de los mundos que te hayan asignado.** No toques `src/content/*.json`, los exámenes ni el código.

Modelos que debes leer antes de empezar:
- `scripts/clean-courses/stocks/world-45.mjs`, **lección 450** (ya en formato limpio; las demás de ese archivo aún no).
- `scripts/crypto-v3/world-01.mjs`, lecciones 1 y 2 (formato del curso de Cripto, aprobado por la persona responsable; allí los campos tienen otra forma, fíjate solo en el estilo).

## Regla especial: Acciones, lecciones 450–509 (mundos 45–50)

La persona responsable revisó a mano el contenido de estas 60 lecciones. Ahora pide (diciembre de 2026) que sus explicaciones (`body` de los `learn`) sean **más digestivas y comprensibles**, que se **resuman donde quede mejor, sin perder ningún concepto**, y que el estilo se unifique con el resto del curso:
- **Ningún concepto se pierde.** Antes de reescribir, lista los conceptos, definiciones, matices, advertencias y cifras del texto original; todos deben seguir en el nuevo (pueden ir en menos palabras o en otra pantalla `learn` de la misma lección, nunca desaparecer). Los términos definidos se siguen definiendo.
- Frases cortas, una idea por frase, palabras corrientes, sin subordinadas encadenadas ni rodeos («Por eso, es importante…», «Sin embargo, …» de relleno). Si un párrafo es lioso, reescríbelo desde cero.
- Máximo **70 palabras** y 2 párrafos por pantalla (lo exige `check.mjs`); más corto si se puede sin perder nada. Los ejemplos con cifras se conservan si los usa algún ejercicio o explican un concepto.
- **Como mucho una negrita** por pantalla, solo para la idea clave (como el resto del curso). Quita las demás.
- Revisa después los ejercicios de la lección: deben seguir correspondiendo a lo que dicen las explicaciones (cifras, términos).

## Qué hay que hacer en el resto

Reescribir cada lección para que se lea de un vistazo en el móvil. Se puede (y se debe) cambiar textos, preguntas, respuestas, opciones y gráficos para simplificar. Mantén lo que aprende la persona, el orden de las ideas y la veracidad de los datos.

**Estructura que no cambia:** mismas lecciones y mismo número de pasos (8; 10 en 453, 462 y 471), alternando `learn` (pasos impares) y ejercicio. Cada lección necesita **al menos 3 tipos de ejercicio distintos** (cuenta `activity.kind` o, si no hay actividad, `type`). Todo `learn` necesita `title`, `body` y `takeaway` (corto).

**Pantallas `learn`:**
- Título corto (≤40 caracteres) que diga la idea. Que no repita el título de la lección.
- Cuerpo de **25–75 palabras** (máx. 75), 1 o 2 párrafos cortos, frases simples. Puedes marcar **una** idea con `**negrita**`.
- Una idea por pantalla. Fuera ejemplos secundarios, matices, repeticiones y frases de relleno como «El siguiente reto utiliza otro caso…», «Este caso mantiene el periodo indicado…», «Antes de calcular, identifica…».
- Sin `explore` (pestañas).

**Ejercicios:**
- **El título es la pregunta o la orden**, completa por sí sola: «¿Quién es propietario?», «¿Verdadero o falso?», «Ordena los pasos», «¿Cuánto cobra?». Como la instrucción no se ve, el título (y si hace falta el cuerpo) dice qué hacer.
- Cuerpo: **una línea** de contexto (≤20 palabras; en `numeric`, `short` y `slider` hasta 35, con todos los datos del cálculo). No repitas el título.
- `activity.instruction` sigue siendo obligatoria pero corta (≤8 palabras).
- **Pocas piezas:** máx. 3 opciones (salvo `all`/`grid`/`hotspot`), máx. 3 filas, máx. 3 parejas, máx. 4 elementos para ordenar. Mejor 2 filas claras que 3 dudosas.
- Textos de opción **cortos** (≤60 caracteres, idealmente ≤35).
- Las opciones incorrectas deben ser claramente incorrectas para quien entendió la pantalla anterior; nada de trampas por matices.
- `hint`: una frase concreta (20–90 caracteres), que no sea «Recuerda: …» copiando el takeaway. `explanation`: 1–2 frases (40–170 caracteres) que digan por qué.
- Si un tipo de ejercicio queda confuso en pequeño (`differences`, `diagram`, `table` con muchas filas, `clues` con muchas pistas), simplifícalo mucho o cámbialo por otro tipo, respetando el mínimo de 3 tipos por lección.
- Si cambias un ejercicio, revisa que la respuesta correcta (`answer`, `answers`, filas) sea correcta. En `numeric`/`short`/`slider`, recalcula. Reparte la respuesta correcta en posiciones distintas, no siempre la primera.
- Campos editoriales que la app no muestra (`calculation`, `workedAnswer`, `editorialCheck`, `realExample`, `sourceKeys`, `sources`): si cambias el ejercicio y dejan de ser ciertos, actualízalos o quítalos.
- Campos que la app sí usa y **no debes romper**: `growthLab`, `laboratoryLink`, `calculator`, `visual`, `matchStyle`, `hideFigure`, `sourceLabel`, `unit`, `tolerance`. Puedes acortar sus textos (`prompt`, etiquetas), no su mecánica.

**Gráficos (`figure`):**
- `table` máx. 4 filas y 3 columnas; `flow` máx. 4 pasos de ≤40 caracteres; `compare` máx. 3 puntos de ≤32 caracteres por columna; `timeline` máx. 4 eventos. Sin `note`. `caption` solo si hace falta y ≤32 caracteres (p. ej. «Ejemplo inventado» cuando las cifras son inventadas; esa advertencia es obligatoria en ese caso).
- **Velas (`candles`, Análisis técnico):** no cambies los datos de las velas ni los indicadores (`candles`, `overlays`, `panel`…), porque los ejercicios dependen de ellos. Sí puedes quitar o acortar `caption` y etiquetas de texto. Si una pregunta depende de un gráfico, comprueba la respuesta con los datos.
- El gráfico tiene que entenderse sin leer nada más.

**Análisis técnico en particular:** sus lecciones repiten mucho texto (el mismo párrafo en varias pantallas, la explicación que copia la opción correcta, frases de procedimiento). Quita todas las repeticiones: cada `learn` dice una sola cosa nueva, y cada `explanation` explica por qué en una o dos frases.

## Ampliar explicaciones (diciembre de 2026)

La persona responsable ha subido el límite de las explicaciones (`body` de los `learn`) a **unas 75 palabras** (máx. 75; lo comprueba el comprobador) y pide **completar las que se puedan enriquecer, pero solo si aporta algo a la explicación; no completar por completar**.

Amplía una pantalla solo si le falta algo que ayuda de verdad a entender, por ejemplo:
- el **porqué** de una regla que ahora solo se enuncia;
- un **ejemplo concreto** (con cifras sencillas) cuando la idea es abstracta;
- una **definición** de un término que se usa sin explicar, o que pide un ejercicio;
- la **aclaración de una confusión** típica (lo que no significa la idea);
- un **paso que falta** para que el ejercicio siguiente se pueda resolver con lo explicado.

No amplíes: si la pantalla ya se entiende, si lo nuevo repite otra pantalla o el título, si es un matiz secundario, o si convierte la pantalla en dos ideas. Mantén frases cortas, como mucho una negrita y 2 párrafos. Lo esperable es que **la mayoría de pantallas queden igual**. No toques ejercicios salvo que una ampliación cambie algo que usen. Los datos nuevos deben ser correctos y generales (sin cifras de actualidad que caduquen); si dudas de un dato, no lo añadas.

## Cómo comprobar

```
node scripts/clean-courses/check.mjs 45 46
```
Comprueba lo que exige la app y las reglas del formato limpio. Repite hasta que cada mundo salga con `✓`. Pasar la comprobación no basta: relee cada pantalla como alguien que no sabe nada y lee en el móvil. Si sobra una frase, quítala.

Escribe en español de España, claro y correcto (tildes, signos de apertura ¿¡, comillas «»).
