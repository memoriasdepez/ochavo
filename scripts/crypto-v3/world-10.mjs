// Mundo 10 · Cómo estudiar la economía de un token
// Hilo conductor: Lucía analiza NUBE, el token de una red inventada para guardar archivos, y lo
// compara con FIESTA, un token inventado sin uso claro. Todas las cifras son ejemplos inventados.
//
// Datos fijos de NUBE usados en todo el mundo (inventados):
//   precio 0,50 € · circulante 300 millones · máxima 1.000 millones · capitalización 150 millones € · FDV 500 millones €
//   reparto: equipo 20 % · inversores 18 % · tesorería 22 % · recompensas por almacenamiento 30 % · venta pública 10 %
//   los usuarios pagan 6 millones € al año: 5 millones van a los proveedores y 1 millón se usa para recomprar y quemar
//   (2 millones de NUBE al año)
//   emisión: 30 millones de NUBE al año (15 millones €) para los proveedores que dejan fianza
//   fianzas bloqueadas: 100 millones de NUBE (50 millones €) · recompensa anunciada: 40 % = 10 % ingresos + 30 % emisión
//   desbloqueos este año: equipo 40 millones + inversores 20 millones
//   las 10 mayores carteras tienen el 70 % del circulante
export default {
 world:{title:'Cómo estudiar la economía de un token',short:'Economía de un token',sub:'Mercado y economía de los tokens'},
 lessons:[
  {
   title:'Para qué necesita el proyecto su token',
   summary:'La primera pregunta al estudiar un token es para qué sirve. Algunos son imprescindibles para el servicio; otros podrían sustituirse por euros. Y tener una función no garantiza que alguien quiera guardarlo.',
   takeaway:'Antes del precio, pregunta para qué hace falta el token.',
   hook:'Lucía descubre NUBE, una red inventada para guardar archivos. Antes del precio, se pregunta: ¿para qué hace falta su token?',
   steps:[
    {type:'learn',title:'Para qué sirve el token',body:'La **economía de un token** estudia cómo se crea, se reparte, se usa y se retira. Empieza por una pregunta: ¿para qué sirve?\n\nEn NUBE, los usuarios pagan con el token y los proveedores de espacio lo dejan como fianza.',takeaway:'La economía de un token empieza por saber para qué sirve.',
     terms:[{word:'Economía de un token',meaning:'Cómo se crean, reparten, usan y retiran las unidades de un token. En inglés, tokenomics.'},{word:'Fianza',meaning:'Tokens que alguien deja bloqueados como garantía y que puede perder si no cumple.'}],
     figure:{kind:'flow',caption:'Ejemplo inventado',items:['Ana paga en NUBE por guardar fotos','El proveedor guarda las fotos y cobra','El proveedor deja NUBE como fianza']}},
    {type:'choice',title:'¿Qué función cumple NUBE en cada caso?',body:'Tres usos del mismo token.',
     activity:{kind:'diagram',instruction:'Elige la función de cada uso.',rows:[{label:'Ana paga el almacenamiento de sus fotos',options:['Pago','Garantía','Voto'],answer:0},{label:'Un proveedor deja 10.000 NUBE bloqueados',options:['Pago','Garantía','Voto'],answer:1},{label:'Los poseedores deciden si suben las tarifas',options:['Pago','Garantía','Voto'],answer:2}]},
     hint:'Piensa en quién usa el token: un cliente, un proveedor o un poseedor.',explanation:'Ana paga, el proveedor bloquea el token como garantía y los poseedores votan. Un token puede cumplir varias funciones.'},
    {type:'learn',title:'¿Funcionaría sin el token?',body:'Imagina el servicio **cobrando en euros**. Si funcionaría igual de bien, el token quizá sobra.\n\nEn NUBE, la fianza es difícil de sustituir: la red tiene que poder retirarla sola si un proveedor pierde archivos.',takeaway:'Si el servicio funcionaría igual cobrando en euros, el token puede sobrar.',
     figure:{kind:'compare',columns:[{title:'Difícil de sustituir',tone:'good',items:['Fianzas que la red retira sola','Comisiones de la propia red']},{title:'Podría sustituirse',tone:'bad',items:['Pagos que valdrían en euros','Puntos sin función propia']}]}},
    {type:'choice',title:'¿Verdadero o falso?',body:'Aplica la prueba de los euros.',
     activity:{kind:'truth',instruction:'Marca cada frase.',rows:[{label:'Que un token exista demuestra que hace falta.',options:['Verdadero','Falso'],answer:1},{label:'Una fianza que la red retira sola es difícil en euros.',options:['Verdadero','Falso'],answer:0}]},
     hint:'Cambia el token por euros en cada caso y mira si todo sigue igual.',explanation:'Que un token exista no demuestra nada. Una fianza que la red retira sola necesita estar dentro de la red.'},
    {type:'learn',title:'Funciones habituales',body:'Un token suele servir para **pagar**, dejar una garantía, votar cambios del proyecto u obtener acceso a descuentos.\n\nCuantas más funciones reales tenga, y más difíciles de sustituir, más motivos hay para usarlo.',takeaway:'Pago, garantía, voto y acceso: las funciones más comunes.',
     figure:{kind:'table',caption:'Ejemplo inventado',headers:['Función','Ejemplo'],rows:[['Pago','Pagar el almacenamiento'],['Garantía','Fianza de los proveedores'],['Voto','Decidir las tarifas'],['Acceso','Descuento por tener tokens']]}},
    {type:'match',title:'Une cada uso con su función',body:'Tres usos de un token.',pairs:[{left:'Pagar la comisión de una operación',right:'Pago'},{left:'Bloquear tokens que pierdes si haces trampa',right:'Garantía'},{left:'Elegir entre dos propuestas de mejora',right:'Voto'}],
     hint:'Busca el verbo de cada caso: pagar, bloquear o elegir.',explanation:'Pagar una comisión es pago; bloquear tokens que puedes perder es garantía; elegir propuestas es voto.'},
    {type:'learn',title:'Una función no basta',body:'Aunque un token sea necesario, puede que nadie quiera **guardarlo**. Si Ana compra NUBE para pagar y el proveedor lo vende enseguida, el token pasa minutos en cada mano.\n\nLa demanda estable viene de quien lo mantiene, como las fianzas.',takeaway:'Un token que todos usan y venden al instante apenas tiene demanda estable.',
     figure:{kind:'timeline',caption:'Ejemplo inventado',events:[{when:'10:00',label:'Ana compra 10 € de NUBE'},{when:'10:01',label:'Paga al proveedor'},{when:'10:05',label:'El proveedor vende los NUBE',highlight:true}]}},
    {type:'choice',title:'¿Qué no hace que nadie guarde NUBE?',body:'Dos situaciones retienen el token. Una no.',
     activity:{kind:'intruder',instruction:'Toca la que no lo retiene.',options:['Fianzas bloqueadas durante años','Comprar NUBE y gastarlo al instante','Recompensas solo para quien mantiene tokens'],answer:1},
     hint:'Busca el caso en el que el token cambia de manos enseguida.',explanation:'Comprar y gastar al instante no retiene el token. Las fianzas y las recompensas por mantenerlo sí.'}
   ]
  },
  {
   title:'Demanda real y demanda especulativa',
   summary:'Hay quien compra un token para usar el servicio y quien lo compra esperando que suba. Para saber cuál pesa más, mira datos de uso, como usuarios e ingresos, y compáralos con el precio y la capitalización.',
   takeaway:'Si el precio sube mucho más que el uso, la subida es sobre todo especulativa.',
   hook:'Marcos: «NUBE ha duplicado su precio: la gente lo usa muchísimo». Lucía quiere comprobarlo con datos de uso.',
   steps:[
    {type:'learn',title:'Dos motivos para comprar',body:'La **demanda de uso** viene de quien compra el token para usar el servicio. La demanda especulativa, de quien compra esperando que suba.\n\nSi casi toda es especulativa, el precio depende sobre todo del ánimo del mercado.',takeaway:'Uso o especulación: conviene saber cuál pesa más.',
     terms:[{word:'Demanda de uso',meaning:'Compras de un token para usar el servicio para el que sirve.'},{word:'Demanda especulativa',meaning:'Compras de un token con la esperanza de venderlo más caro.'}],
     figure:{kind:'donut',caption:'Ejemplo inventado',labels:['Pagar almacenamiento','Fianzas','Esperar a que suba'],values:[5,10,85],unit:' %',center:'Compras'}},
    {type:'choice',title:'¿Uso o especulación?',body:'Tres compras de NUBE.',
     activity:{kind:'classify',instruction:'Elige el grupo de cada una.',rows:[{label:'Una empresa paga sus copias de seguridad',options:['Uso','Especulación'],answer:0},{label:'Marcos compra porque «va a explotar»',options:['Uso','Especulación'],answer:1},{label:'Un proveedor compra NUBE para su fianza',options:['Uso','Especulación'],answer:0}]},
     hint:'¿Va a usar el servicio o solo espera vender más caro?',explanation:'Pagar copias de seguridad y dejar una fianza son usos del servicio. Comprar porque «va a explotar» es especulación.'},
    {type:'learn',title:'Mide el uso, no el precio',body:'Mira datos de uso: usuarios, archivos e ingresos. Los usuarios de NUBE pagan 6 millones € al año y su capitalización es de 150 millones €: **25 veces sus ingresos**.\n\nCuanto mayor es esa cifra, más depende el precio del futuro.',takeaway:'Compara la capitalización con los ingresos reales del servicio.',
     figure:{kind:'table',caption:'Ejemplo inventado',headers:['Dato','NUBE'],rows:[['Capitalización','150 millones €'],['Ingresos al año','6 millones €'],['Capitalización ÷ ingresos','25 veces']]}},
    {type:'numeric',title:'¿Cuántas veces sus ingresos vale?',body:'Un token inventado tiene una capitalización de 200 millones €. Sus usuarios pagan 8 millones € al año. ¿Cuántas veces sus ingresos anuales vale?',answer:25,unit:'veces',tolerance:0.01,calculator:true,
     hint:'Divide la capitalización entre los ingresos anuales.',explanation:'200 ÷ 8 = 25 veces. Como NUBE: el mercado paga 25 años de ingresos actuales y espera que el uso crezca mucho.'},
    {type:'learn',title:'Cuando el precio va por delante',body:'En seis meses, los usuarios y los ingresos de NUBE crecieron un 5 %, pero el precio se duplicó. **El precio va por delante del uso**.\n\nNo significa que vaya a bajar, pero la subida se apoya sobre todo en expectativas.',takeaway:'Un precio que corre mucho más que el uso se apoya en expectativas.',
     figure:{kind:'bars',caption:'Ejemplo inventado',labels:['Usuarios','Ingresos','Precio'],values:[5,5,100],unit:'%'}},
    {type:'choice',title:'¿Qué token depende más de expectativas?',body:'Barras: capitalización dividida entre ingresos anuales de cuatro tokens inventados.',
     activity:{kind:'hotspot',instruction:'Toca el más especulativo.',options:['Token A','Token B','Token C','Token D'],values:[30,8,400,15],axis:'Capitalización ÷ ingresos',unit:'veces',answer:2},
     hint:'Cuanto más alta la barra, más años de ingresos paga el mercado.',explanation:'C vale 400 veces sus ingresos: casi todo su precio depende de que el uso se multiplique. B, con 8, se apoya en lo que ya ingresa.'},
    {type:'learn',title:'Usuarios atraídos con premios',body:'Algunos proyectos regalan tokens para atraer usuarios. Muchos llegan por el premio y **se van cuando se acaba**.\n\nMira si siguen usando y pagando el servicio sin premios: ese es el uso que sostiene la demanda.',takeaway:'El uso que cuenta es el que sigue cuando se acaban los premios.',
     figure:{kind:'line',caption:'Ejemplo inventado',values:[5000,40000,45000,8000,7000],labels:['Antes','Mes 1','Mes 2','Mes 3','Mes 4'],marks:[{at:2,label:'Fin de los premios'}]}},
    {type:'choice',title:'¿Qué dato muestra demanda real?',body:'Lucía quiere saber si NUBE tiene demanda real.',
     activity:{kind:'clues',instruction:'Elige el mejor dato.',clues:['El precio puede subir solo por expectativas.','Los premios atraen usuarios que luego se van.'],options:['Usuarios que pagan sin premios','Seguidores en redes sociales','La subida del último mes'],answer:0},
     hint:'Busca el dato que no se infla con entusiasmo ni con regalos.',explanation:'Quien sigue pagando sin premios usa de verdad el servicio. Seguidores y subidas pueden venir solo de expectativas.'}
   ]
  },
  {
   title:'Quién recibe los tokens',
   summary:'El reparto inicial dice qué parte va al equipo, a los inversores, a la tesorería y a la comunidad, y a qué precio. La tesorería se financia vendiendo tokens. Y «para la comunidad» suele significar recompensas futuras.',
   takeaway:'Mira quién recibe los tokens, a qué precio y quién controla la tesorería.',
   hook:'Lucía abre la sección «Reparto» del documento técnico de NUBE. Ahí se ve quién tiene los tokens.',
   steps:[
    {type:'learn',title:'El reparto de NUBE',body:'De los 1.000 millones de NUBE: equipo 20 %, inversores 18 %, tesorería 22 %, recompensas 30 % y venta pública 10 %.\n\nEquipo e inversores, **los de dentro**, suman el 38 %. Conviene saber cuándo pueden vender.',takeaway:'En NUBE, los de dentro tienen el 38 % de los tokens.',
     figure:{kind:'donut',caption:'Ejemplo inventado',labels:['Equipo','Inversores','Tesorería','Recompensas','Venta pública'],values:[20,18,22,30,10],unit:' %',center:'1.000 millones'}},
    {type:'numeric',title:'¿Cuántos NUBE tienen los de dentro?',body:'Equipo e inversores tienen el 38 % de 1.000 millones de NUBE. ¿Cuántos millones de tokens son?',answer:380,unit:'millones',tolerance:0.5,calculator:true,
     hint:'Calcula el 38 % de 1.000 millones.',explanation:'0,38 × 1.000 millones = 380 millones de NUBE. A 0,50 €, valen 190 millones €.'},
    {type:'learn',title:'Quién pagó cuánto',body:'Los primeros inversores pagaron **0,02 €** por NUBE; la venta pública, 0,25 €. Hoy vale 0,50 €.\n\nSi bajara a 0,10 €, el público perdería más de la mitad. Los primeros inversores seguirían ganando cinco veces lo invertido.',takeaway:'Quien compró mucho más barato puede vender con ganancias aunque el precio caiga.',
     figure:{kind:'table',caption:'Ejemplo inventado',headers:['Ronda','Precio por token'],rows:[['Primera ronda','0,02 €'],['Ronda privada','0,10 €'],['Venta pública','0,25 €'],['Hoy','0,50 €']]}},
    {type:'choice',title:'¿Por cuánto han multiplicado su dinero?',body:'Los primeros inversores pagaron 0,02 € por NUBE. Hoy vale 0,50 €.',
     activity:{kind:'slider',instruction:'Mueve el control.',min:1,max:40,step:1,initial:10,answer:25,unit:'veces'},
     hint:'Divide el precio de hoy entre el de la primera ronda.',explanation:'0,50 ÷ 0,02 = 25. Aunque el precio cayera un 80 %, seguirían ganando cinco veces lo invertido.'},
    {type:'learn',title:'La tesorería',body:'La tesorería tiene 220 millones de NUBE: 110 millones € hoy. Paga sus gastos **vendiendo tokens**, lo que añade presión de venta. Si gasta 10 millones € al año, le llega para 11 años; si el precio baja, para menos.\n\nPregunta quién la controla: ¿una sola persona o una multifirma que publica sus gastos?',takeaway:'La tesorería financia el proyecto vendiendo tokens: mira quién decide.',
     terms:[{word:'Multifirma',meaning:'Cartera que necesita la firma de varias personas para mover fondos.'}],
     figure:{kind:'compare',columns:[{title:'Transparente',tone:'good',items:['Multifirma','Gastos publicados']},{title:'Opaca',tone:'bad',items:['Cartera del fundador','Gastos sin publicar']}]}},
    {type:'choice',title:'¿Para cuántos años le llega?',body:'La tesorería tiene 220 millones de NUBE y gasta 10 millones € al año. Si NUBE cae de 0,50 € a 0,25 €, ¿para cuántos años le llega?',
     activity:{kind:'short',instruction:'Escribe los años.',answer:5.5,unit:'años',tolerance:0.01},
     hint:'Pasa la tesorería a euros al nuevo precio y divide entre el gasto.',explanation:'220 millones × 0,25 € = 55 millones €. 55 ÷ 10 = 5,5 años. Si el precio cae, tiene que vender más tokens.'},
    {type:'learn',title:'«Para la comunidad» no es un regalo',body:'El 30 % «para la comunidad» de NUBE son **recompensas futuras**: se crearán durante diez años para los proveedores, a cambio de su trabajo.\n\nNo se regalan. Es emisión, y muchos proveedores las venderán para pagar gastos.',takeaway:'La parte «para la comunidad» suele ser emisión futura, no un regalo.',
     figure:{kind:'compare',columns:[{title:'Lo que suena',tone:'neutral',items:['30 % para la comunidad']},{title:'Lo que es',tone:'neutral',items:['30 millones nuevos al año','Durante diez años']}]}},
    {type:'choice',title:'¿En qué filas se diferencian?',body:'Lucía compara NUBE con FIESTA, otro token inventado.',
     activity:{kind:'differences',instruction:'Marca las filas distintas.',versionLabels:['NUBE','FIESTA'],options:['Equipo e inversores','Bloqueo del equipo','Venta pública'],before:['38 %','4 años','10 %'],after:['70 %','1 mes','10 %'],answers:[0,1]},
     hint:'Dos filas cambian; la otra es igual en los dos tokens.',explanation:'FIESTA da el 70 % a los de dentro con un bloqueo de un mes. Concentra el poder de vender en pocas manos.'}
   ]
  },
  {
   title:'Emisión, desbloqueos y presión de venta',
   summary:'Cada año llegan tokens nuevos al mercado por la emisión y los desbloqueos. Quien los recibe a menudo vende. Para que el precio se sostenga, tiene que haber compras suficientes para absorberlos.',
   takeaway:'Compara lo que llega al mercado cada año con lo que se compra por uso real.',
   hook:'En NUBE circulan 300 millones de tokens y este año llegarán 90 millones más. ¿Quién los comprará?',
   steps:[
    {type:'learn',title:'Lo que llega cada año',body:'Este año llegarán 90 millones de NUBE nuevos: 30 de recompensas, 40 del **desbloqueo** del equipo y 20 del de los inversores.\n\nYa circulan 300 millones. La oferta crecerá mucho en un solo año.',takeaway:'Suma la emisión y los desbloqueos para saber cuánto llega al mercado.',
     terms:[{word:'Desbloqueo',meaning:'Momento en que unos tokens bloqueados pasan a poder venderse.'}],
     figure:{kind:'bars',caption:'Ejemplo inventado',labels:['Recompensas','Equipo','Inversores'],values:[30,40,20],unit:'millones'}},
    {type:'numeric',title:'¿Cuánto crece la oferta?',body:'Circulan 300 millones de NUBE y este año llegarán 90 millones más. ¿En qué porcentaje crece la oferta circulante?',answer:30,unit:'%',tolerance:0.5,calculator:true,
     hint:'Divide los tokens que llegan entre los que ya circulan.',explanation:'90 ÷ 300 = 0,30: un 30 %. Para que el precio no baje, la demanda tendría que crecer igual.'},
    {type:'learn',title:'Quién vende y por qué',body:'Muchos que reciben tokens tienen motivos para vender. Los proveedores pagan discos y luz **en euros**. Los inversores que pagaron 0,02 € pueden recoger ganancias.\n\nY el equipo necesita euros para vivir.',takeaway:'Quien tiene gastos en euros o ganancias enormes tiende a vender.',
     figure:{kind:'table',caption:'Ejemplo inventado',headers:['Quién','Motivo para vender'],rows:[['Proveedores','Pagar discos y luz'],['Inversores','Ganar hasta 25 veces'],['Equipo','Cobrar su sueldo']]}},
    {type:'choice',title:'¿Cuántos euros venden los proveedores?',body:'Reciben 30 millones de NUBE al año y venden el 60 %. NUBE vale 0,50 €. Responde en millones de euros.',
     activity:{kind:'short',instruction:'Escribe los millones de euros.',answer:9,unit:'millones €',tolerance:0.01},
     hint:'Calcula el 60 % de 30 millones y multiplica por el precio.',explanation:'El 60 % de 30 millones son 18 millones de NUBE. × 0,50 € = 9 millones € de ventas al año.'},
    {type:'learn',title:'Alguien tiene que comprar',body:'Los usuarios compran NUBE por 6 millones € al año. Los proveedores venden por 9 millones €.\n\nLos 3 millones € que faltan tienen que venir de **otros compradores**, casi siempre especuladores. Y aún faltan los desbloqueos.',takeaway:'Si la compra por uso no cubre las ventas, el precio depende de los especuladores.',
     figure:{kind:'bars',caption:'Ejemplo inventado',labels:['Ventas de proveedores','Compras de usuarios'],values:[9,6],unit:'millones €'}},
    {type:'choice',title:'¿Cuánto falta por comprar?',body:'En otro token inventado se venden tokens nuevos por 12 millones € al año. Los usuarios compran por 7,5 millones €.',
     activity:{kind:'slider',instruction:'Mueve el control.',min:0,max:15,step:0.5,initial:7.5,answer:4.5,unit:'millones €'},
     hint:'Resta las compras de los usuarios a las ventas.',explanation:'12 − 7,5 = 4,5 millones € al año. Si esos compradores no aparecen, el precio tiene que bajar.'},
    {type:'learn',title:'Entradas y salidas',body:'Piensa en un depósito. **Entran** tokens por la emisión y los desbloqueos. Salen o se bloquean por las quemas y las fianzas.\n\nLo que queda es lo que el mercado tiene que absorber cada año.',takeaway:'Entradas menos salidas: lo que el mercado tiene que absorber.',
     figure:{kind:'flow',items:['Entran: emisión y desbloqueos','Salen: quemas y fianzas','Queda: lo que hay que absorber']}},
    {type:'choice',title:'¿Qué aumenta la presión de venta?',body:'Cuatro situaciones de un token.',
     activity:{kind:'grid',instruction:'Marca las tres correctas.',options:['Desbloqueo para inversores que compraron barato','Proveedores que pagan facturas en euros','Fianzas bloqueadas durante años','Emisión alta sin uso que la compense'],answers:[0,1,3]},
     hint:'Busca quién recibe tokens y tiene motivos para venderlos.',explanation:'Desbloqueos baratos, gastos en euros y emisión sin uso añaden vendedores. Las fianzas largas retiran tokens.'}
   ]
  },
  {
   title:'Recompensas: con ingresos o con tokens nuevos',
   summary:'Las recompensas pueden salir de ingresos reales del servicio o de tokens recién creados. Las segundas no crean valor: reparten más unidades del mismo conjunto. Hay que separar las dos fuentes.',
   takeaway:'Separa la parte de las recompensas que sale de ingresos de la que sale de emisión.',
   hook:'Una web promete «gana un 40 % al año» por bloquear NUBE. Lucía quiere saber de dónde sale.',
   steps:[
    {type:'learn',title:'Dos fuentes de recompensas',body:'Las recompensas salen de **ingresos reales**, lo que pagan los usuarios, o de tokens recién creados.\n\nLos ingresos traen dinero de fuera. Los tokens nuevos diluyen: reparten el mismo conjunto en más trozos, como viste en el mundo 8.',takeaway:'Los ingresos traen dinero de fuera; los tokens nuevos diluyen.',
     figure:{kind:'compare',columns:[{title:'Con ingresos',tone:'good',items:['Pagan los usuarios','Dependen del uso real']},{title:'Con tokens nuevos',tone:'bad',items:['Se crean de la nada','Diluyen a todos']}]}},
    {type:'choice',title:'¿Ingresos o tokens nuevos?',body:'Tres recompensas distintas.',
     activity:{kind:'classify',instruction:'Elige el grupo de cada una.',rows:[{label:'Parte de lo que pagan los usuarios',options:['Ingresos','Tokens nuevos'],answer:0},{label:'NUBE creados cada año por la emisión',options:['Ingresos','Tokens nuevos'],answer:1},{label:'Un «bono» acuñado por el equipo',options:['Ingresos','Tokens nuevos'],answer:1}]},
     hint:'¿La paga alguien que usa el servicio o se crea de la nada?',explanation:'Lo que pagan los usuarios son ingresos. La emisión y un bono acuñado son tokens nuevos que diluyen al resto.'},
    {type:'learn',title:'El 40 % que no es un 40 %',body:'Si todos reciben un 40 % más de tokens, tú pasas de 1.000 a 1.400 NUBE. Pero el total también crece un 40 %.\n\nSin dinero nuevo, cada token vale menos. **Ganas unidades, no valor**.',takeaway:'Si todos reciben tokens nuevos, nadie gana valor: solo hay más unidades.',
     figure:{kind:'table',caption:'Ejemplo inventado',headers:['Momento','Tus NUBE','Tu valor'],rows:[['Antes','1.000 a 0,50 €','500 €'],['Después','1.400 a 0,357 €','500 €']]}},
    {type:'numeric',title:'¿Cuánto valen tus tokens después?',body:'Tienes 2.000 tokens a 1 €. Todos reciben un 25 % más de tokens y la capitalización no cambia. ¿Cuántos euros valen tus tokens?',answer:2000,unit:'€',tolerance:0.5,calculator:true,
     hint:'Con un 25 % más de tokens y el mismo total, cada uno vale 1 ÷ 1,25.',explanation:'Pasas a 2.500 tokens a 0,80 €: 2.000 €. Tienes más unidades, pero el mismo valor.'},
    {type:'learn',title:'Separa las dos partes',body:'Los proveedores de NUBE bloquean 50 millones €. Cada año reciben 5 millones € de ingresos y 15 millones € en tokens nuevos: el 40 % anunciado.\n\nPero solo **un 10 %** sale de ingresos reales.',takeaway:'La rentabilidad que sale de ingresos es la que se sostiene sola.',
     figure:{kind:'donut',caption:'Ejemplo inventado',labels:['De ingresos','De tokens nuevos'],values:[10,30],unit:' puntos',center:'40 %'}},
    {type:'choice',title:'¿Cuánto sale solo de ingresos?',body:'En otro token se bloquean 80 millones €. Cada año se reparten 4 millones € de ingresos y 20 millones € en tokens nuevos. ¿Qué rentabilidad anual sale de ingresos?',
     activity:{kind:'short',instruction:'Escribe el porcentaje.',answer:5,unit:'%',tolerance:0.01},
     hint:'Divide solo los ingresos reales entre lo bloqueado.',explanation:'4 ÷ 80 = 5 %. El anuncio diría un 30 % (24 ÷ 80), pero 25 puntos son tokens nuevos.'},
    {type:'learn',title:'Un subsidio que se acaba',body:'Pagar con tokens nuevos es un **subsidio**: atrae proveedores mientras dura.\n\nEn NUBE, los ingresos solo cubren el 25 % de las recompensas. Si la emisión terminara, sus ganancias caerían a la cuarta parte y muchos se irían.',takeaway:'Si los ingresos cubren poco de las recompensas, el modelo depende del subsidio.',
     figure:{kind:'meter',caption:'Ejemplo inventado',label:'Recompensas cubiertas por ingresos',min:0,max:100,value:25,unit:' %',zones:[{from:0,to:40,label:'Subsidio',tone:'bad'},{from:40,to:80,label:'En camino',tone:'warn'},{from:80,to:100,label:'Se sostiene',tone:'good'}]}},
    {type:'choice',title:'Forma la idea clave',body:'Sobre las recompensas con tokens nuevos.',
     activity:{kind:'build',instruction:'Toca los bloques en orden.',items:['y no crea valor por sí sola.','reparte más unidades del mismo conjunto','Una recompensa con tokens nuevos'],answer:[2,1,0]},
     hint:'Empieza por la recompensa y termina con lo que no hace.',explanation:'«Una recompensa con tokens nuevos reparte más unidades del mismo conjunto y no crea valor por sí sola.»'}
   ]
  },
  {
   title:'Derechos, recompras y quemas',
   summary:'Un token puede dar derechos de uso, de voto o una parte de las comisiones. Algunos proyectos usan sus ingresos para recomprar tokens y quemarlos. Su efecto depende de si compensa la emisión.',
   takeaway:'Una recompra solo pesa si es grande frente a la emisión.',
   hook:'NUBE anuncia que «recomprará y quemará» tokens. Marcos dice que es como cobrar un dividendo.',
   steps:[
    {type:'learn',title:'Qué recibe quien tiene el token',body:'Tener NUBE permite **votar** las tarifas y pagar con descuento. No da parte de la empresa ni de sus ingresos.\n\nFIESTA, otro token inventado, solo permite votar en encuestas sin efecto sobre nada importante.',takeaway:'Lee qué derechos da el token: a veces son muy pocos.',
     figure:{kind:'table',caption:'Ejemplo inventado',headers:['Derecho','NUBE','FIESTA'],rows:[['Pagar con descuento','Sí','No'],['Votar','Tarifas','Encuestas sin efecto'],['Parte de los ingresos','No','No']]}},
    {type:'choice',title:'¿Verdadero o falso?',body:'Mira la tabla de derechos.',
     activity:{kind:'truth',instruction:'Marca cada frase.',rows:[{label:'Tener NUBE da parte de los ingresos del proyecto.',options:['Verdadero','Falso'],answer:1},{label:'NUBE permite votar las tarifas de la red.',options:['Verdadero','Falso'],answer:0}]},
     hint:'Fíjate en la fila de los ingresos.',explanation:'Ni NUBE ni FIESTA reparten ingresos. NUBE sí permite votar las tarifas y pagar con descuento.'},
    {type:'learn',title:'Recompra y quema',body:'En una **recompra**, el proyecto compra sus propios tokens. Si los quema, desaparecen.\n\nNUBE dedica 1 millón € al año: a 0,50 €, quema 2 millones de NUBE. Pero emite 30 millones al año.',takeaway:'Compara siempre lo que se quema con lo que se emite.',
     terms:[{word:'Recompra',meaning:'Compra que hace un proyecto de sus propios tokens, a menudo para quemarlos.'}],
     figure:{kind:'bars',caption:'Ejemplo inventado',labels:['Emisión','Quema'],values:[30,2],unit:'millones'}},
    {type:'numeric',title:'¿Cuántos tokens recompra?',body:'Un proyecto inventado dedica 3 millones € al año a recomprar su token, que cuesta 0,75 €. ¿Cuántos millones de tokens recompra?',answer:4,unit:'millones',tolerance:0.01,calculator:true,
     hint:'Divide el dinero de la recompra entre el precio.',explanation:'3 ÷ 0,75 = 4 millones de tokens. Para saber si importa, compáralo con lo que emite al año.'},
    {type:'learn',title:'No es un dividendo',body:'Algunos tokens reparten comisiones entre quienes los bloquean. Parece un **dividendo**, pero no lo es.\n\nEl dividendo es un derecho del socio de una empresa. El reparto de un token depende de reglas que se pueden cambiar, y no te hace socio.',takeaway:'Un reparto de comisiones puede cambiar; no es un derecho de socio.',
     figure:{kind:'compare',columns:[{title:'Dividendo',tone:'neutral',items:['Eres socio','Lo aprueba la junta']},{title:'Reparto de un token',tone:'neutral',items:['No eres socio','Sus reglas pueden cambiar']}]}},
    {type:'choice',title:'Corrige a Marcos',body:'Cada frase tiene una expresión equivocada.',
     activity:{kind:'repair',instruction:'Elige la expresión correcta.',rows:[{label:'La recompra de NUBE es igual que un dividendo.',wrongWord:'igual que',options:['distinta de','lo mismo que'],answer:0},{label:'La quema siempre compensa la emisión.',wrongWord:'siempre compensa',options:['duplica','puede ser mucho menor que'],answer:1}]},
     hint:'Recuerda cuántos NUBE se queman y cuántos se emiten.',explanation:'Una recompra no es un dividendo: no te hace socio. Y NUBE quema 2 millones frente a 30 millones emitidos.'},
    {type:'learn',title:'El aumento neto',body:'Calcula el **aumento neto**: tokens emitidos menos tokens quemados.\n\nEn NUBE, 30 millones − 2 millones = 28 millones más al año, sin contar desbloqueos. La recompra suena bien, pero la oferta sigue creciendo.',takeaway:'Aumento neto = emisión − quema.',
     figure:{kind:'line',caption:'Ejemplo inventado',values:[300,328,356,384],labels:['Hoy','Año 1','Año 2','Año 3'],marks:[{at:3,label:'384 millones'}]}},
    {type:'choice',title:'¿Cuánto aumenta la oferta al año?',body:'Un token inventado emite 50 millones de unidades al año y quema 12 millones.',
     activity:{kind:'slider',instruction:'Mueve el control.',min:0,max:60,step:1,initial:30,answer:38,unit:'millones'},
     hint:'Resta lo que se quema a lo que se emite.',explanation:'50 − 12 = 38 millones más al año. La recompra reduce el aumento, pero la oferta sigue creciendo.'}
   ]
  },
  {
   title:'Por qué el uso puede no beneficiar al token',
   summary:'Que un servicio tenga éxito no hace subir su token por sí solo. Si nadie guarda el token, si los ingresos van a una empresa o si la oferta crece más que la demanda, el precio puede bajar aunque el uso crezca.',
   takeaway:'Pregunta por qué el éxito del servicio haría que alguien necesite más tokens.',
   hook:'NUBE ha duplicado sus usuarios, pero el precio del token ha bajado. Marcos no lo entiende.',
   steps:[
    {type:'learn',title:'El token solo está de paso',body:'En una nueva app de NUBE se paga **en euros**. La app compra NUBE y paga al proveedor, que lo vende enseguida.\n\nPor cada compra hay casi a la vez una venta: el uso apenas crea demanda.',takeaway:'Si el token se compra y se vende al instante, el uso apenas lo sostiene.',
     figure:{kind:'flow',caption:'Ejemplo inventado',items:['El usuario paga 10 € con tarjeta','La app compra NUBE y paga','El proveedor vende los NUBE']}},
    {type:'choice',title:'¿Qué pasa al final?',body:'Un pago en la nueva app de NUBE.',
     activity:{kind:'sequence',instruction:'Elige el paso que falta.',sequence:['El usuario paga en euros','La app compra NUBE','El proveedor los vende enseguida','?'],options:['El precio sube por el nuevo usuario','La compra y la venta casi se compensan','El token desaparece de la red'],answer:1},
     hint:'¿Qué queda tras una compra y una venta iguales a la vez?',explanation:'La app compra y el proveedor vende casi lo mismo a la vez. La demanda neta es casi nula.'},
    {type:'learn',title:'¿Quién se queda los ingresos?',body:'Si los beneficios van a una empresa, ganan sus accionistas, no quienes tienen el token.\n\nEl token solo se beneficia si hay un **mecanismo** que lo conecte con el uso: más fianzas, quemas o reparto de comisiones.',takeaway:'Sin un mecanismo que lo conecte, el éxito del servicio no llega al token.',
     figure:{kind:'compare',columns:[{title:'Con mecanismo',tone:'good',items:['Más fianzas al crecer','Se queman comisiones']},{title:'Sin mecanismo',tone:'bad',items:['Beneficios para la empresa','Pago en euros al instante']}]}},
    {type:'choice',title:'¿Beneficia al token?',body:'Tres situaciones de NUBE.',
     activity:{kind:'classify',instruction:'Elige el grupo de cada una.',rows:[{label:'Parte de los ingresos recompra y quema NUBE',options:['Sí','No directamente'],answer:0},{label:'Los beneficios van a la empresa',options:['Sí','No directamente'],answer:1},{label:'Al crecer, hay que bloquear más fianzas',options:['Sí','No directamente'],answer:0}]},
     hint:'¿Alguien tiene que comprar o mantener más tokens al crecer?',explanation:'Quemar con ingresos o exigir más fianzas crea demanda al crecer. Si los beneficios van a la empresa, no llega al token.'},
    {type:'learn',title:'Más uso, más tokens',body:'El uso de NUBE se duplicó y su capitalización subió de 150 a 180 millones €. Pero la oferta pasó de 300 a 450 millones.\n\n180 ÷ 450 = 0,40 €: **el precio bajó** aunque el uso creció.',takeaway:'Si la oferta crece más que la demanda, el precio baja aunque el uso suba.',
     figure:{kind:'table',caption:'Ejemplo inventado',headers:['Dato','Antes','Después'],rows:[['Capitalización','150 millones €','180 millones €'],['Oferta','300 millones','450 millones'],['Precio','0,50 €','0,40 €']]}},
    {type:'numeric',title:'¿Cuál es el nuevo precio?',body:'Un token inventado pasa de 100 a 120 millones € de capitalización y de 200 a 300 millones de unidades. ¿Cuál es el nuevo precio por unidad?',answer:0.4,unit:'€',tolerance:0.005,calculator:true,
     hint:'Divide la nueva capitalización entre las nuevas unidades.',explanation:'120 ÷ 300 = 0,40 €. Antes valía 0,50 €. La capitalización subió un 20 %, pero las unidades un 50 %.'},
    {type:'learn',title:'La pregunta clave',body:'Pregúntate: si el servicio tiene el doble de usuarios, **¿por qué alguien compraría más tokens?**\n\nSi la respuesta es concreta, como más fianzas o más quema, hay conexión. Si es «será más famoso», no.',takeaway:'Exige un mecanismo concreto que conecte el uso con la demanda del token.',
     figure:{kind:'table',headers:['Respuesta','¿Conecta?'],rows:[['Hay que bloquear más fianzas','Sí'],['Se queman más comisiones','Sí'],['Será más famoso','No']]}},
    {type:'choice',title:'¿Qué le preguntaron a la analista?',body:'Su respuesta sobre NUBE:',
     activity:{kind:'reverse',instruction:'Elige la pregunta.',response:'«Los usuarios pagan en euros y los proveedores venden enseguida. Nadie necesita guardar el token.»',options:['¿Por qué no sube con más usuarios?','¿Cuánto vale la tesorería?','¿Qué es una multifirma?'],answer:0},
     hint:'La respuesta explica por qué algo no ocurre pese al uso.',explanation:'Explica que el token solo pasa de mano en mano. Responde a por qué el precio no sube aunque crezca el uso.'}
   ]
  },
  {
   title:'Concentración en pocas carteras',
   summary:'Los exploradores de bloques muestran qué carteras tienen más tokens. Si pocas concentran mucho, pueden mover el precio y decidir votaciones. Pero algunas grandes carteras son plataformas o contratos.',
   takeaway:'Mira cuánto tienen las mayores carteras y quién está detrás de cada una.',
   hook:'En un explorador de bloques, Lucía ve que las diez mayores carteras tienen el 70 % de NUBE.',
   steps:[
    {type:'learn',title:'Quién tiene los tokens',body:'Un **explorador de bloques** muestra las carteras con más tokens. En NUBE, las diez mayores tienen el 70 % del circulante.\n\nPero unas son plataformas con miles de clientes, otra es el contrato de fianzas y otras, del equipo y fondos.',takeaway:'Las mayores carteras pueden ser plataformas, contratos o personas.',
     figure:{kind:'donut',caption:'Ejemplo inventado',labels:['Plataformas','Contrato de fianzas','Equipo y fondos','Resto'],values:[30,15,25,30],unit:' %',center:'Top 10: 70 %'}},
    {type:'choice',title:'¿Qué tipo de cartera es cada una?',body:'Tres de las mayores carteras de NUBE.',
     activity:{kind:'table',instruction:'Elige el tipo de cada una.',columnLabels:['Lo que ve Lucía','Tipo'],rows:[{label:'«Plataforma X: depósitos de clientes»',options:['Plataforma','Contrato','Persona o fondo'],answer:0},{label:'Programa que guarda las fianzas',options:['Plataforma','Contrato','Persona o fondo'],answer:1},{label:'Recibió tokens del reparto del equipo',options:['Plataforma','Contrato','Persona o fondo'],answer:2}]},
     hint:'Fíjate en la etiqueta o en de dónde vienen los tokens.',explanation:'La plataforma guarda tokens de clientes, el contrato es un programa y la cartera del equipo puede decidir vender.'},
    {type:'learn',title:'Por qué preocupa',body:'Una cartera de NUBE tiene 24 millones de tokens: 12 millones €. Si cada día se negocian 3 millones €, su venta equivale a **cuatro días de volumen**.\n\nAdemás, quien tiene muchos tokens decide las votaciones.',takeaway:'Una cartera muy grande puede hundir el precio y decidir votaciones.',
     figure:{kind:'bars',caption:'Ejemplo inventado',labels:['Gran cartera','Volumen de un día'],values:[12,3],unit:'millones €'}},
    {type:'numeric',title:'¿Cuántos días de volumen son?',body:'Una cartera tiene el 5 % de los 300 millones de NUBE. NUBE cuesta 0,50 € y se negocian 2,5 millones € al día. ¿Cuántos días de volumen equivale vender?',answer:3,unit:'días',tolerance:0.01,calculator:true,
     hint:'Calcula el 5 %, pásalo a euros y divide entre el volumen diario.',explanation:'15 millones de NUBE × 0,50 € = 7,5 millones €. 7,5 ÷ 2,5 = 3 días de volumen.'},
    {type:'learn',title:'Leer bien la lista',body:'Las plataformas guardan tokens de muchos clientes y el contrato de fianzas no vende por decisión propia.\n\nDel 70 % de las diez mayores carteras de NUBE, solo **el 25 %** es de personas y fondos que pueden vender.',takeaway:'Descuenta plataformas y contratos para ver la concentración real.',
     figure:{kind:'compare',columns:[{title:'Preocupan menos',tone:'neutral',items:['Plataformas','Contrato de fianzas']},{title:'Preocupan más',tone:'bad',items:['Carteras del equipo','Fondos que compraron barato']}]}},
    {type:'choice',title:'¿Qué conclusión es falsa?',body:'Lucía saca tres conclusiones.',
     activity:{kind:'intruder',instruction:'Toca la equivocada.',options:['Una plataforma guarda tokens de muchos clientes','El contrato de fianzas no vende por decisión propia','Diez carteras con el 70 % son diez personas'],answer:2},
     hint:'Algunas grandes carteras no son de una sola persona.',explanation:'Las diez mayores incluyen plataformas y el contrato de fianzas, que no son personas que decidan vender.'},
    {type:'learn',title:'Concentración y voto',body:'Cada token suele ser un voto, y vota poca gente. En una votación de NUBE se votó con 40 millones de tokens; el equipo, con 30 millones.\n\nEl equipo decidió el **75 % de los votos**.',takeaway:'Con poca participación, quien tiene muchos tokens decide casi todo.',
     figure:{kind:'meter',caption:'Ejemplo inventado',label:'Votos del equipo',min:0,max:100,value:75,unit:' %',zones:[{from:0,to:33,label:'Minoría',tone:'good'},{from:33,to:50,label:'Mucho peso',tone:'warn'},{from:50,to:100,label:'Decide solo',tone:'bad'}]}},
    {type:'choice',title:'Reparte los votos',body:'Se vota con 40 millones de NUBE: un fondo, 22 millones; el equipo, 10; pequeños poseedores, el resto.',
     activity:{kind:'allocate',instruction:'Cada ficha son 2 millones.',labels:['Fondo','Equipo','Pequeños poseedores'],budget:20,tokenUnit:'2 millones de NUBE',answer:[11,5,4]},
     hint:'Divide cada cantidad entre 2 millones; lo que falta es de los pequeños.',explanation:'Fondo 11 fichas, equipo 5 y pequeños poseedores 4. El fondo solo ya supera la mitad de los votos.'}
   ]
  },
  {
   title:'Señales de alarma',
   summary:'Hay señales que deberían frenarte: mucho para los de dentro con bloqueos cortos, recompensas imposibles pagadas con tokens nuevos, muy poca oferta en circulación y permisos ocultos para crear tokens.',
   takeaway:'Una sola señal grave ya justifica no seguir adelante.',
   hook:'Lucía recibe un mensaje: FIESTA «no puede bajar» y paga «un 1.000 % al año». Repasa las alarmas.',
   steps:[
    {type:'learn',title:'Alarmas en el reparto',body:'Señales de alarma: los de dentro tienen **más de la mitad**, los bloqueos duran pocos meses, la tesorería está en una sola cartera y nadie sabe quién es el equipo.\n\nFIESTA cumple las cuatro.',takeaway:'Mucho para los de dentro, sin bloqueos y sin nombres: alarma.',
     figure:{kind:'compare',columns:[{title:'Alarma',tone:'bad',items:['Más del 50 % dentro','Bloqueo de un mes','Equipo anónimo']},{title:'Razonable',tone:'good',items:['Parte moderada dentro','Bloqueo de años','Equipo identificable']}]}},
    {type:'choice',title:'¿Qué datos de FIESTA son alarmas?',body:'Cuatro datos del token.',
     activity:{kind:'grid',instruction:'Marca las tres alarmas.',options:['El 70 % es del equipo y los inversores','El código se puede leer en la red','Los tokens del equipo se liberan en un mes','La tesorería está en la cartera del fundador'],answers:[0,2,3]},
     hint:'Descarta el dato que también tendría un proyecto serio.',explanation:'El 70 % dentro, el bloqueo de un mes y la tesorería del fundador son alarmas. Un código legible es normal.'},
    {type:'learn',title:'Recompensas imposibles',body:'Un **1.000 % al año** solo puede pagarse con tokens nuevos o con dinero de quien llega después. El precio suele hundirse.\n\nCon 100 €, tendrías 11 veces más tokens. Si el precio cae un 95 %, valen 55 €.',takeaway:'Una recompensa enorme pagada con tokens nuevos suele acabar en pérdidas.',
     figure:{kind:'line',caption:'Ejemplo inventado',values:[1,0.8,0.5,0.3,0.15,0.05],labels:['Mes 0','Mes 2','Mes 4','Mes 6','Mes 9','Mes 12'],unit:'€',decimals:2,marks:[{at:5,label:'−95 %'}]}},
    {type:'numeric',title:'¿Cuánto queda de tus 100 €?',body:'Pones 100 € en un token. Al cabo de un año tienes 5 veces los tokens que compraste, pero el precio ha caído un 90 %. ¿Cuántos euros valen?',answer:50,unit:'€',tolerance:0.5,calculator:true,
     hint:'Multiplica 100 € por 5 y después por lo que queda del precio: 0,10.',explanation:'100 × 5 × 0,10 = 50 €. Cinco veces más tokens, cada uno a una décima parte: pierdes la mitad.'},
    {type:'learn',title:'Poca oferta en circulación',body:'En FIESTA solo circula el **5 %** de las unidades. Pocas compras bastan para inflar el precio.\n\nEl 95 % restante llegará después, a menudo a manos de los de dentro, que podrán venderlo.',takeaway:'Muy poca circulación significa mucha oferta por llegar.',
     figure:{kind:'meter',caption:'Ejemplo inventado',label:'Parte de FIESTA que circula',min:0,max:100,value:5,unit:' %',zones:[{from:0,to:30,label:'Poca',tone:'bad'},{from:30,to:70,label:'Media',tone:'warn'},{from:70,to:100,label:'Casi toda',tone:'good'}]}},
    {type:'choice',title:'¿Verdadero o falso?',body:'Sobre FIESTA.',
     activity:{kind:'truth',instruction:'Marca cada frase.',rows:[{label:'Con el 5 % en circulación, el precio es fácil de inflar.',options:['Verdadero','Falso'],answer:0},{label:'Un 1.000 % pagado con tokens nuevos es seguro.',options:['Verdadero','Falso'],answer:1}]},
     hint:'Recuerda qué pasa con el precio cuando se crean muchos tokens.',explanation:'Con poca circulación, pocas compras inflan el precio. Y las recompensas con tokens nuevos diluyen.'},
    {type:'learn',title:'Permisos ocultos',body:'Algunos tokens dejan al creador **acuñar** tokens nuevos, congelar carteras o cambiar comisiones cuando quiera. Con un equipo anónimo, el riesgo es mayor.\n\nEn el mundo 11 aprenderás a revisar esos permisos.',takeaway:'Si el creador puede acuñar o congelar a voluntad, tus tokens dependen de él.',
     figure:{kind:'table',headers:['Señal','Dónde se comprueba'],rows:[['Reparto y bloqueos','Documento técnico'],['Grandes carteras','Explorador de bloques'],['Permisos','Contrato del token']]}},
    {type:'choice',title:'Ordena del más al menos arriesgado',body:'Tres tokens inventados.',
     activity:{kind:'sort',instruction:'Del que más alarmas tiene al que menos.',items:['Anónimo, 70 % dentro, sin bloqueo','Conocido, 35 % dentro, bloqueo de 4 años','Conocido, 55 % dentro, bloqueo de 6 meses'],answer:[0,2,1]},
     hint:'Cuenta las alarmas: anonimato, mucho dentro y bloqueo corto.',explanation:'El primero tiene tres alarmas. El tercero, dos: más de la mitad dentro y bloqueo corto. El segundo, ninguna.'}
   ]
  },
  {
   title:'Caso práctico: la ficha de análisis de NUBE',
   summary:'Lucía reúne lo aprendido en una ficha sobre NUBE: separa lo que crea demanda de lo que añade tokens, pone una nota a cada apartado y escribe qué tendría que pasar para que el token se sostenga.',
   takeaway:'Una buena ficha no dice «compra» o «no compres»: dice qué tendría que pasar y qué riesgos hay.',
   hook:'Lucía quiere todo lo aprendido sobre NUBE en una sola página. Empieza por los flujos del token.',
   steps:[
    {type:'learn',title:'Dibuja los flujos',body:'Lucía separa lo que **crea demanda** de NUBE de lo que añade tokens al mercado.\n\nCrean demanda o retiran tokens los pagos de usuarios, la quema y las fianzas. Añaden tokens las recompensas y los desbloqueos.',takeaway:'Separa lo que crea demanda de lo que añade tokens al mercado.',
     figure:{kind:'flow',caption:'Ejemplo inventado',items:['Usuarios: 6 millones € al año','Quema y fianzas retiran tokens','Recompensas y desbloqueos añaden']}},
    {type:'choice',title:'¿Qué hace cada flujo?',body:'Tres flujos de NUBE.',
     activity:{kind:'classify',instruction:'Elige el grupo de cada uno.',rows:[{label:'Usuarios que pagan el almacenamiento',options:['Crea demanda','Añade tokens'],answer:0},{label:'Recompensas nuevas para proveedores',options:['Crea demanda','Añade tokens'],answer:1},{label:'Desbloqueo de los inversores',options:['Crea demanda','Añade tokens'],answer:1}]},
     hint:'¿Hace que alguien compre o pone tokens nuevos en manos de alguien?',explanation:'Los pagos de usuarios crean demanda. Las recompensas nuevas y los desbloqueos ponen más tokens en el mercado.'},
    {type:'learn',title:'La ficha de NUBE',body:'Lucía resume cada apartado en una línea con una nota: **bien, dudoso o mal**.\n\nLa función de NUBE es clara. Pero la valoración, el reparto, la emisión y, sobre todo, las recompensas dejan dudas.',takeaway:'Una nota por apartado muestra los puntos fuertes y los débiles.',
     figure:{kind:'table',caption:'Ejemplo inventado',headers:['Apartado','Nota'],rows:[['Para qué sirve','Bien'],['Demanda: 25 veces ingresos','Dudoso'],['Emisión: 28 millones netos','Dudoso'],['Recompensas: 25 % de ingresos','Mal']]}},
    {type:'choice',title:'Pon nota a BOSQUE',body:'Otro token inventado.',
     activity:{kind:'table',instruction:'Elige la nota de cada dato.',columnLabels:['Dato','Nota'],rows:[{label:'El 90 % de las recompensas sale de ingresos',options:['Bien','Dudoso','Mal'],answer:0},{label:'Equipo anónimo con el 60 % y sin bloqueo',options:['Bien','Dudoso','Mal'],answer:2},{label:'Capitalización de 40 veces sus ingresos',options:['Bien','Dudoso','Mal'],answer:1}]},
     hint:'Compara cada dato con lo que viste sano o alarmante.',explanation:'Recompensas con ingresos: bien. Equipo anónimo con el 60 % sin bloqueo: mal. 40 veces los ingresos: dudoso.'},
    {type:'learn',title:'Qué tendría que pasar',body:'En vez de «sube» o «baja», Lucía escribe **qué tendría que pasar**.\n\nLos proveedores reciben 20 millones € al año y solo 5 salen de ingresos. Los ingresos tendrían que multiplicarse por cuatro. Eso se puede seguir mes a mes.',takeaway:'Convierte la ficha en condiciones concretas que puedas comprobar.',
     figure:{kind:'compare',columns:[{title:'Tendría que pasar',tone:'good',items:['Ingresos por cuatro','Usuarios sin premios']},{title:'Lo empeoraría',tone:'bad',items:['El uso no crece','Ventas en los desbloqueos']}]}},
    {type:'numeric',title:'¿Por cuánto deben multiplicarse?',body:'Los proveedores de otro token reciben 18 millones € al año y solo 4,5 millones salen de ingresos. ¿Por cuánto deben multiplicarse los ingresos para pagarlo todo?',answer:4,unit:'veces',tolerance:0.01,calculator:true,
     hint:'Divide las recompensas totales entre la parte que pagan los ingresos.',explanation:'18 ÷ 4,5 = 4. Así las recompensas dejarían de depender de crear tokens nuevos.'},
    {type:'learn',title:'Lo que has aprendido',body:'Ya sabes estudiar la economía de un token: su función, su demanda, su reparto, la presión de venta, las recompensas y las alarmas.\n\nEn el siguiente mundo verás los **contratos inteligentes**, los programas que hacen funcionar los tokens.',takeaway:'Ya sabes analizar la economía de un token; ahora toca entender sus programas.',
     figure:{kind:'timeline',events:[{when:'1–2',label:'Función y demanda'},{when:'3–5',label:'Reparto, emisión y recompensas'},{when:'6–9',label:'Recompras, uso, carteras y alarmas'},{when:'10',label:'La ficha de NUBE',highlight:true}]}},
    {type:'match',title:'Une cada pregunta con su dato',body:'Tres preguntas de la ficha.',pairs:[{left:'¿Hay demanda real?',right:'Ingresos frente a capitalización'},{left:'¿Se sostienen las recompensas?',right:'Parte que sale de ingresos'},{left:'¿Mandan pocos?',right:'Mayores carteras'}],
     hint:'Recuerda qué dato usaste en cada lección.',explanation:'La demanda se mide con ingresos frente a capitalización, las recompensas con su parte de ingresos y el poder con la concentración.'}
   ]
  }
 ],
 exam:[
  {type:'choice',title:'¿Hace falta el token?',body:'Una app de reservas inventada crea un token para pagar las reservas, pero acepta también tarjeta al mismo precio y el token no tiene otra función. ¿Qué es más razonable pensar?',options:['El token es imprescindible para la app','El token podría sobrar: el servicio funciona igual con euros','El token subirá porque la app es popular'],answer:1,explanation:'Si el servicio funciona igual cobrando en euros, el token aporta poco y puede ser prescindible. La popularidad de la app no se traslada sola al token.',review:0},
  {type:'numeric',title:'Capitalización frente a ingresos',body:'Un token inventado tiene una capitalización de 90 millones € y su servicio ingresa 3 millones € al año. ¿Cuántas veces sus ingresos vale su capitalización?',answer:30,unit:'veces',tolerance:0.01,explanation:'90 ÷ 3 = 30 veces. El precio depende de que el uso crezca mucho en el futuro.',review:1},
  {type:'choice',title:'La parte de la comunidad',body:'El reparto de un token reserva un 40 % «para la comunidad», que se pagará durante ocho años como recompensas a quienes mantienen la red. ¿Qué significa?',options:['Que se regala el 40 % a los usuarios desde el primer día','Que es emisión futura que irá llegando al mercado poco a poco','Que esos tokens nunca se podrán vender'],answer:1,explanation:'Las recompensas para la comunidad se crean y reparten con el tiempo a cambio de un trabajo. Es emisión futura, y quien la recibe puede venderla.',review:2},
  {type:'numeric',title:'Presión de venta',body:'Los proveedores de un token reciben 40 millones de tokens nuevos al año y venden la mitad. El token cuesta 0,25 €. ¿Cuántos millones de euros salen a la venta cada año?',answer:5,unit:'millones €',tolerance:0.01,explanation:'La mitad de 40 millones son 20 millones de tokens. × 0,25 € = 5 millones € de ventas al año.',review:3},
  {type:'choice',title:'De dónde sale la recompensa',body:'Un token anuncia un 25 % anual. Un 5 % sale de comisiones pagadas por usuarios y un 20 % de tokens nuevos. ¿Qué parte crea valor sin diluir a nadie?',options:['El 25 % completo','El 5 % que sale de las comisiones','El 20 % que sale de tokens nuevos'],answer:1,explanation:'Solo las comisiones traen dinero de fuera. Los tokens nuevos reparten más unidades del mismo conjunto y diluyen a quien no los recibe.',review:4},
  {type:'numeric',title:'Aumento neto de la oferta',body:'Un token emite 60 millones de unidades al año y quema 15 millones con recompras. ¿En cuántos millones aumenta su oferta cada año?',answer:45,unit:'millones',tolerance:0.01,explanation:'60 − 15 = 45 millones. La recompra reduce el aumento, pero la oferta sigue creciendo.',review:5},
  {type:'choice',title:'Más usuarios, precio más bajo',body:'Los usuarios de un servicio se duplican, pero el precio de su token baja. ¿Cuál puede ser la explicación?',options:['Los usuarios pagan en euros y nadie necesita guardar el token','El precio de un token siempre sube con los usuarios','Hay un error en los datos, porque eso es imposible'],answer:0,explanation:'Si el token solo pasa de mano en mano o la oferta crece más que la demanda, el precio puede bajar aunque el uso crezca.',review:6},
  {type:'multi',title:'Leer las mayores carteras',body:'Las diez mayores carteras de un token tienen el 80 % del circulante. Marca las que NO son personas que puedan vender por decisión propia.',options:['Una plataforma de intercambio con depósitos de miles de clientes','El contrato que guarda las fianzas de la red','La cartera que recibió los tokens del fundador'],answers:[0,1],explanation:'Una plataforma guarda tokens de sus clientes y el contrato de fianzas es un programa. La cartera del fundador sí puede vender cuando quiera.',review:7},
  {type:'match',title:'Cada señal con su riesgo',body:'Relaciona cada señal de alarma con el riesgo que supone.',pairs:[{left:'Recompensas del 1.000 % anual',right:'Dilución y caída del precio'},{left:'Solo circula el 3 % de las unidades',right:'Mucha oferta por llegar'},{left:'El creador puede acuñar tokens',right:'Puede crear unidades cuando quiera'}],explanation:'Las recompensas enormes se pagan con tokens nuevos que diluyen; una circulación mínima anuncia muchas unidades por llegar; y el permiso de acuñar deja tus tokens en manos del creador.',review:8},
  {type:'order',title:'La ficha de análisis',body:'Ordena los pasos para analizar la economía de un token.',items:['Escribe qué tendría que pasar para que se sostenga','Averigua para qué sirve el token','Revisa reparto, emisión y recompensas'],answer:[1,2,0],explanation:'Primero se entiende para qué sirve el token; después se estudian reparto, emisión y recompensas; y al final se convierte todo en condiciones concretas.',review:9}
 ],
 sources:[
  {title:'CNMV · criptoactivos',url:'https://www.cnmv.es/portal/criptoactivos/criptoactivos.aspx'},
  {title:'Banco de España · advertencias sobre criptoactivos',url:'https://www.bde.es/wbe/es/para-ciudadano/gestiones/consulta-criptoactivos/'}
 ]
};
