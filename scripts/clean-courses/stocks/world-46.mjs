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
     'Imagina que repartes 120 € por igual entre dos empresas. De la primera compras dos acciones de 30 € y de la segunda, seis de 10 €.\n\nSi ambas suben 1 € por acción, ganas 2 € en la primera y 6 € en la segunda. Para comparar subidas distintas, multiplica cada una por su cantidad de acciones.',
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
     'Si las cinco acciones hubieran costado lo mismo, ¿qué precio te habría dejado el mismo gasto de 52 €? El **coste medio** es 52 ÷ 5 = 10,40 € por acción.\n\nLa media simple de 8 € y 12 € daría 10 €. Aquí no sirve porque da el mismo peso a ambos precios, aunque compraste tres acciones a 12 € y solo dos a 8 €.',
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
     'Compraste una acción a 20 € y ahora vale 10 €. Al comprar otra por 10 €, el coste medio baja a 15 €. Has pagado en total 30 € por dos acciones que hoy valen 20 €.\n\nTu pérdida sigue siendo de 10 €. Mientras no vendas, esa cifra puede cambiar. Ahora cada subida o bajada del precio afecta a dos acciones.',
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
     'Un **dividendo en efectivo** es dinero que la empresa decide repartir entre sus accionistas. El anuncio del dividendo indica cuánto corresponde a cada acción con derecho al pago.\n\nSi tienes 40 acciones con ese derecho y se reparten 0,30 € por acción, te corresponden 12 €. El siguiente dividendo dependerá de que se acuerde otro reparto.',
     'Usa las acciones que dan derecho al reparto concreto.',
     {sourceLabel:'Ver la explicación de la CNMV',sources:[source('CNMV · Derechos del accionista','https://www.cnmv.es/portal/inversor/Acciones?lang=es','El derecho a recibir dividendos')]}),
    task('¿Cuántas acciones daban derecho?','Tu justificante indica 9 € antes de descuentos. La empresa acordó distribuir 0,60 € por acción.',
     {kind:'slider',instruction:'Ajusta el número de acciones.',unit:'acciones',min:5,max:25,step:1,initial:8,answer:15,tolerance:0},
     '¿Cuántas veces cabe un pago de 60 céntimos en 9 €?',
     'Las 15 acciones daban derecho a 15 × 0,60 = 9 €. Tu número de acciones actual podría ser distinto.',{calculator:true}),

    learn('¿Desde cuándo compras sin ese dividendo?',
     'La **fecha exdividendo** es el día a partir del cual las acciones que compras ya no dan derecho a cobrar ese dividendo. Si tenías la acción al cierre anterior y la vendes ese día, el cobro sigue correspondiéndote.\n\nLa fecha exdividendo no tiene por qué coincidir con la fecha de pago del dividendo.',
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
     'Ayer, los 30 € que costaba la acción incluían el derecho a cobrar 2 €. Hoy ese derecho se separa de la acción. Si todo lo demás siguiera igual, su precio bajaría a unos 28 €.\n\nPara quien ya la tenía, los 28 € y los 2 € pendientes de cobro suman los mismos 30 €. El ajuste puede ser distinto si otras noticias afectan al precio al mismo tiempo.',
     'El ajuste teórico aísla el efecto del reparto. El precio real también recoge otros cambios.'),
    pick('¿Dónde queda el precio observado?','La acción valía 50 €. Al separarse un dividendo de 3 €, observas un precio de 48 €.',
     ['Nada, coincide con el ajuste','Está 1 € por encima del ajuste','Está 2 € por debajo del ajuste'],1,
     'Calcula primero el precio teórico de la acción sin el derecho.',
     'El ajuste aislado daría 47 €. A 48 €, la diferencia con esa referencia es favorable en 1 €.'),

    learn('Del importe bruto al ingreso',
     'El dividendo **bruto** es la cantidad que te corresponde antes de impuestos. Si te retienen una parte a cuenta de impuestos, se resta del bruto y te llega el neto.\n\nPor ejemplo, de 25 € brutos podrían descontarse 4 € y llegarte 21 €. La retención del ejemplo es ficticia. El impuesto definitivo depende de tu situación.',
     'El importe ingresado es el que queda después de la retención.',
     {...table(['Justificante','Importe'],[['Bruto','25 €'],['Retención','4 €'],['Neto ingresado','21 €']]),
      sourceLabel:'Consultar el ejemplo de retención',sources:[source('CNMV · Dividendos en efectivo','https://www.cnmv.es/DocPortal/Publicaciones/Guias/FiscalidadAccionesCotizadasEnElIRPF.pdf#page=10','Concepto de retención a cuenta en España, con importes distintos a los del ejercicio')]}),
    task('Reparte el importe bruto','De 18 € brutos llegan 14 € al banco. La única deducción es una retención ficticia.',
     {kind:'allocate',instruction:'Asigna los 18 € del justificante.',labels:['Ingreso','Retención'],budget:9,tokenUnit:'2 €',answer:[7,2]},
     'Cada ficha representa dos euros del importe bruto.',
     'Siete fichas suman los 14 € ingresados. Otras dos completan los 4 € retenidos, hasta los 18 € brutos.'),

    learn('¿Cuántas acciones tenías en cada fecha?',
     'Imagina que en abril cobras 0,40 € por cada una de tus diez acciones. En verano vendes cuatro. En octubre te corresponden 0,60 € por cada una de las seis que conservas.\n\nCobras 4 € en abril y 3,60 € en octubre. Si multiplicas el dividendo de todo el año por las seis acciones que te quedan, te faltarán los 1,60 € que recibiste por las otras cuatro.',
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
   takeaway:'Reparte lo que pagaste entre las acciones que vendes y las que conservas. Así podrás calcular ambos resultados.',
   steps:[
    learn('¿Cuánto has ganado al vender?',
     'Imagina que vendes por 36 € tres acciones que te costaron 30 €. De los 36 € que ingresas en tu cuenta, recuperas los 30 € que pagaste y ganas 6 €.\n\nLa ganancia o pérdida que queda fijada al vender se llama **resultado realizado**. Si hubieras vendido las tres por 27 €, habrías perdido 3 €. En este ejemplo no hay gastos.',
     'Resta al importe de la venta el coste de las acciones vendidas.'),
    task('Corrige el titular de la venta','Compraste seis acciones a 8 € y las has vendido todas por 60 € en total, sin gastos.',
     {kind:'repair',instruction:'Sustituye la cantidad equivocada.',rows:[
      {...row('Mi ganancia realizada es de 60 €.',['48 €','12 €','52 €'],1),wrongWord:'60 €'}]},
     'Identifica cuánto de lo cobrado ya habías puesto tú.',
     'De los 60 € recuperas 48 € invertidos. La diferencia de 12 € es la ganancia realizada.'),

    learn('El coste de las acciones que vendes',
     'Compraste diez acciones por 80 € en total. Si vendes tres, ¿cuánto de esos 80 € corresponde a las que acabas de vender?\n\nPara llevar tus propias cuentas, aquí usaremos el coste medio de 8 € por acción. Las tres que vendes costaron 24 € y las siete que conservas, 56 €. Para calcular impuestos pueden aplicarse otras reglas.',
     'La parte de coste que queda permite medir después el resultado de las acciones conservadas.',
     table(['Acciones','Coste medio','Coste asignado'],[['3 vendidas','8 €','24 €'],['7 restantes','8 €','56 €']])),
    number('¿Cuánto coste queda en la posición?','Pagaste 36 € por tres acciones y 24 € por otras dos iguales. Vendes una. Usa el coste medio, sin gastos.',
     48,'€','Primero calcula el coste medio de las cinco. Después cuenta las que quedan.',
     'Las cinco costaron 60 €, a 12 € de media. Las cuatro que conservas llevan asociados 48 €.'),

    learn('Ganas al vender y aun así pierdes dinero',
     'Imagina que has ganado 5 € al vender parte de tus acciones. Las que aún conservas te costaron 50 € y hoy valen 42 €. ¿Cómo va la inversión en conjunto?\n\nA la ganancia de 5 € tienes que restarle los 8 € que pierdes en las demás. En total pierdes 3 €. La pérdida de 8 € es tu **resultado pendiente**. Puede variar mientras conserves las acciones.',
     'Suma con su signo el resultado realizado y el pendiente para ver el efecto total del precio.'),
    task('Completa las dos partes del resultado','Compraste diez a 6 € y vendes cuatro a 5 €. Cada acción restante vale 8 €.',
     {kind:'table',instruction:'Elige el resultado de cada grupo.',columnLabels:['Parte','Resultado'],rows:[
      row('Venta de cuatro',['−4 €','−10 €','+20 €'],0),
      row('Las seis restantes',['+48 €','+8 €','+12 €'],2)]},
     'Las vendidas perdieron 1 € cada una. ¿Qué ocurre con las que quedan?',
     'Realizas una pérdida de 4 € y mantienes una ganancia pendiente de 12 €. El conjunto gana 8 €.',{calculator:true}),

    learn('¿A qué compra asignas la venta?',
     'Compraste una acción a 8 € y otra a 12 €. Vendes una por 11 € y la otra vale 11 €. ¿Has ganado 3 € o has perdido 1 € al vender?\n\nEn tu hoja de cálculo, la respuesta depende de qué compra asignes a la venta. Prueba ambas opciones. Al sumar lo vendido y lo que conservas, tienes 22 € frente a los 20 € que pagaste.',
     'Repartir el mismo coste de otra forma cambia las partes del resultado, manteniendo el total antes de impuestos.',
     table(['Coste asignado','Realizado','Pendiente'],[['8 €','+3 €','−1 €'],['12 €','−1 €','+3 €'],['Media de 10 €','+1 €','+1 €']])),
    task('Elige dos pares de resultados posibles','Dos acciones costaron 16 €. Vendes una por 9 € y conservas otra valorada en 10 €.',
     {kind:'grid',instruction:'Toca dos repartos compatibles.',options:['+1 € y +2 €','−1 € y +2 €','+4 € y −1 €','+3 € y +3 €'],answers:[0,2]},
     'Comprueba cuánto pagaste en total y cuánto suman la venta y la acción que conservas.',
     'Ahora tienes 19 € entre venta y posición. Frente a 16 €, ganas 3 €. Tanto 1 + 2 como 4 − 1 suman 3 €.')
   ]
  },
  {
   id:464,title:'El dinero que pones y el que retiras',
   summary:'Un saldo mayor puede esconder una pérdida. Separa tus transferencias de lo que ha generado la inversión.',
   takeaway:'Al cambio de saldo total réstale las aportaciones y súmale las retiradas.',
   steps:[
    learn('El saldo de tu cuenta de inversión',
     'Imagina que tienes 100 € en tu cuenta de inversión y compras acciones por 70 €. Al terminar, ves que solo te quedan 30 € en **efectivo**, el dinero que tienes disponible sin invertir.\n\n¿Has perdido 70 €? Si el precio se mantiene y no hay gastos, sigues teniendo 100 € en la cuenta. Ahora tienes 70 € en acciones y 30 € en efectivo.',
     'Cuenta a la vez el efectivo y el valor de las acciones que conservas.',
     table(['Cuenta','Antes','Después'],[['Efectivo','100 €','30 €'],['Acciones','0 €','70 €'],['Total','100 €','100 €']])),
    link('Recupera los datos borrados','El extracto ha perdido una casilla por cuenta. Une cada línea con el valor que falta.',
     [['90 € en acciones y 30 € en efectivo','120 €'],['110 € en total y 50 € en efectivo','60 €'],['150 € en total y 150 € en acciones','0 €']],
     'Si ya tienes el total, resta el componente conocido para hallar el otro.',
     'Las dos partes suman 120 € en la primera. En la segunda, 110 − 50 = 60 € en acciones. La tercera está invertida por completo.'),

    learn('Tres ingresos de 50 €',
     'Esta semana ves tres ingresos de 50 € en tu cuenta de inversión. El primero lo enviaste desde tu cuenta corriente, el segundo viene de vender acciones y el tercero es un dividendo.\n\nSolo el primero es una **aportación**. Es dinero que has añadido de tu bolsillo. Si lo transfieres de vuelta a tu cuenta corriente, haces una retirada.',
     'Importa averiguar de dónde sale el dinero que llega a la cuenta.'),
    task('Clasifica cada movimiento','Distingue el dinero que añades o retiras de las operaciones que haces dentro de tu cuenta de inversión.',
     {kind:'classify',instruction:'Elige una categoría por tarjeta.',rows:[
      row('Cobro por venta de acciones',['Aportación','Retirada','Otro'],2),
      row('Transferencia desde tu cuenta corriente',['Aportación','Retirada','Otro'],0),
      row('Envío al banco para pagar el alquiler',['Aportación','Retirada','Otro'],1)]},
     'Fíjate en qué movimientos pasan dinero de una cuenta tuya a otra.',
     'Al vender, el dinero se queda en la cuenta. El envío desde tu cuenta corriente es una aportación y la salida para pagar el alquiler es una retirada.'),

    learn('Un saldo mayor que esconde una pérdida',
     'Empiezas con 400 €, añades 100 € y acabas con 480 €. Tu saldo ha subido 80 €, pero tú has puesto 100 € más. En realidad, has perdido 20 €.\n\n¿Y si hubieras retirado dinero? Para calcular el resultado, suma al saldo final lo que ya te llevaste. Después, resta lo que tenías al principio y lo que aportaste durante el periodo.',
     'El resultado en euros es el saldo final más lo retirado, menos el saldo inicial y lo aportado.'),
    number('¿Cuánto ganaste o perdiste?','Empiezas con 300 €, aportas 90 €, retiras 40 € y terminas con 335 €. Escribe el resultado con su signo.',
     -15,'€','Compara lo que queda y lo que te llevaste con todo lo que pusiste.',
     'Entre los 335 € que te quedan y los 40 € que retiraste tienes 375 €. Pusiste 300 + 90 = 390 €. Has perdido 15 €.'),

    learn('Una página perdida del extracto',
     'Tu cuenta ha pasado de 200 € a 250 €. Falta una página del extracto y no recuerdas si hiciste alguna transferencia. ¿Puedes asegurar que ganaste 50 €?\n\nEncuentras un informe que confirma que tus inversiones ganaron 12 €. Ya puedes reconstruir el dato que falta. De los 50 € de aumento, 38 € salieron de tu bolsillo. Habías aportado 38 € más de lo que retiraste.',
     'Los saldos por sí solos dejan abierta más de una explicación.'),
    task('¿Qué pregunta resuelve el descuadre?','Tenías 500 € y ahora tienes 590 €. Según el informe, tus inversiones ganaron 30 €.',
     {kind:'reverse',instruction:'Elige la pregunta que comprueba el informe.',response:'Los otros 60 € tendrían que proceder de mis transferencias.',options:[
      '¿Qué parte del saldo actual está en acciones?','¿Aporté 60 € más de lo que retiré?','¿Cuánto cobré al vender acciones?'],answer:1},
     'Busca el origen de la diferencia entre el crecimiento y la ganancia.',
     'De los 90 € de aumento, solo 30 € son resultado. Las aportaciones menos las retiradas deben explicar los otros 60 €.')
   ]
  },
  {
   id:465,title:'Tu rentabilidad por cada cien euros',
   summary:'¿Te ha ido mejor al ganar 50 € o al ganar 20 €? Para comparar las dos inversiones, averigua cuánto pusiste en cada una.',
   takeaway:'La rentabilidad total relaciona la ganancia o pérdida completa con el dinero inicial.',
   steps:[
    learn('Dos formas de ganar un euro',
     'Imagina que compras dos acciones de empresas distintas a 10 € cada una. La primera sube a 11 €. La segunda baja a 9 €, pero te ha pagado 2 € en dividendos.\n\nCon cada una has ganado 1 €. Para calcular el **resultado total**, suma al cambio de precio los dividendos que has cobrado aparte. De momento dejamos fuera los gastos y los impuestos.',
     'Si has cobrado dividendos, inclúyelos al calcular cuánto has ganado o perdido.',
     {...table(['Inversión','Cambio de precio','Cobros'],[['A','+1 €','0 €'],['B','−1 €','2 €']]),
      sourceLabel:'Ver el ejemplo de la CNMV',sources:[source('CNMV · La rentabilidad de la acción','https://www.cnmv.es/Portal/Inversor/Acciones-Rentabilidad?lang=es','Cambio de precio y dividendos')]}),
    task('Ordena de menor a mayor ganancia','Pagaste 20 € por cada acción. Ordena el resultado total con los cobros indicados, sin gastos.',
     {kind:'sort',instruction:'Coloca el peor resultado arriba.',items:['Acaba a 19 € y paga 4 €','Acaba a 18 € y paga 1 €','Acaba a 21 € y paga 0 €'],answer:[1,2,0]},
     'Suma al precio final lo que recibes aparte antes de comparar.',
     'La que suma 18 + 1 = 19 € pierde 1 €. La de 21 € sin cobros gana 1 €. La que suma 19 + 4 = 23 € gana 3 €.'),

    learn('¿Cuánto ganas por cada 100 €?',
     'Has ganado 12 € al invertir 80 €. Para comparar tu inversión con otra de distinto tamaño, puedes expresar cuánto ganas o pierdes por cada 100 € invertidos. Eso es la **rentabilidad en porcentaje**.\n\nSi no añadiste ni retiraste dinero, divide el resultado entre el importe inicial y multiplica por 100. En tu caso, 12 ÷ 80 × 100 = 15 %.',
     'Si pierdes dinero, el porcentaje de rentabilidad será negativo.'),
    number('Calcula tu rentabilidad total','Inviertes 200 €. Tus acciones acaban valiendo 190 € y has cobrado 16 € aparte. Sin gastos ni otras operaciones.',
     3,'%','Calcula primero el resultado en euros. Después exprésalo por cada cien.',
     'Tus acciones valen 10 € menos, pero cobraste 16 €. En conjunto ganas 6 € sobre los 200 € invertidos. Eso supone un 3 %.'),

    learn('Ganar más euros o ganar más por euro',
     'Este año has ganado 50 € en una inversión de 1.000 € y 20 € en otra de 200 €. Si miras los euros que has ganado, la primera sale mejor parada.\n\nAhora compara lo que has ganado por cada 100 € invertidos. La primera te ha dado 5 € y la segunda, 10 €. Con la segunda has obtenido el doble de rentabilidad.',
     'El beneficio en euros y el porcentaje responden a preguntas distintas.',
     table(['Capital','Ganancia','Rentabilidad'],[['1.000 €','50 €','5 %'],['200 €','20 €','10 %']])),
    pick('¿Qué inversión rindió más en porcentaje?','Las tres inversiones duraron lo mismo y las ganancias ya incluyen los cobros.',
     ['21 € sobre 300 €','16 € sobre 200 €','30 € sobre 500 €'],1,
     'Divide cada ganancia entre su propio capital inicial.',
     'Obtienes respectivamente un 7 %, un 8 % y un 6 %. Ganas más euros con la tercera inversión y más por cada cien con la segunda.',{calculator:true}),

    learn('El porcentaje que ves en la ficha',
     'Compras una acción a 40 €, cobras 2 € de dividendo y la acción baja a 36 €. Sobre los 40 € iniciales, pierdes un 10 % por la caída y ganas un 5 % por el dividendo. En total pierdes un 5 %.\n\nTu aplicación muestra un 5,56 % de rentabilidad por dividendo porque divide los 2 € entre los 36 € de hoy.',
     'Solo se pueden sumar las dos contribuciones si se calculan sobre la misma base.'),
    task('¿Qué parte viene del dividendo?','Pagaste 50 € por acción, cobraste 3 € y el precio terminó en 45 €. Calcula sobre los 50 €.',
     {kind:'diagram',instruction:'Calcula cada porcentaje.',rows:[
      row('Efecto del precio',['−5 %','−10 %','−11,11 %'],1),
      row('Efecto del cobro',['+6,67 %','+3 %','+6 %'],2),
      row('Rentabilidad total',['−4 %','−7 %','+16 %'],0)]},
     'Usa 50 € como denominador en ambas divisiones.',
     'Sobre 50 €, perder 5 € resta un 10 % y recibir 3 € aporta un 6 %. En total pierdes 2 €, un 4 %.',{calculator:true})
   ]
  },
  {
   id:466,title:'El precio al que sales sin perder',
   summary:'Partiendo de las cantidades que ya has pagado y cobrado, averigua qué importe de venta dejaría tu resultado en cero.',
   takeaway:'En el punto de equilibrio, la venta y los cobros cubren la inversión y todos los gastos.',
   steps:[
    learn('Lo que pagas y lo que recibes',
     'Imagina que compras acciones por 60 € y en el banco ves un cargo de 62 €. Los 2 € de diferencia son la **comisión**, lo que te cobran por tramitar la compra.\n\nAl vender ocurre al revés. Si vendes por 70 € y te cobran 1 €, recibes 69 €. Cuando uses los 69 € del extracto para hacer tus cuentas, recuerda que ya te han descontado la comisión.',
     'Usa el dinero que realmente sale o entra y cuenta cada gasto una sola vez.',
     table(['Operación','Importe','En cuenta'],[['Compra con 2 € de gasto','60 €','−62 €'],['Venta con 1 € de gasto','70 €','+69 €']])),
    task('Elige los dos apuntes bancarios','Compras por 80 € más 3 € de gastos. Después recibes 95 € por vender, ya descontados 2 €.',
     {kind:'all',instruction:'Marca los dos movimientos correctos.',options:['Cargo de 80 €','Abono de 95 €','Cargo de 83 €','Abono de 93 €'],answers:[1,2]},
     'Busca qué importe viene con los gastos ya descontados.',
     'Los 3 € de compra se añaden a los 80 €. Los 95 € de la venta ya son el abono final.'),

    learn('El precio al que recuperas lo invertido',
     'Compraste diez acciones por 102 €, incluidos los gastos. Si las vendes por esos mismos 102 € y te cobran 3 € por vender, solo recuperarás 99 €.\n\nPara recuperar todo lo invertido necesitas venderlas por 105 €, a 10,50 € cada una. A ese precio ni ganas ni pierdes dinero. Es tu **punto de equilibrio**.',
     'Divide lo que necesitas obtener de la venta entre las unidades que venderás.'),
    task('Fija el precio de equilibrio','Compraste cinco acciones a 8 € y pagaste 2 € adicionales. Vender el lote cuesta 3 €. Sin otros cobros ni gastos.',
     {kind:'slider',instruction:'Ajusta el precio por acción.',min:6,max:12,step:0.5,initial:7,answer:9,tolerance:0.001,unit:'€'},
     '¿Cuánto debe sumar la venta antes de pagar los últimos 3 €?',
     'Hace falta recuperar 40 + 2 + 3 = 45 € con cinco acciones. A 9 € cada una, quedas en equilibrio.',{calculator:true}),

    learn('Cuando ya has cobrado dividendos',
     'Pagaste 100 € por cuatro acciones y después cobraste 8 € en dividendos. Como ya tienes esos 8 € en tu cuenta, te basta con recibir 92 € al vender para recuperar los 100 € iniciales.\n\nSi vender te cuesta 4 €, necesitas que te paguen 96 € por las cuatro acciones. Puedes vender a 24 € cada una y quedar en equilibrio aunque compraste a 25 €.',
     'Los cobros anteriores reducen lo que necesitas recuperar al vender.',
     flow('Coste total de compra','Resta cobros recibidos aparte','Añade el gasto de vender','Divide entre acciones vendidas')),
    number('¿Cuánto necesitas por acción?','Las ocho acciones te costaron 124 € en total. Conservas 16 € cobrados aparte. Venderlas todas cuesta 4 €. Ignora impuestos.',
     14,'€','Resta lo que ya cobraste y añade lo que te va a costar vender.',
     'Debes obtener 124 − 16 + 4 = 112 € antes de pagar la venta. Al dividir entre ocho salen 14 € por acción.'),

    learn('¿Cuánto puedes pagar en comisiones?',
     'Te ofrecen 110 € por unas acciones que te costaron 104 € en total. Si aceptas, tienes 6 € de margen para pagar la venta sin perder dinero. Con 7 € de comisión ya perderías 1 €.\n\nImagina que tu hermana compró el mismo número de acciones por 100 €. A ella le quedarían 10 € de margen con la misma oferta. Cada comprador tiene su propio punto de equilibrio.',
     'Una misma oferta puede cubrir los gastos de un accionista y dejar a otro con pérdidas.'),
    pick('¿Qué lote cubre 5 € de gastos de venta?','Puedes vender dos lotes por 90 € cada uno. Conservas los cobros en efectivo. Evalúa cada venta por separado.',
     ['Solo el lote A','Ambos lotes','Solo el lote B'],2,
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
    learn('Un dividendo que aparece tres veces',
     'Te llega un justificante de que has cobrado 6 € de dividendo. Abres la aplicación, ves un ingreso de 6 € en el historial y compruebas que tienes 6 € más en efectivo.\n\n¿Cuánto ha entrado en tu cuenta? Solo 6 €. El justificante y el historial te explican por qué ha cambiado el saldo. Si partes del saldo actualizado, ya estás contando ese dinero.',
     'Los justificantes y el historial sirven para explicar las cifras del saldo actual.'),
    task('¿Qué línea sobra en la suma?','Tu efectivo de 35 € incluye el último dividendo. Solo tienes acciones y efectivo.',
     {kind:'intruder',instruction:'Descarta la línea duplicada.',options:['Valor de las acciones, 240 €','Efectivo actual, 35 €','Dividendo ya abonado, 5 €'],answer:2},
     '¿Qué importe ya está dentro de otra partida?',
     'El total es 240 + 35 = 275 €. Añadir el dividendo de nuevo inflaría el saldo hasta 280 €.'),

    learn('Del dividendo a las nuevas acciones',
     'Imagina que recibes 23 € de dividendo y usas 20 € para comprar dos acciones de 10 € cada una. A esto se le llama **reinvertir**. Te quedan 3 € en efectivo.\n\nSi mañana cada acción vale 9 €, ¿cuánto te quedará de aquellos 23 €? Tendrás 18 € en acciones y 3 € en efectivo. En total, 21 €.',
     'El dinero reinvertido pasa a formar parte del valor de las nuevas acciones.',
     table(['Destino de 23 €','Importe al comprar'],[['Dos acciones','20 €'],['Efectivo sobrante','3 €']])),
    task('Localiza el dinero reinvertido','Cobras 18 € y compras dos acciones a 8 €. Guardas el resto. Hoy valen 9 € cada una.',
     {kind:'table',instruction:'Completa el valor actual.',columnLabels:['Destino','Valor de hoy'],rows:[
      row('Acciones nuevas',['16 €','18 €','20 €'],1),
      row('Efectivo sobrante',['0 €','1 €','2 €'],2)]},
     'Separa el sobrante del día de compra y el valor actual de las dos acciones.',
     'Quedaron 2 € tras gastar 16 €. Las acciones valen hoy 18 €. Esa parte de la cuenta suma ahora 20 €.'),

    learn('Qué incluye el gráfico',
     'Buscas la evolución de una empresa y encuentras dos gráficos. Uno muestra solo el precio de la acción. El otro muestra la **rentabilidad total** y supone que usas los dividendos para comprar más acciones.\n\nAntes de sumar los dividendos, lee qué incluye cada gráfico. Si solo pone «precio ajustado», todavía te falta averiguar qué se ha ajustado.',
     'La descripción de la serie indica si ya recoge el efecto de los dividendos.',
     {sourceLabel:'Ver dos series con distinto tratamiento',sources:[source('BME · Estadísticas de bolsa','https://www.bolsasymercados.es/es/bme-exchange/mercados-y-cotizaciones/estadisticas.html','Comparación del IBEX 35 con y sin dividendos')]}),
    task('¿Qué incluye cada informe?','Decide si cada gráfico incorpora dividendos a partir de su descripción.',
     {kind:'classify',instruction:'Clasifica las tres notas.',rows:[
      row('Solo variación del precio sin cobros',['Sí','No','Falta saberlo'],1),
      row('Datos ajustados',['Sí','No','Falta saberlo'],2),
      row('Supone que reinviertes lo cobrado',['Sí','No','Falta saberlo'],0)]},
     'Busca una referencia expresa a los cobros o a su ausencia.',
     'La tercera serie incluye los pagos al reinvertirlos. La primera los excluye y la segunda deja el ajuste sin especificar.'),

    learn('Por qué el gráfico y tu cuenta difieren',
     'Cobras 10 € de dividendo y los dejas en efectivo. El gráfico supone que compraste otra acción por 10 € ese día. Un mes después, esa acción vale 7 €.\n\nTú conservas los 10 €. El gráfico refleja una pérdida de 3 € por una compra que nunca hiciste. Si la acción hubiera subido a 13 €, el gráfico mostraría una ganancia de 3 € que tampoco obtuviste.',
     'Para comparar tu cuenta con el gráfico, comprueba qué supone que hiciste con los dividendos.'),
    task('Marca las dos diferencias correctas','Guardas 12 €. El informe simula comprar tres acciones a 4 € que hoy valen 5 € cada una.',
     {kind:'all',instruction:'Marca dos afirmaciones.',options:['La simulación da 3 € más por reinvertir','Tú conservas los 12 € líquidos','El informe debe añadir otros 12 €','Tienes las tres acciones adicionales'],answers:[0,1]},
     'Compara el valor actual de las tres acciones con el dinero que guardaste.',
     'Las tres acciones del informe suman 15 €. Tú sigues teniendo los 12 € en efectivo. La diferencia es de 3 €.')
   ]
  },
  {
   id:468,title:'¿Desde la compra o desde enero?',
   summary:'El mismo extracto puede mostrar una pérdida este año y una ganancia desde que invertiste. Averigua qué fecha explica cada cifra.',
   takeaway:'Antes de comparar resultados, comprueba las fechas y cuántas acciones tenías en cada momento.',
   steps:[
    learn('Ganar desde la compra y perder este año',
     'Hace dos años compraste una acción por 10 €. Al empezar este año ya valía 15 € y hoy vale 13 €. Abres la aplicación y ves una ganancia de 3 €. En el informe de este año aparece una pérdida de 2 €.\n\nLas dos cifras son correctas. La aplicación compara los 13 € con el precio de compra. El informe los compara con los 15 € de enero.',
     'Marca en el calendario el principio y el final de la comparación.',
     table(['Fecha','Por acción'],[['Compra','10 €'],['Inicio de año','15 €'],['Hoy','13 €']])),
    task('¿Qué pregunta contesta el informe?','Pagaste 24 €. La acción empezó enero a 18 € y cerró junio a 21 €. Sin otros movimientos.',
     {kind:'reverse',instruction:'Elige la pregunta adecuada.',response:'He ganado 3 € por acción.',options:[
      '¿Qué gané de enero a junio?','¿Qué gané desde que compré hasta junio?','¿Qué gané desde la compra hasta enero?'],answer:0},
     'Localiza el único tramo en que el valor final supera al inicial.',
     'De enero a junio pasó de 18 € a 21 €. Desde la compra a 24 € aún acumulas una pérdida de 3 € por acción.'),

    learn('Un dividendo entre diciembre y enero',
     'En diciembre ya tienes derecho a cobrar 2 € por acción, pero el dinero llegará en enero. Tu informe de fin de año incluye esos 2 € como un cobro pendiente.\n\nEn enero, cuando te pagan, el efectivo aumenta 2 € por acción y desaparece el cobro pendiente. Si lo anotaras como una ganancia nueva, contarías el mismo dividendo en dos años distintos.',
     'Si ya contaste el derecho a cobrar en diciembre, el ingreso de enero no añade otra ganancia.'),
    task('Completa el cambio de mes','Cierras marzo con derecho a 7 € ya incluido en el saldo. El 3 de abril recibes el dinero.',
     {kind:'diagram',instruction:'Sigue el derecho al cobrar.',rows:[
      row('Derecho pendiente tras cobrar',['7 €','0 €'],1),
      row('Cambio del efectivo el día 3',['+7 €','0 €'],0),
      row('Cambio del total por ese abono',['+7 €','0 €'],1)]},
     'Piensa qué ocurre con un derecho de cobro cuando por fin te pagan.',
     'En abril entran 7 € en efectivo y desaparece un derecho valorado en 7 €. El abono por sí solo deja el total igual.'),

    learn('La segunda acción llegó en marzo',
     'En enero tienes una acción que vale 20 €. En marzo compras otra a 25 €. En junio ambas valen 28 € cada una.\n\nSi aplicas la subida de 8 € a las dos acciones, te saldrán 16 € de ganancia. Recuerda que en enero solo tenías una. Ganaste 5 € hasta marzo y después 3 € por cada una de las dos acciones. En total, 11 €.',
     'Si cambia el número de acciones, mide cada tramo con las que tenías entonces.',
     table(['Tramo','Acciones','Efecto'],[['Enero a marzo','1','+5 €'],['Marzo a junio','2','+6 €']])),
    pick('¿Cuándo compraste las otras tres?','Empiezas con una acción. Compras tres más al cerrar un mes. Ganas 18 € entre enero y marzo, sin gastos.',
     ['Al cierre de febrero','Al cierre de enero','Al cierre de marzo'],1,
     'La primera acción gana 9 €. Las nuevas aportan entre las tres los otros 9 €.',
     'Cada acción nueva tuvo que ganar 3 €. Solo comprando al cerrar enero participas en los 2 € de febrero y el euro de marzo.',
     {...table(['Mes','Subida por acción'],[['Enero','6 €'],['Febrero','2 €'],['Marzo','1 €']]),calculator:true}),

    learn('¿Cuándo invertiste la aportación?',
     'Dos cuentas empiezan con 100 €, reciben otros 100 € y terminan con 220 €. En ambas ganas 20 €. Solo hubo una subida. En la primera invertiste el dinero nuevo antes de la subida y en la segunda, después.\n\nEn la primera ganaste 20 € sobre 200 € invertidos, un 10 %. En la segunda ganaste 20 € sobre 100 €, un 20 %.',
     'Con aportaciones intermedias, conocer las fechas puede cambiar la interpretación de la rentabilidad.',
     table(['Ingreso','Capital durante la subida','Ganancia'],[['Antes','200 €','20 €'],['Después','100 €','20 €']])),
    pick('¿Qué dato pedirías para comparar?','Dos cuentas de 60 € ganan 12 € cada una. Ambas reciben otros 60 € el día de la subida.',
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
     'Imagina que ingresas 200 € en tu nueva cuenta de inversión. El primer día compras doce acciones de la editorial ficticia Bruma a 10 € cada una. Te cobran 2 € de comisión y dejas el resto en efectivo.\n\nAl cerrar el día, las acciones siguen a 10 €, pero tu cuenta vale menos de 200 €. ¿Qué parte del pago explica la diferencia?',
     'El primer día ya puedes comprobar cuánto te ha costado la compra al sumar tus acciones y tu efectivo.',
     table(['Día 1','Operación'],[['Ingreso inicial','200 €'],['Compra','12 acciones a 10 €'],['Gasto de compra','2 €']])),
    task('Reconstruye el cierre del día 1','Partes de 200 €. Las doce acciones de Bruma siguen a 10 € y has pagado 2 € de gastos.',
     {kind:'table',instruction:'Completa el primer cierre.',columnLabels:['Concepto','Importe'],rows:[
      row('Efectivo restante',['80 €','78 €','82 €'],1),
      row('Valor de las acciones',['120 €','122 €','118 €'],0),
      row('Total de la cuenta',['200 €','196 €','198 €'],2)]},
     'El gasto reduce el efectivo sin aumentar el precio de las acciones.',
     'Conservas 78 € en efectivo y acciones por 120 €. Del ingreso de 200 € solo han salido de la cuenta los 2 € de gasto.'),

    learn('El dividendo de las acciones vendidas',
     'El día 8 es la fecha exdividendo de Bruma. Todavía tienes las doce acciones. El día 9 vendes cinco a 11 € cada una y pagas 1 € de comisión.\n\nEl día 12 recibes el dividendo de 0,50 € por acción. En la cuenta solo te quedan siete acciones, pero en el recibo del dividendo aparecen doce. ¿Se ha equivocado la editorial?',
     'Comprueba las acciones en la fecha que da derecho al reparto.',
     table(['Día','Suceso'],[['7','Conservas 12 acciones'],['8','Fecha exdividendo'],['9','Vendes 5 a 11 €'],['12','Pago de 0,50 € por acción']])),
    pick('¿Qué abono encaja con las fechas?','Tenías doce acciones en la fecha exdividendo. Luego vendiste cinco. Bruma paga 0,50 € por acción sin retención.',
     ['3,50 € por las siete que quedan','2,50 € por las cinco vendidas','6 € por las doce acciones'],2,
     'La venta fue posterior a la fecha exdividendo.',
     'Las doce acciones ya daban derecho al pago. Aunque conservas siete cuando llega el dinero, recibes 12 × 0,50 = 6 €.'),

    learn('Una transferencia sin importe',
     'Has hecho una transferencia desde tu banco a la cuenta de inversión. En el extracto se lee el concepto, pero falta la cantidad.\n\nDespués de comprar las acciones te quedaron 78 € en efectivo. Por la venta recibiste 54 € tras pagar la comisión y por el dividendo, 6 €. Ahora tienes 158 € en efectivo. Con esos datos puedes reconstruir cuánto transferiste.',
     'La diferencia entre el efectivo que esperabas tener y el que tienes te da el importe de la transferencia.'),
    number('¿Cuánto añadiste desde el banco?','El efectivo pasó de 78 € a 158 €. Solo entraron 54 € netos de la venta, 6 € del dividendo y la transferencia.',
     20,'€','Suma los importes conocidos y busca qué falta hasta el saldo final.',
     'Sin la transferencia tendrías 78 + 54 + 6 = 138 €. Para llegar a 158 € tuviste que aportar otros 20 €.'),

    learn('¿De verdad has ganado 7 €?',
     'Al cierre, cada acción de Bruma vale 9 €. Conservas siete acciones y tienes 158 € en efectivo. La aplicación te felicita por haber ganado 7 €.\n\nAntes de darlo por bueno, recuerda que ingresaste 200 € al abrir la cuenta y otros 20 € después. Compara tus aportaciones con lo que tienes ahora. ¿En qué línea del informe está el error?',
     'Cuando una ganancia parece demasiado alta, comprueba si el saldo ya incluye los cobros.'),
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
   body:'Tus cinco acciones costaron 82 € en total. Has cobrado 4 € de dividendos. Te ofrecen 77 € por el lote con los gastos ya descontados o 16 € por acción con 2 € de gastos por toda la venta.',
   options:options(['Solo la de 77 € finales por el lote','Solo la de 16 € por acción con 2 € de gastos en total','Ambas ofertas']),answer:1,calculator:true,
   explanation:'Necesitas recibir 78 € tras gastos. Con 77 € faltaría 1 €. La segunda ofrece 5 × 16 − 2 = 78 €, justo lo necesario.'
  },
  {
   reviewLesson:467,type:'multi',title:'¿Qué dos cálculos reproducen tu caso?',
   body:'Conservaste todas tus acciones y guardaste los dividendos en efectivo. ¿Qué dos cálculos te permiten saber cuánto ganaste o perdiste en euros? No hubo gastos ni transferencias.',
   options:options(['Cambio de valor de tus acciones más dividendos guardados','Serie que reinvierte cada pago','Solo cambios de precio, sin los cobros','Saldo final con el efectivo menos el saldo inicial']),answers:[0,3],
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
