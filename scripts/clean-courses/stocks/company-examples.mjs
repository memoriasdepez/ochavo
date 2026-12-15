// Número de idea dentro de la lección, fuentes, título y ejemplo. Las cifras del reto
// siguen perteneciendo al caso didáctico, incluso cuando hay un ejemplo histórico.
const urls = {
  "amazon": "https://ir.aboutamazon.com/news-release/news-release-details/2023/Amazon-com-Announces-Fourth-Quarter-Results/default.aspx",
  "spot": "https://www.spotify.com/es/premium/",
  "hd": "https://investor.starbucks.com/news/financial-releases/news-details/2024/Starbucks-Reports-Q4-and-Full-Fiscal-Year-2024-Results/default.aspx",
  "ry": "https://investor.ryanair.com/wp-content/uploads/2025/05/Ryanair-2025-Annual-Report.pdf#page=330",
  "ms": "https://news.microsoft.com/source/2022/01/18/microsoft-to-acquire-activision-blizzard-to-bring-the-joy-and-community-of-gaming-to-everyone-across-every-device/",
  "az": "https://www.sec.gov/Archives/edgar/data/1018724/000103221001500339/dex991.txt",
  "nv": "https://investor.nvidia.com/news/press-release-details/2024/NVIDIA-Announces-Financial-Results-for-First-Quarter-Fiscal-2025/",
  "ip": "https://www.sec.gov/Archives/edgar/data/1318605/000119312510149105/d424b4.htm",
  "bme": "https://www.bolsasymercados.es/dam/descargas/indices/factsheet-ibex-35-es.pdf#page=3",
  "bm": "https://www.bolsasymercados.es/es/bme-exchange/horario-del-mercado.html",
  "brk": "https://www.berkshirehathaway.com/compab.pdf#page=1",
  "apl": "https://www.apple.com/newsroom/2024/05/apple-reports-second-quarter-results/",
  "sp": "https://press.spglobal.com/2020-11-30-S-P-Dow-Jones-Indices-Announces-Implementation-of-Teslas-Addition-to-S-P-500",
  "itx": "https://www.inditex.com/itxcomweb/api/media/03727673-c4f6-473c-8ac4-561a0630b7a6/INDITEXResultadosEjercicio2024.pdf#page=3",
  "bh": "https://www.berkshirehathaway.com/letters/2025ltr.pdf#page=20",
  "fund": "https://www.ishares.com/gls-download/literature/fact-sheet/cspx-ishares-core-s-p-500-ucits-etf-fund-fact-sheet-en-gb.pdf#page=1",
  "euro": "https://www.apple.com/es/newsroom/2023/09/apple-debuts-iphone-15-and-iphone-15-plus/",
  "price": "https://www.apple.com/es/newsroom/2024/09/apple-introduces-iphone-16-iphone-16-plus/",
  "ab": "https://investors.airbnb.com/financials/",
  "airbus": "https://www.aircraft.airbus.com/en/newsroom/press-releases/2025-01-airbus-reports-766-commercial-aircraft-deliveries-in-2024",
  "dl": "https://www.berkshirehathaway.com/letters/2017ltr.pdf#page=9",
  "kod": "https://www.sec.gov/Archives/edgar/data/31235/000120677414001229/eastmankodak_def14a.htm",
  "adv": "https://report.adidas-group.com/2024/en/group-management-report-financial-review/business-performance/income-statement.html",
  "boa": "https://investors.boeing.com/investors/news/press-release-details/2025/Boeing-Reports-Fourth-Quarter-Results/default.aspx",
  "alp": "https://www.sec.gov/Archives/edgar/data/1652044/000165204425000014/goog-20241231.htm",
  "ds": "https://thewaltdisneycompany.com/press-releases/the-walt-disney-company-reports-fourth-quarter-and-full-year-earnings-for-fiscal-2024/",
  "bak": "https://www.sec.gov/Archives/edgar/data/320193/000032019326000006/aapl-20251227.htm",
  "du": "https://www.sec.gov/Archives/edgar/data/320193/000032019324000123/aapl-20240928.htm",
  "md": "https://corporate.mcdonalds.com/content/dam/sites/corp/nfl/pdf/McD%20-%202024%20Annual%20Report%20to%20Shareholders.pdf#page=26",
  "coke": "https://investors.coca-colacompany.com/news-events/press-releases/detail/1128/coca-cola-reports-fourth-quarter-and-full-year-2024-results",
  "lvm": "https://www.lvmh.com/en/publications/solid-performance-in-a-disrupted-global-economic-and-geopolitical-environment",
  "ad": "https://www.adobe.com/es/creativecloud/pro/plans.html",
  "san": "https://www.santander.com/content/dam/santander-com/es/documentos/resultados-trimestrales/2024/4t/rt-4t-2024-presentacion-resultados-informacion-complementaria-banco-santander-es.pdf#page=25",
  "map": "https://www.mapfre.com/media/2025/12/informe-anual-consolidado-2024.pdf#page=183",
  "mer": "https://ir.merlinproperties.com/wp-content/uploads/2025/02/Informe-de-resultados-FY24.pdf#page=8",
  "pfi": "https://annualreview.pfizer.com/assets/pdfs/pfizer-performance-2024.pdf#page=3"
};
const examples = {
  463: [1, "amazon", "Amazon · Resultados de 2022", "En 2022, las ventas de Amazon crecieron un 9 %. Sin embargo, después de restar los gastos de su actividad, le quedaron 12.200 millones de dólares frente a los 24.900 millones del año anterior. ¿Qué titular habrías escrito con solo el primer dato?"],
  464: [3, "spot", "Spotify · Condiciones de Premium", "Spotify ofrece pruebas de Premium. Quien cancela antes del primer cobro ha probado el producto, pero ¿cuántas mensualidades ha aportado para cubrir lo que costó atraerlo?"],
  465: [1, "hd", "Starbucks · Resultados de 2024", "Imagina que pasas frente a un Starbucks vacío a primera hora. Aunque todavía no haya servido un café, el local ya está abierto y hay personal trabajando. ¿Qué gastos desaparecerían si hoy vendiese diez cafés menos?"],
  466: [4, "ry", "Ryanair · Informe anual de 2025", "Piensa en un vuelo de Ryanair con una plaza libre. Venderla apenas cambia el coste de ese viaje. ¿Y si para atender a más pasajeros hubiera que programar otro vuelo con su propia tripulación?"],
  467: [2, "ms", "Microsoft · Oferta por Activision Blizzard", "En 2022, Microsoft ofreció 95 dólares por cada acción de Activision Blizzard, la empresa de Call of Duty. Si fueras accionista de Microsoft, ¿qué ventajas esperarías obtener comprando esta empresa en lugar de invertir ese dinero en desarrollar sus propios videojuegos?"],
  468: [3, "az", "Amazon · Carta a los accionistas de 2000", "En su carta sobre el año 2000, Jeff Bezos contó que Amazon había pasado de 14 a 20 millones de clientes. Desde la carta anterior, la acción había caído un 80 %. ¿Qué crecimiento esperaban quienes compraron un año antes?"],
  469: [3, "hd", "Starbucks · Tiendas propias y con licencia", "Starbucks separa en sus cuentas los locales propios de los que funcionan bajo licencia. Antes de multiplicar por cuatro las ventas de la primera cafetería, averigua quién explota las otras tres y cuánto ingresa la empresa de cada una."],
  470: [2, "nv", "NVIDIA · Comunicado de mayo de 2024", "En sus resultados de mayo de 2024, NVIDIA aparece como «NASDAQ: NVDA». Esas dos pistas te permiten comprobar en qué mercado se negocia la acción y con qué código buscar su última compraventa."],
  471: [3, "ip", "Tesla · Folleto de salida a bolsa de 2010", "En la salida a bolsa de Tesla se ofrecieron acciones nuevas y otras que ya tenían sus accionistas. El folleto aclaraba que Tesla no recibiría nada por las que vendieran esos accionistas. ¿Qué parte del dinero podía dedicar a fabricar coches?"],
  472: [1, "bme", "BME · Valores del IBEX 35", "Si buscas Inditex en la bolsa española, verás el código ITX. Imagina que introduces una orden de compra de ITX por debajo de todas las ofertas de venta. Tu orden puede aparecer en el libro sin que hayas comprado una sola acción."],
  473: [1, "bm", "BME · Horario de la bolsa española", "A las 8:45 de un día normal de bolsa en Madrid puedes enviar una orden de Santander a la subasta de apertura. Todavía faltan otras órdenes por llegar. El precio que ves a esa hora puede cambiar antes del cruce."],
  474: [3, "brk", "Berkshire Hathaway · Acciones A y B", "Una acción A de Berkshire Hathaway se puede convertir en 1.500 de clase B. Imagina que la distancia entre compra y venta fuese de un dólar en ambas. ¿En qué clase pesaría más ese dólar sobre el precio de una acción?"],
  475: [1, "bme", "BME · Ficha del IBEX 35", "Imagina que quieres comprar acciones de Iberdrola. La ficha del IBEX te dice cuánto pesa Iberdrola en el índice. Para saber cuántas acciones podrías comprar al mejor precio en este instante, tendrías que consultar las órdenes de venta."],
  476: [2, "nv", "NVIDIA · Desdoblamiento de 2024", "En junio de 2024, cada acción de NVIDIA se dividió en diez. Para negociar la misma parte de la empresa hacía falta mover diez veces más acciones. ¿Qué error cometerías al comparar los volúmenes de mayo y julio sin ajustar las cifras?"],
  477: [3, "apl", "Apple · Resultados de mayo de 2024", "El día que Apple publicó sus resultados también anunció una subida del dividendo y autorizó recompras de acciones por hasta 110.000 millones de dólares. Si el precio se mueve, ¿cómo aislarías el efecto de una sola de esas noticias?"],
  478: [2, "sp", "S&P Dow Jones Indices · Inclusión de Tesla", "Tesla entró en el S&P 500 en diciembre de 2020. Hasta entonces, por mucho que subiera, su cotización no sumaba puntos directamente al índice. Para calcular su efecto desde la entrada necesitas saber cuánto pesaba."],
  479: [4, "itx", "Inditex · Resultados de 2024", "En su informe de 2024, Inditex compara las ventas con las del año anterior y también explica qué habría pasado sin los cambios de moneda. ¿Cuál de los dos datos elegirías para titular sobre la evolución de las ventas en las tiendas?"],
  480: [3, "bh", "Berkshire Hathaway · Rentabilidad por año", "En 2023, las acciones de Berkshire Hathaway subieron un 15,8 % y en 2024 otro 25,5 %. Con los porcentajes redondeados de su informe, 100 dólares se habrían convertido en 115,80 y después en 145,33. ¿De dónde salen los cuatro dólares extra frente a sumar los porcentajes?"],
  481: [1, "fund", "iShares · Ficha de Core S&P 500 UCITS ETF", "En la ficha del fondo de iShares con código CSPX verás «Accumulating». Significa que los dividendos se reinvierten dentro del fondo. Aunque no aparezca un ingreso en tu cuenta, ese dinero sigue invertido."],
  482: [3, "bh", "Berkshire Hathaway · Comparación con el S&P 500", "Según la tabla de Berkshire, el S&P 500, con dividendos, cayó un 18,1 % en 2022 y ganó un 26,3 % en 2023. La media fue del 4,1 % anual. Sin embargo, 100 dólares acabaron siendo unos 103,44 tras los dos años juntos."],
  483: [4, "bh", "Berkshire Hathaway · Evolución histórica", "Entre 1965 y 2025, Berkshire Hathaway obtuvo un 19,7 % anual compuesto. En la misma tabla aparecen años de pérdidas. ¿Cómo explicarías a alguien que ambas cosas pueden ser ciertas?"],
  484: [1, "euro,price", "Apple · Lanzamientos del iPhone 15 y del 16", "En España, tanto el iPhone 15 en 2023 como el 16 en 2024 salieron desde 959 €. ¿Demuestra eso que la inflación fue cero? Cambió el modelo y faltan miles de productos y servicios de la cesta de consumo."],
  485: [1, "bh", "Berkshire Hathaway · Rendimientos anuales", "Imagina que compraste acciones de Berkshire al empezar 2024 y volviste a comprar al cierre del último día. El 25,5 % de subida anual solo se aplica al primer lote. ¿Qué pasaría si se lo aplicases a todo lo aportado?"],
  486: [1, "ab", "Airbnb · Calendario de resultados", "Imagina que tienes acciones de Airbnb y añades dinero el día que publica resultados. Para separar el efecto de la noticia del ingreso de dinero, guarda el valor de tu cartera justo antes de aportar y el importe que añades."],
  487: [1, "fund", "iShares · Gastos de Core S&P 500 UCITS ETF", "La ficha de CSPX de iShares indica unos gastos anuales del 0,07 %. Con 10.000 € de valor medio durante un año, serían unos 7 €. Ya se descuentan dentro del fondo. Restarlos de nuevo de su rentabilidad publicada duplicaría el gasto."],
  488: [2, "price", "Apple · Precio de lanzamiento en España", "Imagina que, cuando Apple anunció el iPhone 16 desde 959 €, tenías 359 € ahorrados y seis nóminas antes de comprarlo. Te habrían faltado 100 € de cada nómina. ¿Y si solo quedasen cinco?"],
  489: [4, "airbus", "Airbus · Entregas de 2024", "Airbus cerró 2024 con 8.658 aviones pendientes de entrega. Igual que le pasa al taller con el horno, a una aerolínea le interesa saber cuándo llegará su avión y en qué fechas tendrá que pagarlo."],
  490: [3, "ry", "Ryanair · Informe anual de 2025", "Imagina que buscas un vuelo de Ryanair para asistir a una boda. Tienes 150 € y encuentras dos horarios que te sirven, uno por 155 € y otro por 320 €. Ambos superan tu presupuesto. ¿Te basta con saber eso para decidir si puedes ir?"],
  491: [2, "bh", "Berkshire Hathaway · Serie histórica", "En 2022 la acción de Berkshire subió un 4 %, en 2023 un 15,8 % y en 2024 un 25,5 %. Los tres años fueron positivos. Si calculas cuánto varían esos tres rendimientos, ¿por qué el resultado es mayor que cero?"],
  492: [2, "dl", "Berkshire Hathaway · Carta de 2017", "Entre marzo de 1973 y enero de 1975, la acción de Berkshire Hathaway cayó de 93 a 38 dólares. La caída desde el máximo fue del 59,1 %. Un gráfico que empezase en enero de 1975 ocultaría toda esa pérdida."],
  493: [1, "az", "Amazon · Carta sobre el año 2000", "Vuelve a la caída del 80 % que explicó Jeff Bezos. De cada 100 dólares en acciones de Amazon quedaban 20. Incluso si el precio se hubiese duplicado al día siguiente, habrías tenido 40. ¿Cuántas veces tenía que multiplicarse para volver a 100?"],
  494: [3, "kod", "Kodak · Reorganización de 2013", "Kodak siguió funcionando tras su reestructuración de 2013, pero las acciones antiguas se cancelaron sin compensar a sus dueños. Reconocer la marca años después puede dar una impresión equivocada de lo que recuperaron aquellos accionistas."],
  495: [3, "dl", "Berkshire Hathaway · Caídas históricas", "Imagina que tenías una acción de Berkshire en junio de 1998, cuando llegó a 80.900 dólares. En marzo de 2000 cotizaba a 41.300. Si una factura te hubiese obligado a venderla entera entonces, ¿qué parte del rebote posterior habrías aprovechado?"],
  496: [2, "adv", "Adidas · Informe anual de 2024", "A las empresas también les pasa. En 2024 las ventas de Adidas crecieron un 12 % al dejar fijos los tipos de cambio. Al convertirlas a euros con los cambios de cada periodo, el crecimiento fue del 11 %."],
  497: [3, "dl", "Berkshire Hathaway · Invertir con deuda", "Warren Buffett utilizó las caídas de la propia Berkshire para explicar el peligro de comprar acciones a crédito. Si quien te prestó el dinero puede exigirte garantías mañana, ¿de qué te sirve acertar sobre el negocio dentro de diez años?"],
  498: [3, "boa", "Boeing · Resultados de 2024", "Boeing explicó cómo afectó a sus resultados el paro laboral de 2024. Imagina que trabajas allí y tienes casi todos tus ahorros en sus acciones. ¿Qué dos fuentes de dinero de tu familia podrían verse afectadas por un mismo conflicto?"],
  499: [2, "adv", "Adidas · Conversión de las ventas a euros", "Adidas calcula cuánto habrían crecido sus ventas con el cambio de moneda fijo. Prueba lo mismo con el dinero de la sala. Conserva el cambio inicial y modifica solo el precio de la inversión. ¿Qué parte del problema sigue ahí?"],
  501: [1, "alp", "Alphabet · Portada del informe de 2024", "En la portada del informe anual de Alphabet busca las filas de GOOGL y GOOG. Comparten mercado y empresa. La columna que distingue las dos inversiones es la de la clase de acción."],
  515: [1, "ry", "Ryanair · Informe anual de 2025", "Imagina que tienes acciones de Ryanair y de otra aerolínea. Si el combustible se encarece, el mismo gasto puede subir en ambas. Busca qué parte del combustible tiene ya contratada cada una a un precio pactado."],
  521: [1, "ab", "Airbnb · Información financiera", "En la web de inversores de Airbnb, entra en un trimestre y busca la carta a los accionistas. ¿Qué documento guardarías para contrastar dentro de un año las previsiones de la dirección?"],
  538: [1, "ds", "Disney · Resultados de 2024", "Disney presenta por separado entretenimiento, deportes y experiencias. Si quieres investigar cómo le fue a sus parques, empieza por experiencias. Los ingresos de una película de éxito podrían disimular un mal trimestre en los parques."],
  547: [2, "bak", "Apple · Informe trimestral de diciembre de 2025", "Apple explica que las compras navideñas suelen impulsar su primer trimestre fiscal. Si las ventas bajan en el trimestre siguiente, comprueba qué ocurrió tras las Navidades del año anterior antes de atribuirlo a un problema del iPhone."],
  752: [1, "du", "Apple · Deuda a plazo en 2024", "Busca en las cuentas de Apple el calendario de devolución de la deuda. Si quisieras saber cuánto dinero debía reservar para el siguiente ejercicio, ¿qué fila consultarías y qué parte del total dejarías fuera?"],
  761: [1, "ms", "Microsoft · Anuncio de la compra de Activision Blizzard", "La oferta de Microsoft por Activision Blizzard fue de 95 dólares en efectivo por acción. Eso te dice qué recibiría el vendedor. ¿Te basta para saber si Microsoft pediría prestado el dinero?"],
  771: [4, "brk", "Berkshire Hathaway · Derechos de las dos clases", "En Berkshire, una acción B tiene 1 de cada 1.500 partes de los derechos económicos de una A y solo 1 de cada 10.000 partes de sus votos. Si cambias una A por 1.500 B, conservas tu participación económica. ¿Qué porcentaje de tu voto conservas?"],
  783: [1, "amazon", "Amazon · Cuentas de 2022", "Imagina que tu hipótesis es que Amazon gana más con su actividad cada vez que vende más. Compara 2022 con 2021. Basta un año con mayores ventas y menor beneficio operativo para descartar la palabra «siempre»."],
  795: [1, "ab", "Airbnb · Archivo trimestral", "El archivo de Airbnb agrupa los resultados por trimestre. Si te interesa la demanda de verano, deja anotado qué trimestre vas a comparar y con qué dato del verano anterior lo harás."],
  801: [1, "airbus", "Airbus · Entregas y pedidos en 2024", "Airbus entregó 766 aviones comerciales en 2024 y acabó el año con otros 8.658 pendientes. Dividir ambas cifras da más de once años de trabajo al ritmo de 2024. ¿Qué cambiaría si acelerase la producción?"],
  810: [1, "md", "McDonald’s · Restaurantes en franquicia", "Al pedir un menú en McDonald’s, fíjate en quién emite el recibo. Si el restaurante pertenece a un franquiciado, este registra la venta del menú. Para calcular lo que ingresa McDonald’s por ese local tendrás que mirar el contrato."],
  821: [1, "coke", "Coca-Cola · Resultados de 2024", "Coca-Cola agrupa en «precio y mezcla» el efecto de cambiar precios y el de vender una combinación distinta de productos. Si aumenta el peso de los envases pequeños, ¿podrías deducir de esa cifra cuánto subió el precio de una botella concreta?"],
  834: [1, "lvm", "LVMH · Resultados por actividad", "LVMH separa moda y marroquinería de vinos y bebidas espirituosas. Si bajan las ventas de champán y suben las de bolsos, el total del grupo puede moverse muy poco. ¿En qué división empezarías a buscar el problema?"],
  840: [2, "ad", "Adobe · Planes de Creative Cloud", "Al comparar planes de Adobe fíjate en dos palabras distintas, «anual» y «mensual». Un plan anual con pagos mensuales te cobra cada mes. ¿Significa eso que puedes salir al final de cualquier mes sin coste?"],
  902: [1, "san", "Banco Santander · Resultados de 2024", "En las cuentas de Santander busca «margen de intereses». Imagina que sube lo que cobra por sus hipotecas y también lo que paga por los depósitos. Para explicar el cambio del margen necesitas medir ambos movimientos."],
  913: [2, "map", "MAPFRE · Informe consolidado de 2024", "En el informe de MAPFRE localiza el ratio combinado de los seguros de no vida y luego el resultado financiero. ¿Cuál de los dos te ayudaría a saber si bastaron las primas para cubrir los siniestros y gastos?"],
  922: [1, "mer", "MERLIN Properties · Resultados de 2024", "MERLIN Properties publica la ocupación de su cartera al cierre del año. Imagina una nave alquilada el 30 de diciembre tras once meses vacía. ¿Qué impresión daría si solo mirases la foto del 31?"],
  935: [4, "pfi", "Pfizer · Ventas por producto en 2024", "En la tabla de Pfizer localiza Comirnaty, la vacuna contra la COVID-19. Compara sus ingresos con los del año anterior y repite el cálculo para el resto del grupo. ¿Se mueven en la misma dirección?"],
  940: [1, "airbus,mer", "Airbus y MERLIN · Informes de 2024", "Un avión pendiente de entrega puede representar trabajo futuro para Airbus. Una oficina pendiente de alquilar supone renta que MERLIN todavía no cobra. ¿Por qué sería engañoso considerar buena noticia que aumenten ambas cifras?"],
};

export function attachCompanyExample(lessonId, steps) {
  const example = examples[lessonId];
  if (!example) return;
  const [idea, keys, title, body] = example;
  const step = steps.filter(s => s.type === 'learn')[idea - 1];
  if (!step || step.companyExample) throw Error('Revisar ejemplo de la lección ' + lessonId);
  step.companyExample = body;
  const sources = keys.split(',').map(key => {
    if (!urls[key]?.startsWith('https://')) throw Error('Falta la fuente ' + key);
    return {title: ({euro:'Apple · iPhone 15',price:'Apple · iPhone 16',airbus:'Airbus · Entregas de 2024',mer:'MERLIN · Resultados de 2024'})[key] || title, url:urls[key]};
  });
  step.sources = [...(step.sources || []), ...sources];
  step.sourceLabel = step.sources.length > 1 ? 'Consultar las fuentes' : 'Consultar la fuente';
}
