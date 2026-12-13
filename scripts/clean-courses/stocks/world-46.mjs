// Acciones · segundo mundo. Importes y ejercicios ficticios, en euros.
// Las posiciones se miden antes de impuestos. Las operaciones sin gastos indicados se suponen gratuitas.
const learn=(title,body,takeaway,extra={})=>({type:'learn',title,body,takeaway,...extra});
const table=(headers,rows)=>({figure:{kind:'table',headers,rows,caption:'Ejemplo inventado'}});
const flow=(...items)=>({figure:{kind:'flow',items}});
const options=values=>values.map(text=>({text}));
const pairs=rows=>rows.map(([left,right])=>({left,right}));
const pick=(title,body,items,answer,hint,explanation,extra={})=>({type:'choice',title,body,options:options(items),answer,hint,explanation,...extra});
const number=(title,body,answer,unit,hint,explanation,extra={})=>({type:'numeric',title,body,answer,unit,tolerance:0.001,hint,explanation,...extra});
const link=(title,body,rows,hint,explanation)=>({type:'match',title,body,pairs:pairs(rows),matchStyle:'arrows',hint,explanation});
const task=(title,body,activity,hint,explanation,extra={})=>({type:'choice',title,body,activity,hint,explanation,...extra});
const row=(label,options,answer)=>({label,options,answer});
const source=(title,url,period)=>({title,url,period,checkedAt:'2026-12-13'});

export default {
 track:'stocks',world:46,
 group:{title:'Ganancias y pérdidas de tus acciones',sub:'Cómo reconstruir el resultado de una inversión a partir de tus movimientos.'},
 lessons:[
  {
   id:460,title:'Del precio al valor de tu posición',
   summary:'Una misma bajada de precio puede costarte unos céntimos o varios cientos de euros. Aprende a traducirla a tu cuenta.',
   takeaway:'Cada acción que mantienes añade una vez el cambio de precio al resultado.',
   steps:[
    learn('Lo que tienes hoy',
     'En tu cuenta ves 14 € junto al nombre de una empresa. Es el precio de una acción. Tu **posición** reúne todas las que tienes de esa empresa.\n\nSi conservas seis, tu posición vale hoy 6 × 14 = 84 €, aunque las comprases hace meses a otro precio.',
     'El valor actual se calcula con las unidades que conservas y el precio actual.'),
    task('Completa el extracto','Tienes acciones de la misma empresa en dos cuentas. Hoy cada acción vale 9 €.',
     {kind:'table',instruction:'Completa el dato que falta.',columnLabels:['Cuenta','Dato que falta'],rows:[
      row('A · 7 acciones',['63 €','16 €','49 €'],0),
      row('B · Posición de 108 €',['9 acciones','12 acciones','18 acciones'],1)]},
     'Puedes multiplicar para valorar o dividir para recuperar el número de acciones.',
     'En A tienes 7 × 9 = 63 €. El valor de la posición en B se reparte entre 108 ÷ 9 = 12 acciones.',{calculator:true}),

    learn('Una caída también cuenta',
     'Para medir el efecto del precio en una posición fija, resta el precio inicial al final y multiplica la diferencia por las unidades.\n\nSi tenías ocho acciones y cada una pierde 50 céntimos, tu posición vale 4 € menos. Esa pérdida ya afecta a lo que tienes, aunque sigas siendo accionista.',
     'Una diferencia negativa se multiplica por todas las acciones que sigues teniendo.',
     table(['8 acciones','Cada una','Conjunto'],[['Antes','12 €','96 €'],['Después','11,50 €','92 €'],['Cambio','−0,50 €','−4 €']])),
    link('Une cada movimiento con su efecto','Mantienes cinco acciones en cada situación. Mide el cambio de valor en euros.',
     [['De 6 € a 8 €','Ganas 10 €'],['De 15 € a 14 €','Pierdes 5 €'],['De 4 € a 4,20 €','Ganas 1 €']],
     'Resta el precio anterior al nuevo antes de multiplicar por cinco.',
     'Cada acción cambia +2 €, −1 € o +0,20 €. Cinco acciones amplifican cada movimiento cinco veces.'),

    learn('La misma subida, distinto impacto',
     'Repartes 120 € por igual entre dos empresas. De la primera compras dos acciones de 30 € y de la segunda, seis de 10 €.\n\nSi ambas suben 1 € por acción, ganas 2 € en la primera y 6 € en la segunda. Para comparar subidas distintas, multiplica cada una por su cantidad de acciones.',
     'Con el mismo dinero inicial puedes tener distinta cantidad de acciones.'),
    task('Señala la mayor ganancia en euros','Las barras muestran cuántas acciones tienes. Junto al nombre aparece cuánto sube cada acción.',
     {kind:'hotspot',instruction:'Toca una barra.',axis:'Cantidad y subida por acción',unit:'acciones',options:['Senda +1 €','Lino +5 €','Mora +1 €'],values:[8,3,11],answer:1},
     'Multiplica las unidades de cada barra por la subida de su empresa.',
     'Las tres acciones de Lino aportan 3 × 5 = 15 €. Las ocho de Senda aportan 8 € y las once de Mora, 11 €.'),

    learn('Una comprobación al revés',
     'El extracto, el documento que resume tu cuenta, indica que diez acciones han perdido 15 € en conjunto. Cada una bajó 15 ÷ 10 = 1,50 €.\n\nSi otra pantalla muestra una caída menor, comprueba que estás mirando las mismas fechas y que conservaste las diez acciones.',
     'El cambio del conjunto dividido por las unidades permite comprobar el cambio por acción.'),
    number('¿A qué precio empezó el día?','Sin comprar ni vender, tus 12 acciones han ganado 18 € en conjunto. Al cierre valen 10 € cada una.',
     8.5,'€','Deshaz la subida después de calcular cuánto ganó una sola acción.',
     'Cada acción ganó 18 ÷ 12 = 1,50 €. Al principio valía 10 − 1,50 = 8,50 €.')
   ]
  },
  {
   id:461,title:'Comprar a varios precios',
   summary:'Has comprado la misma acción dos veces. Descubre qué precio representa el conjunto y qué oculta esa media.',
   takeaway:'El coste medio pondera cada compra por el número de acciones adquiridas.',
   steps:[
    learn('Dos compras, dos lotes',
     'Un **lote** reúne las acciones de una misma compra. El martes adquieres dos a 8 € y el jueves otras tres a 12 €.\n\nCada lote añade dos datos al historial. Conserva tanto el importe que has pagado como la cantidad de acciones.',
     'Cada lote aporta a la vez un número de acciones y un importe.',
     table(['Lote','Unidades','Importe'],[['Martes','2','16 €'],['Jueves','3','36 €'],['Total','5','52 €']])),
    task('Selecciona los dos lotes de Lino','Reconstruye tu posición en Lino. Tienes doce acciones, gastaste 78 € y nunca vendiste. Revisa los justificantes.',
     {kind:'all',instruction:'Elige las compras que encajan.',options:['Otra empresa, 3 a 8 €','Lino, 3 a 8 €','Lino, 9 a 6 €','Lino, 6 a 9 €'],answers:[1,2]},
     'Empieza por la empresa y las unidades. Luego verifica el importe.',
     'Suman doce las tres de Lino a 8 € y las nueve de Lino a 6 €. El coste es 24 + 54 = 78 €.',{calculator:true}),

    learn('El precio que representa al conjunto',
     'Si las cinco acciones hubieran costado lo mismo, ¿qué precio te habría dejado el mismo gasto de 52 €? El **coste medio** es 52 ÷ 5 = 10,40 € por acción.\n\nLa media simple de 8 € y 12 € daría 10 €. Concedería la misma importancia a ambos precios, aunque compraste más acciones a 12 €.',
     'Divide todo lo pagado entre todas las acciones compradas.'),
    number('¿Cuál es tu coste medio?','Sin gastos, compras una acción a 20 € y otras cuatro de la misma empresa a 10 € cada una.',
     12,'€','Calcula lo que habrías pagado por cinco unidades idénticas.',
     'Pagaste 20 + 40 = 60 € por cinco acciones. El coste medio es 12 €, más cerca del precio al que compraste cuatro.'),

    learn('Qué esconde la media',
     'Compras dos acciones a 4 € y una a 10 €. La media es de 6 €. Las dos primeras costaron 2 € menos que la media cada una. La última costó 4 € más.\n\nLa diferencia de las más baratas compensa exactamente la de las más caras. Si te falta el tamaño de un lote, puedes deducirlo buscando ese equilibrio.',
     'Suma las distancias a la media de cada lado para comprobar que coinciden.',
     table(['Precio','Frente a 6 €','Lote entero'],[['4 €','2 € menos','4 € menos'],['10 €','4 € más','4 € más']])),
    task('Averigua el tamaño del segundo lote','Tu media es 10 €. Compraste seis acciones a 9 € y otras a 12 €. Sin gastos.',
     {kind:'diagram',instruction:'Equilibra los importes de los lotes.',rows:[
      row('¿Cuánto suman las diferencias por debajo de 10 €?',['1 €','6 €','9 €'],1),
      row('¿Cuántas acciones a 12 € las compensan?',['3','6','2'],0)]},
     'Cada compra a 12 € está 2 € por encima de la media.',
     'Seis acciones a 1 € por debajo suman 6 € de diferencia. A 2 € por encima necesitas tres acciones para compensarlos.',{calculator:true}),

    learn('Qué cambia al comprar más barato',
     'Compraste una acción a 20 € y ahora vale 10 €. Al comprar otra por 10 €, el coste medio baja a 15 €. Has pagado en total 30 € por dos acciones que hoy valen 20 €.\n\nTu pérdida sigue siendo de 10 €. Además, a partir de ahora cualquier cambio de precio afectará a dos acciones.',
     'Al bajar el coste medio puedes seguir perdiendo lo mismo y tener más dinero en juego.',
     table(['Dato','Antes','Después'],[['Coste total','20 €','30 €'],['Valor actual','10 €','20 €'],['Resultado','−10 €','−10 €']])),
    task('Marca las dos consecuencias','Tienes tres acciones compradas a 9 € y añades otras tres al precio actual de 5 €, sin gastos.',
     {kind:'grid',instruction:'Elige dos consecuencias.',options:['Pierdes 12 € en total','Tu coste medio sube a 14 €','Si sube 1 €, tu posición valdrá 6 € más','Ya has recuperado 6 €'],answers:[0,2]},
     'Separa la pérdida acumulada hasta hoy de lo que ocurriría mañana.',
     'Las tres primeras acciones pierden 4 € cada una. Las nuevas entran a 5 €. Desde ahora tienes seis acciones expuestas al precio.')
   ]
  },
  {
   id:462,title:'El recorrido de un dividendo',
   summary:'Sigue un reparto en efectivo desde que se anuncia hasta que aparece en tu cuenta. El calendario determina quién puede cobrar.',
   takeaway:'Al separarse el derecho de cobro, cambia lo que incluye el precio de la acción.',
   steps:[
    learn('Un pago por cada acción',
     'Un **dividendo en efectivo** es dinero que la empresa decide repartir entre sus accionistas. El acuerdo indica cuánto corresponde a cada acción con derecho al pago.\n\nSi tienes 40 acciones con ese derecho y se reparten 0,30 € por acción, te corresponden 12 € antes de descuentos. El siguiente pago dependerá de que se acuerde otro reparto.',
     'Usa las acciones que dan derecho al reparto concreto.',
     {sourceLabel:'Ver la explicación de la CNMV',sources:[source('CNMV · Derechos del accionista','https://www.cnmv.es/portal/inversor/Acciones?lang=es','El derecho a recibir dividendos')]}),
    task('¿Cuántas acciones daban derecho?','Tu justificante indica 9 € antes de descuentos. La empresa acordó distribuir 0,60 € por acción.',
     {kind:'slider',instruction:'Ajusta el número de acciones.',unit:'acciones',min:5,max:25,step:1,initial:8,answer:15,tolerance:0},
     '¿Cuántas veces cabe un pago de 60 céntimos en 9 €?',
     'Las 15 acciones daban derecho a 15 × 0,60 = 9 €. Tu número de acciones actual podría ser distinto.',{calculator:true}),

    learn('El día que se separa el derecho',
     'Desde la **fecha exdividendo**, las nuevas compras ya quedan fuera de ese reparto ordinario. Si tenías la acción al cierre anterior y la vendes ese día, el cobro sigue correspondiéndote.\n\nEl dinero puede llegar varios días después, en la fecha de pago. Cada reparto tiene su propio calendario.',
     'El día del ingreso puede ser posterior al día que determina quién cobra.',
     {...table(['Calendario ficticio','Qué ocurre'],[['Día 8','Última compra con derecho'],['Día 9','Fecha exdividendo'],['Día 12','Abono en cuenta']]),
      sourceLabel:'Consultar el calendario de un dividendo',sources:[source('Investor.gov · Fecha exdividendo','https://www.investor.gov/introduction-investing/investing-basics/glossary/ex-dividend-dates-when-are-you-entitled-stock-and','Dividendo ordinario en efectivo, fuente en inglés')]}),
    task('¿En qué situaciones cobras?','La fecha exdividendo es el día 14. La empresa paga el 18. Considera cada operación por separado.',
     {kind:'classify',instruction:'Clasifica las operaciones.',rows:[
      row('Compras el 14',['Cobras','No cobras'],1),
      row('Compras el 13 y conservas',['Cobras','No cobras'],0),
      row('Compras el 10 y vendes el 15',['Cobras','No cobras'],0)]},
     'Reconstruye quién tenía las acciones al cierre del día 13.',
     'Las compras del 10 y del 13 daban derecho al dividendo. El día 14 la acción ya venía sin ese pago.'),

    learn('La acción pierde un derecho',
     'Ayer la acción de 30 € incluía el derecho a cobrar 2 €. Hoy ese derecho ya está separado. Si todo lo demás siguiera igual, la acción sola valdría alrededor de 28 €.\n\nPara quien ya la tenía, los 28 € y los 2 € pendientes suman los mismos 30 €. Otras noticias pueden alterar el precio observado.',
     'El ajuste teórico aísla el efecto del reparto. El precio real también recoge otros cambios.'),
    pick('¿Dónde queda el precio observado?','La acción valía 50 €. Al separarse un dividendo de 3 €, observas un precio de 48 €.',
     ['Nada, coincide con el ajuste','Está 1 € por encima del ajuste','Está 2 € por debajo del ajuste'],1,
     'Calcula primero el precio teórico de la acción sin el derecho.',
     'El ajuste aislado daría 47 €. A 48 €, la diferencia con esa referencia es favorable en 1 €.'),

    learn('Del importe bruto al ingreso',
     'El **bruto** es la cantidad que te corresponde antes de descuentos. Si se retiene una parte a cuenta de impuestos, se resta del bruto y te llega el neto.\n\nPor ejemplo, de 25 € brutos podrían descontarse 4 € y llegarte 21 €. La retención del ejemplo es ficticia. El impuesto definitivo depende de tu situación.',
     'El importe ingresado es el que queda después de la retención.',
     {...table(['Justificante','Importe'],[['Bruto','25 €'],['Retención','4 €'],['Neto ingresado','21 €']]),
      sourceLabel:'Consultar el ejemplo de retención',sources:[source('CNMV · Dividendos en efectivo','https://www.cnmv.es/DocPortal/Publicaciones/Guias/FiscalidadAccionesCotizadasEnElIRPF.pdf#page=10','Concepto de retención a cuenta en España, con importes distintos a los del ejercicio')]}),
    task('Reparte el importe bruto','De 18 € brutos llegan 14 € al banco. La única deducción es una retención ficticia.',
     {kind:'allocate',instruction:'Asigna los 18 € del justificante.',labels:['Ingreso','Retención'],budget:9,tokenUnit:'2 €',answer:[7,2]},
     'Cada ficha representa dos euros del importe bruto.',
     'Siete fichas suman los 14 € ingresados. Otras dos completan los 4 € retenidos, hasta los 18 € brutos.'),

    learn('Dos fechas, dos cantidades',
     'Recibes 0,40 € por acción en abril y 0,60 € en octubre. En abril tenías diez acciones con derecho al pago. Para octubre habías vendido cuatro.\n\nMultiplica por separado cada pago por las acciones que daban derecho en su fecha. Si aplicas el dividendo de todo el año a las seis acciones finales, dejas fuera parte del primer cobro.',
     'Reconstruye cada reparto con sus propias unidades antes de sumar los ingresos.',
     table(['Reparto','Acciones','Cobro'],[['Abril','10','4 €'],['Octubre','6','3,60 €'],['Total','Dos pagos','7,60 €']])),
    task('Comprueba los dos cobros','Tienes derecho a 0,50 € por cada una de ocho acciones en marzo y de doce en septiembre.',
     {kind:'truth',instruction:'Evalúa las dos conclusiones.',rows:[
      row('En septiembre cobras 2 € más que en marzo.',['Verdadero','Falso'],0),
      row('El cobro bruto conjunto es de 12 €.',['Verdadero','Falso'],1)]},
     'La cantidad de acciones cambia entre marzo y septiembre.',
     'Recibes 8 × 0,50 = 4 € en marzo y 12 × 0,50 = 6 € en septiembre. El total bruto es 10 €. Con doce acciones en ambas fechas sí serían 12 €.')
   ]
  },
  {
   id:463,title:'Vender solo una parte',
   summary:'¿Cómo puedes cerrar una venta con beneficios y seguir perdiendo dinero en el conjunto? Sigue por separado las acciones vendidas y las que conservas.',
   takeaway:'Asigna cada euro de coste una vez entre las acciones vendidas y las que conservas.',
   steps:[
    learn('El dinero que recuperas al vender',
     'Vendes por 36 € tres acciones que te costaron 30 €. Recibes 36 € en efectivo y de ellos solo 6 € son ganancia.\n\nLlamamos **resultado realizado** a la diferencia que queda fijada con la venta. Si vendieras las tres por 27 €, habrías realizado una pérdida de 3 €. De momento dejamos fuera los gastos.',
     'Resta al importe de la venta el coste de las acciones vendidas.'),
    task('Corrige el titular de la venta','Compraste seis acciones a 8 € y las has vendido todas por 60 € en total, sin gastos.',
     {kind:'repair',instruction:'Sustituye la cantidad equivocada.',rows:[
      {...row('Mi ganancia realizada es de 60 €.',['48 €','12 €','52 €'],1),wrongWord:'60 €'}]},
     'Identifica cuánto de lo cobrado ya habías puesto tú.',
     'De los 60 € recuperas 48 € invertidos. La diferencia de 12 € es la ganancia realizada.'),

    learn('Reparte el coste entre dos grupos',
     'Si vendes parte de tus acciones, solo una parte del coste corresponde a la venta. Para practicar usaremos el coste medio por acción, una forma de seguir la inversión al margen de las reglas fiscales.\n\nCompraste diez por 80 € en total. Si vendes tres, les asignas 24 € de coste. Los otros 56 € siguen ligados a las siete que conservas.',
     'La parte de coste que queda permite medir después el resultado de las acciones conservadas.',
     table(['Acciones','Coste medio','Coste asignado'],[['3 vendidas','8 €','24 €'],['7 restantes','8 €','56 €']])),
    number('¿Cuánto coste queda en la posición?','Pagaste 36 € por tres acciones y 24 € por otras dos iguales. Vendes una. Usa el coste medio, sin gastos.',
     48,'€','Primero calcula el coste medio de las cinco. Después cuenta las que quedan.',
     'Las cinco costaron 60 €, a 12 € de media. Las cuatro que conservas llevan asociados 48 €.'),

    learn('Vender ganando y acabar perdiendo',
     'Lo que sigues teniendo puede valer más o menos que su coste. Esa diferencia es tu **resultado pendiente** y puede cambiar mañana.\n\nVendiste una parte ganando 5 €. Del resto, que te costó 50 €, hoy solo quedan 42 € de valor. En conjunto llevas 5 − 8 = −3 € por precio, pese a haber vendido con ganancia.',
     'Suma con su signo el resultado realizado y el pendiente para ver el efecto total del precio.'),
    task('Completa las dos partes del resultado','Compraste diez a 6 € y vendes cuatro a 5 €. Cada acción restante vale 8 €.',
     {kind:'table',instruction:'Elige el resultado de cada grupo.',columnLabels:['Parte','Resultado'],rows:[
      row('Venta de cuatro',['−4 €','−10 €','+20 €'],0),
      row('Las seis restantes',['+48 €','+8 €','+12 €'],2)]},
     'Las vendidas perdieron 1 € cada una. ¿Qué ocurre con las que quedan?',
     'Realizas una pérdida de 4 € y mantienes una ganancia pendiente de 12 €. El conjunto gana 8 €.',{calculator:true}),

    learn('Dos formas de repartir el coste',
     'Compraste una acción a 8 € y otra a 12 €. Vendes una a 11 € y la otra sigue valiendo 11 €.\n\nEn tu hoja de cálculo puedes probar distintos repartos del coste. La parte realizada cambia, pero lo vendido y lo que conservas siguen sumando 22 €, frente a 20 € pagados.',
     'Repartir el mismo coste de otra forma cambia las partes del resultado, manteniendo el total antes de impuestos.',
     table(['Coste asignado','Realizado','Pendiente'],[['8 €','+3 €','−1 €'],['12 €','−1 €','+3 €'],['Media de 10 €','+1 €','+1 €']])),
    task('Elige dos pares de resultados posibles','Dos acciones costaron 16 €. Vendes una por 9 € y conservas otra valorada en 10 €.',
     {kind:'grid',instruction:'Toca dos repartos compatibles.',options:['+1 € y +2 €','−1 € y +2 €','+4 € y −1 €','+3 € y +3 €'],answers:[0,2]},
     'Los dos resultados tienen que sumar lo que has ganado en conjunto.',
     'Ahora tienes 19 € entre venta y posición. Frente a 16 €, ganas 3 €. Tanto 1 + 2 como 4 − 1 suman 3 €.')
   ]
  },
  {
   id:464,title:'El dinero que pones y el que retiras',
   summary:'Un saldo mayor puede esconder una pérdida. Separa tus transferencias de lo que ha generado la inversión.',
   takeaway:'Al cambio de saldo total réstale las aportaciones y súmale las retiradas.',
   steps:[
    learn('Qué forma parte de la cuenta',
     'Imagina que usas 70 € de una cuenta de 100 € para comprar acciones. Te quedan 30 € en **efectivo**, el dinero sin invertir.\n\nCuando haces la compra cambias el reparto entre acciones y efectivo. Si el precio se mantiene y no hay gastos, el valor de la cuenta sigue siendo de 100 €.',
     'Cuenta a la vez el efectivo y el valor de las acciones que conservas.',
     table(['Cuenta','Antes','Después'],[['Efectivo','100 €','30 €'],['Acciones','0 €','70 €'],['Total','100 €','100 €']])),
    link('Recupera los datos borrados','El extracto ha perdido una casilla por cuenta. Une cada línea con el valor que falta.',
     [['90 € en acciones y 30 € en efectivo','120 €'],['110 € en total y 50 € en efectivo','60 €'],['150 € en total y 150 € en acciones','0 €']],
     'Si ya tienes el total, resta el componente conocido para hallar el otro.',
     'Las dos partes suman 120 € en la primera. En la segunda, 110 − 50 = 60 € en acciones. La tercera está invertida por completo.'),

    learn('Seguir el origen de cada ingreso',
     'Mover dinero de tu cuenta corriente a la cuenta de inversión es hacer una **aportación**. Sacarlo en sentido contrario es una retirada.\n\nPuedes ver tres ingresos iguales en efectivo y que solo uno sea una aportación. Mira si procede de tu banco, de una venta o de un pago de la empresa.',
     'Importa averiguar de dónde sale el dinero que llega a la cuenta.'),
    task('Clasifica cada movimiento','Usa como frontera tu cuenta de inversión. El banco donde cobras la nómina queda fuera.',
     {kind:'classify',instruction:'Elige una categoría por tarjeta.',rows:[
      row('Cobro por venta de acciones',['Aportación','Retirada','Otro'],2),
      row('Transferencia desde tu cuenta corriente',['Aportación','Retirada','Otro'],0),
      row('Envío al banco para pagar el alquiler',['Aportación','Retirada','Otro'],1)]},
     'Solo dos movimientos cruzan la frontera entre tus dos cuentas.',
     'Al vender, las acciones se convierten en efectivo dentro de la cuenta. La transferencia entra desde fuera y el alquiler sale.'),

    learn('Una cuenta que crece mientras pierdes',
     'Empiezas con 400 €, añades 100 € y acabas con 480 €. La pantalla muestra 80 € más, pero tú has puesto 100 €. El resultado es una pérdida de 20 €.\n\nCon una retirada sucede al revés. Si has retirado dinero, súmalo al saldo final para incluir lo que ya te llevaste antes de hacer la comparación.',
     'El resultado en euros es el saldo final más lo retirado, menos el saldo inicial y lo aportado.'),
    number('¿Qué resultado tuvo la inversión?','Empiezas con 300 €, aportas 90 €, retiras 40 € y terminas con 335 €. Escribe el resultado con su signo.',
     -15,'€','Compara lo que queda y lo que te llevaste con todo lo que pusiste.',
     'Conservas 335 € y retiraste 40 €. Esos 375 € quedan 15 € por debajo de los 390 € iniciales y aportados.'),

    learn('El movimiento que falta',
     'Tu informe muestra el saldo inicial y el final, pero se ha perdido una página de movimientos. Con dos saldos puedes saber cuánto creció la cuenta. Para saber cuánto ganaste te falta conocer las entradas y salidas de dinero propio.\n\nSi otra fuente fiable ya da el resultado, puedes usarlo para reconstruir cuánto dinero neto transferiste.',
     'Los saldos por sí solos dejan abierta más de una explicación.'),
    task('¿Qué pregunta resuelve el descuadre?','La cuenta pasó de 500 € a 590 €. El informe atribuye 30 € a la inversión.',
     {kind:'reverse',instruction:'Elige la pregunta que comprueba el informe.',response:'Los otros 60 € tendrían que proceder de mis transferencias.',options:[
      '¿Qué parte del saldo actual está en acciones?','¿Aporté 60 € más de lo que retiré?','¿Cuánto cobré al vender acciones?'],answer:1},
     'Busca el origen de la diferencia entre el crecimiento y la ganancia.',
     'De los 90 € de aumento, solo 30 € son resultado. Las aportaciones menos las retiradas deben explicar los otros 60 €.')
   ]
  },
  {
   id:465,title:'Tu rentabilidad por cada cien euros',
   summary:'Compara inversiones de distinto tamaño durante un mismo periodo, incluyendo tanto el cambio del precio como los cobros.',
   takeaway:'La rentabilidad total relaciona la ganancia o pérdida completa con el dinero inicial.',
   steps:[
    learn('Dos caminos hacia el mismo resultado',
     'Una acción que compraste a 10 € puede acabar a 11 € sin haberte pagado nada. Otra, también de 10 €, puede terminar a 9 € tras pagarte 2 € en efectivo.\n\nEn ambos casos ganas 1 €. Para calcular el **resultado total**, suma al cambio de valor los cobros que hayas recibido aparte. Aquí dejamos fuera gastos e impuestos.',
     'El cambio de precio explica solo una parte del resultado si hubo cobros.',
     {...table(['Inversión','Cambio de precio','Cobros'],[['A','+1 €','0 €'],['B','−1 €','2 €']]),
      sourceLabel:'Ver el ejemplo de la CNMV',sources:[source('CNMV · La rentabilidad de la acción','https://www.cnmv.es/Portal/Inversor/Acciones-Rentabilidad?lang=es','Cambio de precio y dividendos')]}),
    task('Ordena de menor a mayor ganancia','Pagaste 20 € por cada acción. Ordena el resultado total con los cobros indicados, sin gastos.',
     {kind:'sort',instruction:'Coloca el peor resultado arriba.',items:['Acaba a 19 € y paga 4 €','Acaba a 18 € y paga 1 €','Acaba a 21 € y paga 0 €'],answer:[1,2,0]},
     'Suma al precio final lo que recibes aparte antes de comparar.',
     'Acabas con 19 €, 21 € y 23 € respectivamente en el orden correcto. Los resultados son −1 €, +1 € y +3 €.'),

    learn('Una unidad para comparar',
     'La **rentabilidad en porcentaje** expresa cuánto has ganado o perdido por cada 100 € iniciales. Sin aportaciones ni retiradas durante el periodo, divide el resultado entre el capital de partida y multiplica por 100.\n\nSi ganas 12 € sobre 80 €, calculas 12 ÷ 80 × 100 = 15 %. Es el equivalente a ganar 15 € por cada 100 €.',
     'Divide el resultado por el dinero de partida, respetando el signo del resultado.'),
    number('Calcula tu rentabilidad total','Inviertes 200 €. Tus acciones acaban valiendo 190 € y has cobrado 16 € aparte. Sin gastos ni otras operaciones.',
     3,'%','Calcula primero el resultado en euros. Después exprésalo por cada cien.',
     'El precio resta 10 € y cobras 16 €. Ganas 6 € sobre 200 €, una rentabilidad del 3 %.'),

    learn('Dos maneras de ganar más',
     'En el mismo año ganas 50 € sobre 1.000 € en una inversión y 20 € sobre 200 € en otra. La primera te dio más dinero y la segunda más por cada euro invertido.\n\nCuando alguien afirma «he ganado más», pregunta qué compara. El orden puede cambiar al pasar de euros a porcentaje.',
     'El beneficio en euros y el porcentaje responden a preguntas distintas.',
     table(['Capital','Ganancia','Rentabilidad'],[['1.000 €','50 €','5 %'],['200 €','20 €','10 %']])),
    pick('¿Qué inversión rindió más en porcentaje?','Las tres inversiones duraron lo mismo y las ganancias ya incluyen los cobros.',
     ['21 € sobre 300 €','16 € sobre 200 €','30 € sobre 500 €'],1,
     'Divide cada ganancia entre su propio capital inicial.',
     'Obtienes respectivamente un 7 %, un 8 % y un 6 %. Ganas más euros con la tercera inversión y más por cada cien con la segunda.',{calculator:true}),

    learn('La parte que procede de los cobros',
     'Compras a 40 €, cobras 2 € y acabas a 36 €. Sobre el precio inicial, el pago aporta un 5 % y el precio resta un 10 %. Pierdes un 5 %.\n\nUna ficha que divida esos 2 € entre los 36 € de hoy mostrará un 5,56 % de rentabilidad por dividendo. Ha cambiado la base.',
     'Solo se pueden sumar las dos contribuciones si se calculan sobre la misma base.'),
    task('Separa las dos contribuciones','Pagaste 50 € por acción, cobraste 3 € y el precio terminó en 45 €. Usa la base inicial.',
     {kind:'diagram',instruction:'Calcula cada porcentaje.',rows:[
      row('Efecto del precio',['−5 %','−10 %','−11,11 %'],1),
      row('Efecto del cobro',['+6,67 %','+3 %','+6 %'],2),
      row('Rentabilidad total',['−4 %','−7 %','+16 %'],0)]},
     'Usa 50 € como denominador en ambas divisiones.',
     'Sobre 50 €, perder 5 € resta un 10 % y recibir 3 € aporta un 6 %. El saldo es −2 €, un −4 %.',{calculator:true})
   ]
  },
  {
   id:466,title:'El precio al que sales sin perder',
   summary:'Partiendo de las cantidades que ya has pagado y cobrado, averigua qué importe de venta dejaría tu resultado en cero.',
   takeaway:'En el punto de equilibrio, la venta y los cobros cubren la inversión y todos los gastos.',
   steps:[
    learn('Una cifra antes o después de gastos',
     'Una **comisión** es lo que te cobran por un servicio, como tramitar una compraventa. La compra te cuesta el precio de las acciones más ese gasto. De la venta recibes el importe menos el gasto de vender.\n\nCuando el justificante ya muestra el cargo o abono final, la comisión puede estar incluida. Compruébalo antes de restarla.',
     'Usa el dinero que realmente sale o entra y cuenta cada gasto una sola vez.',
     table(['Operación','Importe','En cuenta'],[['Compra con 2 € de gasto','60 €','−62 €'],['Venta con 1 € de gasto','70 €','+69 €']])),
    task('Elige los dos apuntes bancarios','Compras por 80 € más 3 € de gastos. Después recibes 95 € por vender, ya descontados 2 €.',
     {kind:'all',instruction:'Marca los dos movimientos correctos.',options:['Cargo de 80 €','Abono de 95 €','Cargo de 83 €','Abono de 93 €'],answers:[1,2]},
     'Busca qué importe viene con los gastos ya descontados.',
     'Los 3 € de compra se añaden a los 80 €. Los 95 € de la venta ya son el abono final.'),

    learn('Trabajar hacia atrás',
     'El **punto de equilibrio** es el precio al que la operación completa te deja con cero euros de ganancia o pérdida. Para hallarlo, empieza por cuánto tendrías que recuperar en total.\n\nSi comprar diez acciones te costó 102 € con gastos y venderlas costará 3 €, la venta deberá sumar 105 € antes del gasto. Eso exige 10,50 € por acción.',
     'Divide lo que necesitas obtener de la venta entre las unidades que venderás.'),
    task('Fija el precio de equilibrio','Compraste cinco acciones a 8 € y pagaste 2 € adicionales. Vender el lote cuesta 3 €. Sin otros cobros ni gastos.',
     {kind:'slider',instruction:'Ajusta el precio por acción.',min:6,max:12,step:0.5,initial:7,answer:9,tolerance:0.001,unit:'€'},
     '¿Cuánto debe sumar la venta antes de pagar los últimos 3 €?',
     'Hace falta recuperar 40 + 2 + 3 = 45 € con cinco acciones. A 9 € cada una, quedas en equilibrio.',{calculator:true}),

    learn('Una parte ya ha vuelto a tu cuenta',
     'Pagaste 100 € en total por cuatro acciones. Luego recibiste 8 € en dividendos y los guardaste en efectivo. Ya solo necesitas recuperar 92 € al vender, después de gastos.\n\nSi vender cuesta 4 €, necesitas una venta de 96 €. El equilibrio está en 96 ÷ 4 = 24 € por acción, por debajo de lo que pagaste por cada una.',
     'Los cobros anteriores reducen lo que necesitas recuperar al vender.',
     flow('Coste total de compra','Resta cobros recibidos aparte','Añade el gasto de vender','Divide entre acciones vendidas')),
    number('¿Cuánto necesitas por acción?','Las ocho acciones te costaron 124 € en total. Conservas 16 € cobrados aparte. Venderlas todas cuesta 4 €. Ignora impuestos.',
     14,'€','El cobro previo y el gasto futuro actúan en sentidos opuestos.',
     'Debes obtener 124 − 16 + 4 = 112 € antes de pagar la venta. Al dividir entre ocho salen 14 € por acción.'),

    learn('El margen que queda para gastos',
     'También puedes empezar por un precio de venta dado. Si te ofrecen 110 € por algo que te costó 104 € en total, quedan 6 € para cubrir el gasto de vender.\n\nEse límite describe tus cuentas. Quien te compre las acciones puede ofrecerte un precio muy distinto, porque desconoce lo que pagaste o le resulta indiferente.',
     'El precio de equilibrio es personal y carece de poder para fijar el precio futuro.'),
    pick('¿Qué lote cubre 5 € de gastos de venta?','Puedes vender dos lotes por 90 € cada uno. Conservas los cobros en efectivo. Evalúa cada venta por separado.',
     ['Solo la del lote A','Ambas','Solo la del lote B'],2,
     'Calcula el margen de cada lote antes de pagar la venta.',
     'El lote A tiene 90 + 2 − 88 = 4 € de margen. El B tiene 90 + 9 − 93 = 6 €, suficiente para cubrir 5 €.',
     {...table(['Lote','Coste total','Cobros'],[['A','88 €','2 €'],['B','93 €','9 €']]),calculator:true})
   ]
  },
  {
   id:467,title:'Cómo detectar una ganancia duplicada',
   summary:'Aprende a comprobar si un informe ya incluye los pagos recibidos y qué ocurre cuando vuelves a invertirlos.',
   takeaway:'Sigue el destino de cada cobro antes de añadirlo al resultado.',
   steps:[
    learn('Tres sitios donde buscar el mismo euro',
     'Una empresa te paga 6 €. El justificante confirma el pago, el historial recoge el ingreso y el saldo en efectivo ya incorpora esos 6 €.\n\nSon tres rastros de una misma operación. Para valorar tu cuenta, parte de lo que contiene ahora. Usa el historial para explicar cómo has llegado ahí.',
     'Los justificantes y el historial sirven para explicar las cifras del saldo actual.'),
    task('¿Qué línea sobra en la suma?','Tu efectivo de 35 € incluye el último dividendo. Solo tienes acciones y efectivo.',
     {kind:'intruder',instruction:'Descarta la línea duplicada.',options:['Valor de las acciones, 240 €','Efectivo actual, 35 €','Dividendo ya abonado, 5 €'],answer:2},
     '¿Qué importe ya está dentro de otra partida?',
     'El total es 240 + 35 = 275 €. Añadir el dividendo de nuevo inflaría el saldo hasta 280 €.'),

    learn('Seguir el cobro después de reinvertir',
     '**Reinvertir** consiste en usar lo cobrado para comprar más acciones. Si recibes 23 € y compras dos acciones a 10 €, el cobro acaba repartido entre dos acciones nuevas y 3 € en efectivo.\n\nLas dos acciones se valorarán al precio que tengan después. Los 23 € originales ya cambiaron de forma.',
     'El dinero reinvertido pasa a formar parte del valor de las nuevas acciones.',
     table(['Destino de 23 €','Importe al comprar'],[['Dos acciones','20 €'],['Efectivo sobrante','3 €']])),
    task('Localiza el dinero reinvertido','Cobras 18 € y compras dos acciones a 8 €. Guardas el resto. Hoy valen 9 € cada una.',
     {kind:'table',instruction:'Completa el valor actual.',columnLabels:['Destino','Valor de hoy'],rows:[
      row('Acciones nuevas',['16 €','18 €','20 €'],1),
      row('Efectivo sobrante',['0 €','1 €','2 €'],2)]},
     'Separa el sobrante del día de compra y el valor actual de las dos acciones.',
     'Quedaron 2 € tras gastar 16 €. Las acciones valen hoy 18 €. Esa parte de la cuenta suma ahora 20 €.'),

    learn('Qué incluye el gráfico',
     'Un gráfico de **rentabilidad total** puede incorporar los dividendos suponiendo que se reinvierten. Un gráfico de precio puede omitirlos. Lee la descripción que acompaña a cada serie de datos.\n\nSi la ficha solo dice «ajustado», comprueba qué ajustes se han hecho. Puede referirse a otros cambios.',
     'La descripción de la serie indica si ya recoge el efecto de los dividendos.',
     {sourceLabel:'Ver dos series con distinto tratamiento',sources:[source('BME · Estadísticas de bolsa','https://www.bolsasymercados.es/es/bme-exchange/mercados-y-cotizaciones/estadisticas.html','Comparación del IBEX 35 con y sin dividendos')]}),
    task('¿Qué incluye cada informe?','Decide si cada gráfico incorpora dividendos a partir de su descripción.',
     {kind:'classify',instruction:'Clasifica las tres notas.',rows:[
      row('Solo variación del precio sin cobros',['Sí','No','Falta saberlo'],1),
      row('Datos ajustados',['Sí','No','Falta saberlo'],2),
      row('Supone que reinviertes lo cobrado',['Sí','No','Falta saberlo'],0)]},
     'Busca una referencia expresa a los cobros o a su ausencia.',
     'La tercera serie incluye los pagos al reinvertirlos. La primera los excluye y la segunda deja el ajuste sin especificar.'),

    learn('Por qué tu cifra puede ser distinta',
     'Tú conservas un dividendo de 10 € en efectivo. El gráfico supone que con ese dinero compras otra acción a 10 €. Si después vale 7 €, el gráfico recoge una pérdida de 3 € sobre esa compra que tú nunca hiciste.\n\nPara comparar las dos cifras, sigue por separado el recorrido del dinero a partir del pago.',
     'Conservar el efectivo y reinvertirlo pueden producir resultados distintos sobre la misma acción.'),
    task('Marca las dos diferencias correctas','Guardas 12 €. El informe simula comprar tres acciones a 4 € que hoy valen 5 € cada una.',
     {kind:'all',instruction:'Marca dos afirmaciones.',options:['La simulación da 3 € más por reinvertir','Tú conservas los 12 € líquidos','El informe debe añadir otros 12 €','Tienes las tres acciones adicionales'],answers:[0,1]},
     'Aísla lo que ha ocurrido con los 12 € en cada recorrido.',
     'Las tres acciones del informe suman 15 €. Tú sigues teniendo los 12 € en efectivo. La diferencia es de 3 €.')
   ]
  },
  {
   id:468,title:'¿Desde la compra o desde enero?',
   summary:'El mismo extracto puede mostrar una pérdida este año y una ganancia desde que invertiste. Averigua qué fecha explica cada cifra.',
   takeaway:'Solo pertenecen al periodo los cambios y cobros que le corresponden.',
   steps:[
    learn('Dos fechas, dos resultados',
     'Compraste a 10 € hace dos años. Al empezar este año la acción ya valía 15 € y hoy vale 13 €. Sigues ganando 3 € desde que compraste, pero este año pierdes 2 € por acción.\n\nPara medir un periodo usa lo que valía la inversión al comenzar ese periodo. Así dejas fuera lo que ya habías ganado antes.',
     'Marca en el calendario el principio y el final de la comparación.',
     table(['Fecha','Por acción'],[['Compra','10 €'],['Inicio de año','15 €'],['Hoy','13 €']])),
    task('¿Qué pregunta contesta el informe?','Pagaste 24 €. La acción empezó enero a 18 € y cerró junio a 21 €. Sin otros movimientos.',
     {kind:'reverse',instruction:'Elige la pregunta adecuada.',response:'He ganado 3 € por acción.',options:[
      '¿Qué gané de enero a junio?','¿Qué gané desde que compré hasta junio?','¿Qué gané desde la compra hasta enero?'],answer:0},
     'Localiza el único tramo en que el valor final supera al inicial.',
     'De enero a junio pasó de 18 € a 21 €. Desde la compra a 24 € aún acumulas una pérdida de 3 € por acción.'),

    learn('Lo que ya te pertenecía al empezar',
     'En diciembre se separa el derecho a cobrar 2 € por acción. El dinero llega en enero. Si al cierre de diciembre ya habías sumado esos 2 € pendientes al valor de tu inversión, al cobrarlos en enero solo cambia dónde aparecen.\n\nSi mezclas fechas de abono con derechos que ya habías contabilizado, puedes atribuir la ganancia al mes equivocado.',
     'Respeta el mismo criterio para los derechos de cobro al principio y al final.'),
    task('Completa el cambio de mes','Cierras marzo con derecho a 7 € ya incluido en el saldo. El 3 de abril recibes el dinero.',
     {kind:'diagram',instruction:'Sigue el derecho al cobrar.',rows:[
      row('Derecho pendiente tras cobrar',['7 €','0 €'],1),
      row('Cambio del efectivo el día 3',['+7 €','0 €'],0),
      row('Cambio del total por ese abono',['+7 €','0 €'],1)]},
     'Piensa qué ocurre con un derecho de cobro cuando por fin te pagan.',
     'En abril entran 7 € en efectivo y desaparece un derecho valorado en 7 €. El abono por sí solo deja el total igual.'),

    learn('Una compra a mitad del recorrido',
     'En enero tienes una acción de 20 €. En marzo, cuando vale 25 €, compras otra al mismo precio. En junio las dos valen 28 € cada una.\n\nSolo una disfrutó de los primeros 5 € de subida. Las dos participaron en los 3 € siguientes. Tu ganancia es 5 + 2 × 3 = 11 €. Aplicar toda la subida a las dos daría 16 €.',
     'Si cambia el número de acciones, mide cada tramo con las que tenías entonces.',
     table(['Tramo','Acciones','Efecto'],[['Enero a marzo','1','+5 €'],['Marzo a junio','2','+6 €']])),
    pick('¿Cuándo compraste las otras tres?','Empiezas con una acción. Compras tres más al cerrar un mes. Ganas 18 € entre enero y marzo, sin gastos.',
     ['Al cierre de febrero','Al cierre de enero','Al cierre de marzo'],1,
     'La primera acción gana 9 €. Las nuevas aportan entre las tres los otros 9 €.',
     'Cada acción nueva tuvo que ganar 3 €. Solo comprando al cerrar enero participas en los 2 € de febrero y el euro de marzo.',
     {...table(['Mes','Subida por acción'],[['Enero','6 €'],['Febrero','2 €'],['Marzo','1 €']]),calculator:true}),

    learn('Cuándo entró el dinero',
     'Dos cuentas empiezan con 100 € invertidos, reciben otros 100 € y terminan con 220 €. Ambas ganan 20 €. Una invirtió el ingreso justo antes de la única subida. La otra lo recibió después.\n\nCon 200 € invertidos, la subida fue del 10 %. Con 100 €, fue del 20 %. La fecha del ingreso cambia la lectura de la rentabilidad.',
     'Con aportaciones intermedias, conocer las fechas puede cambiar la interpretación de la rentabilidad.',
     table(['Ingreso','Capital durante la subida','Ganancia'],[['Antes','200 €','20 €'],['Después','100 €','20 €']])),
    pick('¿Qué dato pedirías para comparar?','Dos cuentas ganan 12 €. Empezaron con 60 € y recibieron otros 60 € el día del único cambio.',
     ['El saldo final después de las aportaciones','Cuánto dinero se ingresó en total','Si los 60 € se invirtieron antes del cambio'],2,
     'Identifica cuánto dinero participó realmente en el movimiento.',
     'Los 12 € representan un 20 % sobre 60 € o un 10 % sobre 120 €. Saber cuándo se invirtió el ingreso permite distinguirlos.')
   ]
  },
  {
   id:469,title:'Caso práctico: las cuentas de Bruma',
   summary:'Revisa tus justificantes. Has vendido parte de tus acciones y sospechas que el informe te atribuye una ganancia excesiva.',
   takeaway:'Compara el resultado de los movimientos con el cambio del saldo y localiza cualquier diferencia.',
   steps:[
    learn('Tu primera compra de Bruma',
     'Estrenas tu cuenta con 200 € y compras doce acciones de la editorial ficticia Bruma a 10 € cada una. La compra lleva 2 € de gastos. Dejas el resto en efectivo.\n\nTu aplicación muestra varias cifras y quieres comprobarlas sin depender del resumen automático. Empieza por reconstruir lo que había en la cuenta al acabar la compra.',
     'Fija el saldo de partida y registra cada movimiento con su signo.',
     table(['Día 1','Operación'],[['Ingreso inicial','200 €'],['Compra','12 acciones a 10 €'],['Gasto de compra','2 €']])),
    task('Reconstruye el cierre del día 1','Partes de 200 €. Las doce acciones de Bruma siguen a 10 € y has pagado 2 € de gastos.',
     {kind:'table',instruction:'Completa el primer cierre.',columnLabels:['Concepto','Importe'],rows:[
      row('Efectivo restante',['80 €','78 €','82 €'],1),
      row('Valor de las acciones',['120 €','122 €','118 €'],0),
      row('Total de la cuenta',['200 €','196 €','198 €'],2)]},
     'El gasto reduce el efectivo sin aumentar el precio de las acciones.',
     'Conservas 78 € en efectivo y acciones por 120 €. Del ingreso de 200 € solo han salido de la cuenta los 2 € de gasto.'),

    learn('Dos documentos que parecen chocar',
     'El día 8 Bruma empieza a negociarse sin derecho al próximo dividendo. El día 9 vendes cinco acciones a 11 € y te cobran 1 € por la venta. El día 12 llega el dividendo de 0,50 € por acción.\n\nEl recibo del día 12 menciona más acciones de las que quedan en la cuenta. Para comprobarlo, recuperas el calendario.',
     'Comprueba las acciones en la fecha que da derecho al reparto.',
     table(['Día','Suceso'],[['7','Conservas 12 acciones'],['8','Fecha exdividendo'],['9','Vendes 5 a 11 €'],['12','Pago de 0,50 € por acción']])),
    pick('¿Qué abono encaja con las fechas?','Tenías doce acciones al separarse el derecho. Vendiste cinco antes del pago de 0,50 € por acción, sin retención.',
     ['3,50 € por las siete que quedan','2,50 € por las cinco vendidas','6 € por las doce del día 7'],2,
     'La venta fue posterior a la fecha exdividendo.',
     'Las doce acciones ya daban derecho al pago. Aunque conservas siete cuando llega el dinero, recibes 12 × 0,50 = 6 €.'),

    learn('Un ingreso que falta en el historial',
     'En tu extracto se ha borrado el importe de una transferencia desde tu banco. Después de la compra quedaban 78 € en efectivo. Con la venta entraron 54 € ya descontado el gasto, y con el dividendo otros 6 €.\n\nEl efectivo final asciende a 158 €. Solo falta identificar cuánto procede de esa transferencia.',
     'Contrasta los ingresos identificados con el efectivo final para reconstruir el apunte que falta.'),
    number('¿Cuánto añadiste desde el banco?','El efectivo pasó de 78 € a 158 €. Solo entraron 54 € netos de la venta, 6 € del dividendo y la transferencia.',
     20,'€','Suma los importes conocidos y busca qué falta hasta el saldo final.',
     'Sin la transferencia tendría 78 + 54 + 6 = 138 €. Para llegar a 158 € tuvo que aportar otros 20 €.'),

    learn('La aplicación anuncia una ganancia',
     'Al cierre, cada acción de Bruma vale 9 €. Conservas siete y tienes 158 € en efectivo. El resumen automático muestra «Has ganado 7 €». Tus dos ingresos bancarios fueron de 200 € y 20 €.\n\nCompara esa cifra con la diferencia entre lo que tienes y lo que aportaste. ¿Qué línea del informe explica el descuadre?',
     'Una diferencia idéntica al dividendo puede señalar que se ha contado dos veces.'),
    task('Marca las dos correcciones','El informe da 7 € de ganancia. Dejaste el dividendo en la cuenta. Revisa la suma.',
     {kind:'all',instruction:'Señala dos conclusiones válidas.',options:['Sumar los 6 € otra vez','Quitar la línea separada del dividendo','Informar de una pérdida de 5 €','Corregir la ganancia a 1 €'],answers:[1,3]},
     'Contrasta el valor de las dos partes de la cuenta con los ingresos bancarios.',
     'Tienes 158 + 63 = 221 € frente a 220 € aportados. El informe duplicó los 6 € ya cobrados y elevó de 1 € a 7 € tu ganancia.',
     table(['Resumen automático','Importe'],[['7 acciones a 9 €','63 €'],['Efectivo final','158 €'],['Dividendo','6 €'],['Aportaciones','−220 €']]))
   ]
  }
 ],
 exam:[
  {
   reviewLesson:460,type:'match',title:'¿Cuántas acciones hay en cada cuenta?',
   body:'Mantienes tres posiciones. Relaciona el cambio por acción y el resultado del conjunto con la cantidad de acciones.',
   pairs:pairs([['Pierde 0,25 € por acción y 5 € en total','20 acciones'],['Gana 2 € por acción y 6 € en total','3 acciones'],['Gana 0,50 € por acción y 4 € en total','8 acciones']]),
   explanation:'Divide cada cambio total entre el cambio por acción. Obtienes 5 ÷ 0,25 = 20, 6 ÷ 2 = 3 y 4 ÷ 0,50 = 8.'
  },
  {
   reviewLesson:461,type:'numeric',title:'¿Qué pérdida oculta la media simple?',
   body:'Compraste seis acciones a 14 € y dos a 6 €. Tu hoja usa una media simple de 10 € y dice que estás en equilibrio al precio actual de 10 €. ¿Cuántos euros pierdes realmente? Escribe la pérdida sin signo.',
   answer:16,unit:'€',tolerance:0,
   explanation:'Gastaste 84 + 12 = 96 €, a 12 € por acción. Hoy tienes ocho acciones de 10 €, en total 80 €. La pérdida es de 16 €.'
  },
  {
   reviewLesson:462,type:'choice',title:'¿Qué importe te abonan?',
   body:'Conservas 30 acciones al cierre del día 5. Compras otras 10 en la fecha exdividendo, el día 6. El reparto ordinario es de 0,50 € por acción y el justificante descuenta 2 € en total.',
   options:options(['13 €','15 €','18 €']),answer:0,
   explanation:'Solo cuentan las primeras 30 acciones. Son 15 € brutos y el ingreso queda en 13 € tras el descuento.'
  },
  {
   reviewLesson:463,type:'multi',title:'Elige los dos resultados correctos',
   body:'Compraste seis acciones a 14 €. Vendes dos por 34 € en total y hoy las restantes valen 12 € cada una. Sin gastos ni dividendos.',
   options:options(['Ganancia realizada de 34 €','Ganancia realizada de 6 €','Pérdida pendiente de 8 €','Ganancia conjunta de 4 €']),answers:[1,2],
   explanation:'Las vendidas costaron 28 € y dejan 6 € de ganancia. Las otras cuatro pierden 2 € cada una, así que el conjunto pierde 2 €.'
  },
  {
   reviewLesson:464,type:'order',title:'Ordena de peor a mejor resultado',
   body:'Las tres cuentas empezaron con 100 €. Los únicos movimientos de dinero propio durante el periodo son los que se indican.',
   items:['Acaba con 80 € tras retirar 30 €','Acaba con 118 € tras aportar 25 €','Acaba con 101 € sin transferencias'],
   answer:[1,2,0],
   explanation:'Los resultados son −7 € en la cuenta con aportación, +1 € sin transferencias y +10 € en la cuenta con retirada.'
  },
  {
   reviewLesson:465,type:'numeric',title:'¿Qué rentabilidad obtuviste?',
   body:'Compras 10 acciones a 8 € y las vendes todas a 7,60 €. Mientras las tenías, recibiste en total 10 € en efectivo. Sin gastos ni impuestos.',
   answer:7.5,unit:'%',tolerance:0.001,
   explanation:'La caída resta 4 € y los cobros suman 10 €. Los 6 € de ganancia sobre 80 € iniciales representan un 7,5 %.'
  },
  {
   reviewLesson:466,type:'choice',title:'¿Con qué oferta evitas perder dinero?',
   body:'Tus cinco acciones costaron 82 € en total. Ya cobraste 4 € aparte. Una oferta descuenta el gasto de venta antes de mostrarte el ingreso y la otra lo indica por separado.',
   options:options(['Solo la de 77 € finales por el lote','Solo la de 16 € por acción menos 2 € por el lote','Ambas ofertas']),answer:1,calculator:true,
   explanation:'Necesitas recibir 78 € tras gastos. Con 77 € faltaría 1 €. La segunda ofrece 5 × 16 − 2 = 78 €, justo lo necesario.'
  },
  {
   reviewLesson:467,type:'multi',title:'¿Qué dos cálculos reproducen tu caso?',
   body:'Conservaste las acciones y guardaste todos los dividendos en efectivo. Busca tu resultado total en euros, sin gastos ni transferencias.',
   options:options(['Cambio de precio más dividendos guardados','Serie que reinvierte cada pago','Solo cambios de precio, sin los cobros','Saldo final con efectivo menos saldo inicial']),answers:[0,3],
   explanation:'Puedes sumar los cobros al cambio de precio o incluir el efectivo en el saldo final. Reinvertir los pagos supondría compras que tú nunca hiciste.'
  },
  {
   reviewLesson:468,type:'match',title:'Asigna la ganancia de cada tramo',
   body:'Compraste dos acciones a 10 €. Cuando alcanzaron 14 € compraste otra. Hoy valen 16 € cada una. Relaciona cada tramo con la ganancia de tu posición, sin cobros ni gastos.',
   pairs:pairs([['Hasta la segunda compra','8 €'],['Desde la segunda compra','6 €'],['Recorrido completo','14 €']]),
   explanation:'Hasta los 14 € ganaste 2 × 4 = 8 €. Desde entonces ganaste 3 × 2 = 6 €. Tus dos tramos aportan 14 € en conjunto.'
  },
  {
   reviewLesson:469,type:'numeric',title:'Comprueba el cierre de otra cuenta',
   body:'Ingresas 150 € y compras diez acciones a 12 €. Vendes seis a 14 € y pagas 2 € por vender. Cobras 5 € aparte y retiras 20 €. Las cuatro restantes valen 11 € cada una. ¿Cuánto has ganado en total?',
   answer:11,unit:'€',tolerance:0.001,
   explanation:'Quedan 30 + 84 − 2 + 5 − 20 = 97 € en efectivo y 44 € en acciones. Al sumar la retirada y restar lo aportado, ganas 11 €.'
  }
 ]
};
