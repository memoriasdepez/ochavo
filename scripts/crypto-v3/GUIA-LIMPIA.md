# Formato limpio del curso de Cripto (diciembre de 2026)

La persona usuaria se quejó: «hay demasiado texto, todo es muy pequeño, títulos y subtítulos redundantes; no se lee ni se hacen bien los ejercicios». La app ya muestra las lecciones de Cripto en un **formato limpio**: letra grande y sin ruta, sin etiqueta del tipo de ejercicio, sin «La idea clave» (`takeaway` no se ve en pantalla), sin «Volver a la explicación» y **sin la instrucción de la actividad** (`activity.instruction` no se ve). En pantalla solo quedan: **título**, **cuerpo**, gráfico y opciones.

El modelo es `world-01.mjs`, **lecciones 1 y 2**: léelas antes de empezar y compáralas con la versión anterior del resto para entender el cambio.

## Qué hay que hacer

Reescribir cada lección para que se lea de un vistazo. Se puede (y se debe) cambiar textos, preguntas, respuestas, opciones y gráficos para simplificar. Mantén lo que aprende la persona, el hilo de Lucía y Marcos y la veracidad de los datos.

## Reglas

**Estructura que no cambia** (lo exige `compile.mjs`): 10 lecciones, 8 pasos alternando `learn` / ejercicio, ≥2 gráficos por lección, ≥3 tipos de ejercicio por lección, ≥2 interactivos, máx. 1 `choice` simple, ≥10 tipos en el mundo, pistas únicas en el mundo, respuestas correctas repartidas en distintas posiciones. Cuerpos `learn` de 25 palabras como mínimo y más de 100 caracteres. Enunciados de `numeric` de más de 35 caracteres. Mantén también `summary`, `takeaway` y `terms` (se usan fuera de la lección), pero cortos.

**Pantallas `learn`:**
- Título corto (≤40 caracteres), que diga la idea.
- Cuerpo de **25–75 palabras** (máx. 75), 1 o 2 párrafos muy cortos, frases simples, **una** idea en negrita.
- Nada de explicar dos cosas en la misma pantalla. Fuera ejemplos secundarios, matices y repeticiones.
- Sin `explore` (pestañas): si había, convierte lo esencial en texto o gráfico.

**Ejercicios:**
- **El título es la pregunta o la orden**, clara y completa por sí sola: «¿Qué frase es falsa?», «¿Euros o cripto?», «Ordena los pasos», «¿Cuánto vale ahora?». Como la instrucción no se ve, el título (y, si hace falta, el cuerpo) tiene que decir qué hacer.
- Cuerpo: **una línea** de contexto (≤20 palabras; en `numeric`, `short` y `slider` hasta 35, con todos los datos del cálculo). No repitas el título.
- `instruction` sigue siendo obligatoria pero corta (≤8 palabras).
- **Pocas piezas:** máx. 3 opciones (salvo `all`/`grid`/`hotspot`), máx. 3 filas, máx. 3 parejas, máx. 4 elementos para ordenar. Mejor 2 filas claras que 3 dudosas.
- Textos de opción **cortos** (≤60 caracteres, idealmente ≤35). Sin frases subordinadas.
- Las opciones incorrectas deben ser claramente incorrectas para quien entendió la pantalla anterior; nada de trampas por matices.
- `hint`: una frase (≤90 caracteres). `explanation`: 1–2 frases (40–170 caracteres) que digan por qué.
- Si un tipo de ejercicio queda confuso en pequeño (`differences`, `diagram`, `table` con muchas filas, `allocate` complicado, `clues` con muchas pistas), simplifícalo mucho o cámbialo por otro tipo, respetando los mínimos de variedad del mundo.

**Gráficos (`figure`):**
- Pocas cosas y cortas: `compare` máx. 3 puntos de ≤32 caracteres por columna; `table` máx. 4 filas y 3 columnas; `flow` máx. 4 pasos; `timeline` máx. 4 eventos; `chain` máx. 3 bloques; `keys` máx. 3 pasos.
- Sin `note`. `caption` solo si hace falta y corto (≤32 caracteres), p. ej. «Ejemplo inventado» para cifras inventadas (esa advertencia es obligatoria cuando los datos son inventados).
- El gráfico tiene que entenderse sin leer nada más.

**Historia (`hook`):** ≤22 palabras, una situación concreta de Lucía o Marcos.

**Examen:** no lo reescribas. Solo si una pregunta depende de algo que has quitado de la lección, ajústala para que siga siendo justa.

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
node scripts/crypto-v3/check.mjs NN
```
Comprueba las reglas del curso **y** las del formato limpio (`clean-style.mjs`). Repite hasta `✓`. Pasar la comprobación no basta: relee cada pantalla como alguien que no sabe nada y que lee en el móvil. Si sobra una frase, quítala.

Modifica solo los archivos `world-NN.mjs` que te hayan asignado.
