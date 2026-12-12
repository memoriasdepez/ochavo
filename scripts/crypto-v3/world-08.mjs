// Mundo 8 · Oferta, capitalización y desbloqueos de tokens
// Hilo conductor: Lucía ve en su app el token inventado FARO a 0,002 € y Marcos cree que es
// «baratísimo». Lucía aprende a mirar cuántas unidades hay, cuánto vale el conjunto y cuántas
// faltan por llegar. FARO, ROBLE, PALMA y NOVA son tokens inventados; todas sus cifras son ejemplos.
//
// Datos fijos de FARO usados en todo el mundo (inventados):
//   precio 0,002 € · circulante 500.000 millones · total 800.000 millones · máxima 1 millón de millones
//   capitalización 1.000 millones € · FDV 2.000 millones €
//   bloqueados 300.000 millones = equipo 150.000 + inversores 90.000 + tesorería 60.000
//   por crear 200.000 millones (recompensas a la comunidad, 25.000 millones al año)
// Datos fijos de ROBLE: precio 40 € · circulante 20 millones · total 22 millones · máxima 25 millones
//   capitalización 800 millones € · FDV 1.000 millones €
export default {
 world:{title:'Oferta, capitalización y desbloqueos de tokens',short:'Oferta y capitalización',sub:'Mercado y economía de los tokens'},
 lessons:[
  {
   title:'Un precio bajo no significa barato',
   summary:'El precio de una unidad no dice si un token es grande o pequeño, caro o barato. Depende de cuántas unidades existen. Para comparar hay que mirar cuánto vale el conjunto.',
   takeaway:'El precio por unidad, solo, no dice si algo es caro o barato.',
   hook:'FARO cuesta 0,002 €. Marcos: «Con 100 € compras 50.000. Si llega a 1 €, tendrás 50.000 €».',
   steps:[
    {type:'learn',title:'La misma pizza, más trozos',body:'Una pizza de 12 € cortada en 4 trozos da 3 € por trozo. Cortada en 12, da 1 € por trozo.\n\nLa pizza vale lo mismo. Con un token pasa igual: **el precio de una unidad depende de cuántas hay**.',takeaway:'El precio de una unidad depende de en cuántas partes se divide el conjunto.',
     figure:{kind:'table',headers:['Trozos','Precio por trozo','Pizza'],rows:[['4','3 €','12 €'],['12','1 €','12 €']]}},
    {type:'numeric',title:'¿Cuántos FARO compra con 100 €?',body:'FARO cuesta 0,002 € por unidad. Marcos quiere poner 100 €. Sin comisiones, ¿cuántas unidades recibiría?',answer:50000,unit:'FARO',tolerance:0.5,calculator:true,
     hint:'Divide el dinero entre el precio de una unidad: 100 ÷ 0,002.',explanation:'100 ÷ 0,002 = 50.000 FARO. Tener muchas unidades parece mucho, pero importa cuánto vale el conjunto.'},
    {type:'learn',title:'Mira el valor del conjunto',body:'Para saber el tamaño de un token, multiplica su precio por las unidades que circulan.\n\nFARO: 0,002 € × 500.000 millones = **1.000 millones €**. ROBLE: 40 € × 20 millones = 800 millones €. El más barato es el más grande.',takeaway:'Precio por unidades: así se compara el tamaño de dos tokens.',
     figure:{kind:'bars',caption:'Ejemplo inventado',labels:['FARO · 0,002 €','ROBLE · 40 €'],values:[1000,800],unit:'millones €'}},
    {type:'choice',title:'¿Verdadero o falso?',body:'FARO vale 1.000 millones € en conjunto; ROBLE, 800 millones €.',
     activity:{kind:'truth',instruction:'Marca cada frase.',rows:[{label:'FARO es más pequeño porque su precio es menor.',options:['Verdadero','Falso'],answer:1},{label:'Para comparar, multiplico precio por unidades.',options:['Verdadero','Falso'],answer:0}]},
     hint:'Mira el valor del conjunto, no el precio de una unidad.',explanation:'FARO es más grande aunque su precio sea menor. Para comparar tamaños hay que multiplicar precio por unidades en circulación.'},
    {type:'learn',title:'El sueño de llegar a 1 €',body:'Para que FARO pase de 0,002 € a 1 €, su precio tendría que multiplicarse por 500. El conjunto pasaría a valer **500.000 millones €**.\n\nEso exige que entre muchísimo dinero nuevo. Un precio bajo no lo hace más fácil.',takeaway:'Multiplicar el precio exige multiplicar el valor de todo el conjunto.',
     figure:{kind:'bars',caption:'Ejemplo inventado',labels:['Hoy','Si costara 1 €'],values:[1000,500000],unit:'millones €'}},
    {type:'choice',title:'¿Por cuánto se multiplica el conjunto?',body:'Marcos se conforma con que FARO pase de 0,002 € a 0,01 €. Las unidades no cambian. ¿Por cuánto tendría que multiplicarse el valor del conjunto?',
     activity:{kind:'slider',instruction:'Mueve el control.',min:1,max:20,step:1,initial:10,answer:5,unit:'veces'},
     hint:'Divide el precio deseado entre el actual: 0,01 ÷ 0,002.',explanation:'0,01 ÷ 0,002 = 5. El conjunto pasaría de 1.000 a 5.000 millones €: harían falta miles de millones nuevos.'},
    {type:'learn',title:'Muchas unidades a propósito',body:'Algunos proyectos crean muchísimas unidades para que el precio **parezca bajo** y atraer a quien piensa «puede multiplicarse».\n\nPero lo que importa es cuánto vale el conjunto y cuántas unidades faltan por llegar.',takeaway:'Un precio muy bajo puede ser solo efecto de crear muchas unidades.',
     figure:{kind:'compare',columns:[{title:'Marcos mira',tone:'bad',items:['El precio de una unidad','Unidades por 100 €']},{title:'Lucía mira',tone:'good',items:['Unidades que existen','Valor del conjunto']}]}},
    {type:'choice',title:'¿Qué pregunta no ayuda?',body:'Lucía apunta preguntas para estudiar FARO.',
     activity:{kind:'intruder',instruction:'Toca la pregunta inútil.',options:['¿Cuántas unidades existen?','¿Cuántas saldrán en el futuro?','¿Cuántas me llevo con 100 €?'],answer:2},
     hint:'Una pregunta solo depende del precio por unidad.',explanation:'Cuántas te llevas con 100 € solo depende del precio por unidad. Las otras dos ayudan a saber cuánto vale el conjunto.'}
   ]
  },
  {
   title:'Oferta en circulación',
   summary:'La oferta circulante son las unidades que el público puede comprar y vender hoy. No incluye las bloqueadas ni las que aún no existen. Cambia con el tiempo y cada web puede contarla distinto.',
   takeaway:'La oferta circulante son las unidades que se pueden negociar hoy.',
   hook:'La ficha de FARO muestra tres cifras de oferta. Lucía empieza por la primera: «en circulación».',
   steps:[
    {type:'learn',title:'Las unidades que se mueven hoy',body:'La **oferta circulante** son las unidades que el público puede comprar y vender ahora mismo.\n\nNo cuenta las bloqueadas ni las que aún no se han creado. En FARO circulan 500.000 millones.',takeaway:'Circulante: lo que el público puede comprar y vender ahora.',
     terms:[{word:'Oferta circulante',meaning:'Unidades de un token en manos del público que se pueden negociar hoy.'}],
     figure:{kind:'donut',caption:'Ejemplo inventado',labels:['Circulan','Bloqueadas','Por crear'],values:[50,30,20],unit:' %',center:'FARO'}},
    {type:'choice',title:'¿Circula o no?',body:'Tres grupos de unidades de FARO.',
     activity:{kind:'classify',instruction:'Elige el grupo de cada uno.',rows:[{label:'Los FARO que Lucía puede comprar hoy',options:['Circulante','No circulante'],answer:0},{label:'FARO del equipo bloqueados hasta 2028',options:['Circulante','No circulante'],answer:1},{label:'Reserva de la fundación que no se puede vender',options:['Circulante','No circulante'],answer:1}]},
     hint:'¿Podría alguien venderlo hoy mismo?',explanation:'Lo que el público puede vender hoy circula. Lo bloqueado para el equipo o la fundación no circula hasta que se libere.'},
    {type:'learn',title:'Qué parte circula ya',body:'Divide lo que circula entre la oferta máxima. En FARO: 500.000 millones de 1 millón de millones, **el 50 %**.\n\nLa otra mitad todavía tiene que llegar. Cuanto más bajo es ese porcentaje, más unidades nuevas vendrán.',takeaway:'Un porcentaje circulante bajo avisa de que llegarán muchas unidades.',
     figure:{kind:'meter',caption:'Ejemplo inventado',label:'Parte de FARO que circula',min:0,max:100,value:50,unit:' %',zones:[{from:0,to:30,label:'Poca',tone:'bad'},{from:30,to:70,label:'Media',tone:'warn'},{from:70,to:100,label:'Casi toda',tone:'good'}]}},
    {type:'numeric',title:'¿Qué porcentaje de PALMA circula?',body:'PALMA es otro token inventado. Circulan 120 millones de unidades y la oferta máxima es de 400 millones. ¿Qué porcentaje circula?',answer:30,unit:'%',tolerance:0.5,calculator:true,
     hint:'Divide lo que circula entre la máxima y multiplica por 100.',explanation:'120 ÷ 400 = 0,30: un 30 %. El 70 % restante todavía tiene que llegar al mercado.'},
    {type:'learn',title:'Una cifra que cambia',body:'La oferta circulante **sube** cuando se liberan unidades bloqueadas o la red crea unidades nuevas.\n\nY baja si el proyecto destruye unidades, algo que se llama quemar.',takeaway:'Desbloqueos y emisión suben la oferta circulante; las quemas la bajan.',
     figure:{kind:'line',caption:'Miles de millones, inventado',values:[300,400,500,650,800],labels:['−2 años','−1 año','Hoy','+1 año','+2 años'],marks:[{at:2,label:'Hoy: 500'}]}},
    {type:'choice',title:'¿Sube o baja?',body:'Tres cosas que pueden pasar con FARO.',
     activity:{kind:'truth',instruction:'Elige en cada fila.',rows:[{label:'Se liberan tokens del equipo',options:['Sube','Baja'],answer:0},{label:'El proyecto quema tokens que circulaban',options:['Sube','Baja'],answer:1},{label:'La red crea unidades para recompensas',options:['Sube','Baja'],answer:0}]},
     hint:'¿Cada hecho añade unidades al mercado o las retira?',explanation:'Liberar tokens y crear unidades nuevas suben la oferta circulante. Quemar tokens que circulaban la baja.'},
    {type:'learn',title:'Cada web cuenta a su manera',body:'Las webs de datos y la documentación del proyecto muestran la oferta circulante. Pero **cada web decide qué cuenta**, así que las cifras pueden no coincidir.\n\nSi difieren, mira en la documentación qué está bloqueado.',takeaway:'Si dos webs no coinciden, comprueba qué cuenta cada una.',
     figure:{kind:'table',caption:'Ejemplo inventado',headers:['Fuente','Circulante'],rows:[['Web A','500.000 millones'],['Web B','480.000 millones'],['Documentación','500.000 millones']]}},
    {type:'choice',title:'¿Qué debería hacer Lucía?',body:'Dos webs dan cifras distintas de oferta circulante para FARO.',
     activity:{kind:'clues',instruction:'Elige. Puedes abrir pistas.',clues:['Cada web decide qué cuenta como circulante.','La documentación explica qué está bloqueado.'],options:['Quedarse con la cifra más baja','Mirar en la documentación qué cuenta cada web','Fijarse solo en el precio'],answer:1},
     hint:'La diferencia viene de cómo se cuenta. ¿Dónde se explica?',explanation:'Las diferencias vienen de qué cuenta cada web como bloqueado, y la documentación lo aclara. Elegir la cifra que más gusta no ayuda.'}
   ]
  },
  {
   title:'Oferta total y oferta máxima',
   summary:'Además de la circulante, hay oferta total (las unidades que ya existen, bloqueadas o no) y oferta máxima (el límite que fija el programa). Algunas monedas no tienen máximo y en algunos tokens alguien puede crear más.',
   takeaway:'Circulante ≤ total ≤ máxima: tres cifras que responden a tres preguntas.',
   hook:'En la ficha de FARO quedan dos cifras: oferta total y oferta máxima. ¿En qué se diferencian?',
   steps:[
    {type:'learn',title:'Tres cifras, tres preguntas',body:'Circulante: ¿cuántas unidades se negocian hoy? Total: ¿cuántas existen ya, incluidas las bloqueadas? Máxima: ¿cuántas podrán existir como mucho?\n\nSiempre se cumple: **circulante ≤ total ≤ máxima**.',takeaway:'Circulante, total y máxima: hoy, ya creadas y límite final.',
     terms:[{word:'Oferta total',meaning:'Unidades ya creadas, estén bloqueadas o en circulación.'},{word:'Oferta máxima',meaning:'Número máximo de unidades que podrán existir según las reglas del token.'}],
     figure:{kind:'donut',caption:'Miles de millones, inventado',labels:['Circulan','Bloqueadas','Por crear'],values:[500,300,200],center:'Máximo: 1.000'}},
    {type:'match',title:'Une cada cifra con su pregunta',body:'Las tres cifras de oferta.',pairs:[{left:'Se negocian hoy',right:'Oferta circulante'},{left:'Ya existen, bloqueadas o no',right:'Oferta total'},{left:'Límite que podrá existir',right:'Oferta máxima'}],
     hint:'De menor a mayor: hoy, ya creadas y límite.',explanation:'La circulante es lo que se negocia hoy; la total suma lo bloqueado; la máxima es el límite final.'},
    {type:'learn',title:'Monedas sin máximo',body:'Bitcoin tiene un máximo de 21 millones. Ethereum no tiene máximo fijo: sigue creando ETH para pagar a quienes validan la red.\n\nNo tener máximo no es bueno ni malo por sí solo. Importa **a qué ritmo** se crean unidades.',takeaway:'Sin máximo no significa sin valor: importa el ritmo de creación.',
     figure:{kind:'compare',columns:[{title:'Bitcoin',tone:'neutral',items:['Máximo: 21 millones','Cada vez crea menos']},{title:'Ethereum',tone:'neutral',items:['Sin máximo fijo','Crea ETH para validadores']}]}},
    {type:'choice',title:'¿Verdadero o falso?',body:'Piensa en Bitcoin, Ethereum y FARO.',
     activity:{kind:'truth',instruction:'Marca cada frase.',rows:[{label:'Sin oferta máxima, una moneda no vale nada.',options:['Verdadero','Falso'],answer:1},{label:'La máxima puede ser mayor que la total.',options:['Verdadero','Falso'],answer:0}]},
     hint:'Recuerda Ethereum y las unidades de FARO que aún no existen.',explanation:'No tener máximo no quita el valor: importa el ritmo de emisión. Y la máxima suele ser mayor que la total porque faltan unidades por crear.'},
    {type:'learn',title:'Bloqueadas y por crear',body:'Con las tres cifras calculas dos datos: bloqueadas = total − circulante, y **por crear = máxima − total**.\n\nPALMA: circulan 120 millones, existen 300 y el máximo es 400. Hay 180 millones bloqueados y 100 por crear.',takeaway:'Restando las tres cifras sabes cuántas están bloqueadas y cuántas faltan.',
     figure:{kind:'table',caption:'Millones, ejemplo inventado',headers:['Dato','Cálculo','Resultado'],rows:[['Bloqueadas','300 − 120','180'],['Por crear','400 − 300','100']]}},
    {type:'numeric',title:'¿Cuántos ROBLE faltan por crear?',body:'De ROBLE circulan 20 millones de unidades. La oferta total es de 22 millones y la máxima, de 25 millones. ¿Cuántos millones faltan por crear?',answer:3,unit:'millones',tolerance:0.01,calculator:true,
     hint:'Por crear es la máxima menos la total.',explanation:'25 − 22 = 3 millones por crear. Además, hay 22 − 20 = 2 millones creados pero bloqueados.'},
    {type:'learn',title:'¿Quién puede cambiar el máximo?',body:'En Bitcoin, cambiar el máximo exigiría que casi toda la red aceptara la nueva regla.\n\nEn cambio, algunos tokens dejan que el equipo **acuñe** unidades cuando quiera. Entonces el «máximo» vale poco.',takeaway:'Un máximo que el equipo puede cambiar a voluntad no protege de nada.',
     terms:[{word:'Acuñar',meaning:'Crear unidades nuevas de un token. En inglés, mint.'}]},
    {type:'choice',title:'¿Qué cifra es cada una?',body:'Completa la ficha de FARO.',
     activity:{kind:'diagram',instruction:'Elige la cifra de cada casilla.',rows:[{label:'Se puede comprar hoy',options:['500.000 millones','800.000 millones','1 millón de millones'],answer:0},{label:'Ya creadas, bloqueadas o no',options:['500.000 millones','800.000 millones','1 millón de millones'],answer:1},{label:'Límite final',options:['500.000 millones','800.000 millones','1 millón de millones'],answer:2}]},
     hint:'La cifra más pequeña es la de hoy y la más grande, el límite.',explanation:'Circulan 500.000 millones, existen 800.000 millones y el máximo es 1 millón de millones.'}
   ]
  },
  {
   title:'Cómo se calcula la capitalización',
   summary:'La capitalización de mercado es el precio de una unidad por la oferta circulante. Sirve para comparar el tamaño de tokens, pero no es dinero que haya entrado ni lo que se cobraría vendiéndolo todo.',
   takeaway:'Capitalización = precio × oferta circulante. Es una foto, no dinero guardado.',
   hook:'Marcos insiste en que ROBLE es «más grande» que FARO porque cuesta 40 €. Lucía lo calcula.',
   steps:[
    {type:'learn',title:'Precio por unidades que circulan',body:'La **capitalización de mercado** es el precio de una unidad por la oferta circulante.\n\nFARO: 0,002 € × 500.000 millones = 1.000 millones €. ROBLE: 40 € × 20 millones = 800 millones €.',takeaway:'Capitalización = precio × oferta circulante.',
     terms:[{word:'Capitalización de mercado',meaning:'Precio de una unidad por la oferta circulante. Mide el tamaño de un token al precio actual.'}],
     figure:{kind:'table',caption:'Ejemplo inventado',headers:['Token','Precio','Capitalización'],rows:[['FARO','0,002 €','1.000 millones €'],['ROBLE','40 €','800 millones €']]}},
    {type:'numeric',title:'¿Cuál es la capitalización de PALMA?',body:'PALMA cuesta 2,50 € y circulan 120 millones de unidades. ¿Cuál es su capitalización, en millones de euros?',answer:300,unit:'millones €',tolerance:0.5,calculator:true,
     hint:'Multiplica 2,50 por 120: el resultado ya está en millones.',explanation:'2,50 € × 120 millones = 300 millones €. PALMA es el más pequeño de los tres, aunque su precio esté en medio.'},
    {type:'learn',title:'Se ordena por capitalización',body:'Las webs de datos ordenan las criptomonedas **por capitalización**, no por precio.\n\nUn token de 0,002 € puede estar muy por encima de otro de 40 €. Para comparar, calcula siempre precio × oferta circulante.',takeaway:'Para comparar tamaños, ordena por capitalización, nunca por precio.',
     figure:{kind:'bars',caption:'Ejemplo inventado',labels:['FARO · 0,002 €','ROBLE · 40 €','PALMA · 2,50 €'],values:[1000,800,300],unit:'millones €'}},
    {type:'choice',title:'Ordena de mayor a menor tamaño',body:'Precio × unidades en circulación de tres tokens inventados.',
     activity:{kind:'sort',instruction:'Del más grande al más pequeño.',items:['A: 0,50 € × 1.000 millones','B: 100 € × 2 millones','C: 0,01 € × 80.000 millones'],answer:[2,0,1]},
     hint:'Calcula cada producto: el más barato puede ser el mayor.',explanation:'C vale 800 millones €, A 500 millones € y B 200 millones €. El de 100 € por unidad es el más pequeño.'},
    {type:'learn',title:'No es dinero guardado',body:'La capitalización **no es** el dinero invertido ni lo que se cobraría vendiéndolo todo. Es el último precio por todas las unidades.\n\nSi alguien compra unos pocos ROBLE a 42 €, la capitalización sube 40 millones €. Y si todos vendieran, el precio se hundiría.',takeaway:'La capitalización es una foto del último precio, no una caja con dinero.',
     figure:{kind:'flow',caption:'Ejemplo inventado',items:['Alguien compra unos ROBLE a 42 €','El último precio pasa a 42 €','La capitalización sube a 840 millones €']}},
    {type:'choice',title:'Corrige a Marcos',body:'Cada frase tiene una expresión equivocada.',
     activity:{kind:'repair',instruction:'Elige la expresión correcta.',rows:[{label:'La capitalización es el dinero invertido.',wrongWord:'el dinero invertido',options:['precio × circulante','el dinero del proyecto'],answer:0},{label:'Si todos vendieran, cobrarían toda la capitalización.',wrongWord:'toda',options:['más que','mucho menos que'],answer:1}]},
     hint:'Piensa qué le pasa al precio si todos venden a la vez.',explanation:'La capitalización es el último precio por las unidades que circulan. Si todos vendieran, el precio caería y cobrarían mucho menos.'},
    {type:'learn',title:'Mira también el volumen',body:'Con **poco volumen**, unas pocas compras pueden inflar la capitalización.\n\nPor eso, junto a ella, mira cuánto se negocia cada día. Una capitalización alta con poco volumen es una foto poco fiable.',takeaway:'Con poco volumen, la capitalización puede inflarse con muy poco dinero.',
     figure:{kind:'bars',caption:'Volumen diario, inventado',labels:['Mucho volumen','Poco volumen'],values:[20000000,50000],unit:'€'}},
    {type:'choice',title:'¿Qué token es el más grande?',body:'Barras: precio por unidad. Circulan: A, 30.000 millones; B, 50 millones; C, 1 millón.',
     activity:{kind:'hotspot',instruction:'Toca el de más capitalización.',options:['Token A','Token B','Token C'],values:[0.02,5,120],axis:'Precio por unidad',unit:'€',answer:0},
     hint:'La barra más alta es el precio más alto, no el token más grande.',explanation:'A: 0,02 × 30.000 millones = 600 millones €. B: 250 millones €. C: 120 millones €. El más barato es el más grande.'}
   ]
  },
  {
   title:'La valoración totalmente diluida',
   summary:'La valoración totalmente diluida multiplica el precio por la oferta máxima: lo que valdría el token con todas sus unidades al precio de hoy. Su distancia con la capitalización avisa de cuántas unidades faltan por llegar.',
   takeaway:'Si la valoración diluida es muy superior a la capitalización, faltan muchas unidades por llegar.',
   hook:'Junto a la capitalización de FARO, Lucía ve otra cifra el doble de grande: «FDV: 2.000 millones €».',
   steps:[
    {type:'learn',title:'Si existieran todas las unidades',body:'La **valoración totalmente diluida** (FDV) es el precio por la oferta máxima.\n\nFARO: 0,002 € × 1 millón de millones = 2.000 millones €. Es lo que valdría el conjunto si ya existieran todas las unidades, al precio de hoy.',takeaway:'Valoración totalmente diluida = precio × oferta máxima.',
     terms:[{word:'Valoración totalmente diluida',meaning:'Precio de una unidad por la oferta máxima. En inglés, fully diluted valuation (FDV).'}],
     figure:{kind:'bars',caption:'Ejemplo inventado',labels:['Capitalización','Valoración diluida'],values:[1000,2000],unit:'millones €'}},
    {type:'numeric',title:'¿Cuál es la valoración diluida de ROBLE?',body:'ROBLE cuesta 40 € y su oferta máxima es de 25 millones de unidades. ¿Cuál es su valoración totalmente diluida, en millones de euros?',answer:1000,unit:'millones €',tolerance:0.5,calculator:true,
     hint:'Usa la oferta máxima, no la circulante: 40 × 25.',explanation:'40 € × 25 millones = 1.000 millones €. Su capitalización es de 800 millones €: casi todo ROBLE circula ya.'},
    {type:'learn',title:'La distancia entre las dos',body:'Si capitalización y valoración diluida se parecen, casi todo circula ya. Si la diluida es mucho mayor, **la mayoría de unidades aún no ha llegado**.\n\nEn FARO, la capitalización es la mitad de la diluida: circula el 50 %.',takeaway:'Capitalización ÷ valoración diluida = parte que ya circula.',
     figure:{kind:'donut',caption:'Ejemplo inventado',labels:['Ya circula','Falta por llegar'],values:[50,50],unit:' %',center:'FARO'}},
    {type:'choice',title:'¿Qué parte de NOVA circula?',body:'NOVA, un token inventado, tiene una capitalización de 50 millones € y una valoración diluida de 500 millones €. ¿Qué porcentaje de sus unidades circula?',
     activity:{kind:'slider',instruction:'Mueve el control.',min:0,max:100,step:5,initial:50,answer:10,unit:'%'},
     hint:'Divide la capitalización entre la valoración diluida.',explanation:'50 ÷ 500 = 0,10: un 10 %. Nueve de cada diez unidades de NOVA todavía tienen que llegar.'},
    {type:'learn',title:'Más unidades, precio más bajo',body:'Cuando llegan unidades nuevas, alguien tiene que comprarlas. Si no entra dinero nuevo, **cada unidad vale menos**.\n\nNOVA cuesta 0,40 €. Si su oferta circulante se duplica con la misma capitalización, pasa a 0,20 €.',takeaway:'Más unidades sin dinero nuevo significa un precio más bajo por unidad.',
     figure:{kind:'line',caption:'Ejemplo inventado',values:[0.40,0.32,0.27,0.23,0.20],labels:['Hoy','+25 %','+50 %','+75 %','×2'],unit:'€',decimals:2,marks:[{at:4,label:'0,20 €'}]}},
    {type:'choice',title:'¿Cuál será el nuevo precio?',body:'Un token inventado cuesta 0,60 €. Su oferta circulante se triplica y no entra dinero nuevo: la capitalización se queda igual. ¿Cuál será el nuevo precio por unidad?',
     activity:{kind:'short',instruction:'Escribe el precio en euros.',answer:0.2,unit:'€',tolerance:0.005},
     hint:'El triple de unidades para el mismo valor: cada una vale un tercio.',explanation:'0,60 ÷ 3 = 0,20 €. La misma capitalización repartida entre el triple de unidades.'},
    {type:'learn',title:'Míralas siempre juntas',body:'La capitalización mide el tamaño de hoy; la valoración diluida, el tamaño con todas las unidades.\n\nSi la diluida es varias veces la capitalización, pregunta **cuándo llegarán esas unidades y quién las recibirá**.',takeaway:'Mira siempre capitalización y valoración diluida juntas.'},
    {type:'choice',title:'¿Qué cifra necesita Lucía?',body:'Tres preguntas sobre FARO.',
     activity:{kind:'table',instruction:'Completa la tabla.',columnLabels:['Pregunta','Cifra'],rows:[{label:'¿Cuánto vale hoy lo que se negocia?',options:['Capitalización','Valoración diluida','Oferta circulante'],answer:0},{label:'¿Cuánto valdría con todas las unidades?',options:['Capitalización','Valoración diluida','Oferta circulante'],answer:1},{label:'¿Cuántas unidades se compran hoy?',options:['Capitalización','Valoración diluida','Oferta circulante'],answer:2}]},
     hint:'Dos preguntas piden euros y una pide unidades.',explanation:'Lo que se negocia hoy, en euros, es la capitalización; con todas las unidades, la valoración diluida; las unidades de hoy, la oferta circulante.'}
   ]
  },
  {
   title:'Emisión de nuevas unidades',
   summary:'Muchas redes crean unidades nuevas cada año para pagar recompensas. Esa emisión hace crecer la oferta y reduce tu parte del total. Si la demanda no crece igual, el precio por unidad tiende a bajar.',
   takeaway:'La emisión reparte el mismo valor entre más unidades si la demanda no crece.',
   hook:'Marcos guarda sus ROBLE sin tocarlos. La red crea unidades nuevas cada año. ¿Le afecta?',
   steps:[
    {type:'learn',title:'Unidades nuevas cada año',body:'Muchas redes crean unidades nuevas para pagar a quienes las mantienen, como mineros o validadores. Se llama **emisión** y se mide en % anual.\n\nCon un 5 % anual, 100 millones de unidades pasan a 105 millones en un año.',takeaway:'La emisión es la creación de unidades nuevas, normalmente en % anual.',
     terms:[{word:'Emisión',meaning:'Creación de unidades nuevas de un token según sus reglas. En % anual se llama también inflación del token.'}],
     figure:{kind:'line',caption:'Millones, ejemplo inventado',values:[100,105,110.25,115.76,121.55],labels:['Hoy','Año 1','Año 2','Año 3','Año 4'],decimals:1,marks:[{at:4,label:'121,6'}]}},
    {type:'numeric',title:'¿Cuántas unidades habrá en un año?',body:'Un token inventado tiene 200 millones de unidades y una emisión del 4 % anual. ¿Cuántos millones habrá dentro de un año?',answer:208,unit:'millones',tolerance:0.01,calculator:true,
     hint:'Calcula el 4 % de 200 y súmalo.',explanation:'El 4 % de 200 millones son 8 millones. 200 + 8 = 208 millones de unidades.'},
    {type:'learn',title:'Tu parte se hace más pequeña',body:'Si se crean unidades nuevas y tú no recibes ninguna, **tu parte del total baja**. Se llama dilución.\n\nMarcos tiene 10.000 de 1.000.000 de unidades: el 1 %. Si pasa a haber 1.250.000, su parte baja al 0,8 %.',takeaway:'Si no recibes las unidades nuevas, tu porcentaje del total baja.',
     terms:[{word:'Dilución',meaning:'Reducción de tu parte del total porque se crean unidades nuevas que no recibes.'}],
     figure:{kind:'table',caption:'Ejemplo inventado',headers:['Momento','Total','Parte de Marcos'],rows:[['Antes','1.000.000','1 %'],['Después','1.250.000','0,8 %']]}},
    {type:'choice',title:'¿Qué parte tiene ahora Lucía?',body:'Un token inventado tiene 500.000 unidades y Lucía tiene 10.000, el 2 %. La oferta llega a 625.000 y Lucía no recibe ninguna. ¿Qué porcentaje tiene ahora?',
     activity:{kind:'short',instruction:'Escribe el porcentaje.',answer:1.6,unit:'%',tolerance:0.01},
     hint:'Divide sus unidades entre la nueva oferta y multiplica por 100.',explanation:'10.000 ÷ 625.000 = 0,016: un 1,6 %. Tiene las mismas unidades, pero una parte menor.'},
    {type:'learn',title:'Emisión y precio',body:'Si se crean unidades y no entra más dinero, el valor se reparte entre más trozos y **cada unidad vale menos**.\n\nPara que el precio se mantenga, la demanda tiene que crecer al ritmo de la emisión.',takeaway:'Para que el precio no baje, la demanda debe crecer tanto como la emisión.',
     figure:{kind:'flow',caption:'Ejemplo inventado',items:['100 millones € ÷ 100 millones = 1 €','Se crean 25 millones de unidades','100 millones € ÷ 125 millones = 0,80 €']}},
    {type:'choice',title:'¿Cuánto vale ahora cada unidad?',body:'Un token inventado tenía 50 millones de unidades a 2 €: 100 millones € de capitalización. Ahora hay 80 millones de unidades y la capitalización sigue igual.',
     activity:{kind:'slider',instruction:'Mueve el control hasta el precio.',min:0,max:3,step:0.05,initial:2,answer:1.25,unit:'€'},
     hint:'Divide la capitalización entre el nuevo número de unidades.',explanation:'100 millones € ÷ 80 millones = 1,25 €. El precio baja de 2 € a 1,25 € sin que el conjunto pierda valor.'},
    {type:'learn',title:'Quién recibe lo nuevo',body:'La emisión no es mala por sí sola: muchas redes la usan para **pagar su seguridad**.\n\nPero si el equipo puede crear unidades cuando quiera, sin explicarlo, es una señal de alarma.',takeaway:'Pregunta siempre quién recibe las unidades nuevas.',
     figure:{kind:'compare',columns:[{title:'Con función clara',tone:'good',items:['Paga a quien protege la red','Ritmo publicado']},{title:'Sin motivo claro',tone:'bad',items:['El equipo crea cuando quiere','Recompensas enormes']}]}},
    {type:'choice',title:'¿Útil o alarmante?',body:'Tres formas de emitir unidades nuevas.',
     activity:{kind:'classify',instruction:'Elige el grupo de cada una.',rows:[{label:'Recompensas a validadores',options:['Función clara','Señal de alarma'],answer:0},{label:'El equipo crea tokens sin explicarlo',options:['Función clara','Señal de alarma'],answer:1},{label:'Un 200 % anual pagado con tokens nuevos',options:['Función clara','Señal de alarma'],answer:1}]},
     hint:'¿Paga un trabajo concreto con reglas conocidas?',explanation:'Pagar a validadores tiene una función clara. Crear tokens a voluntad o prometer un 200 % con unidades nuevas diluye a todos.'}
   ]
  },
  {
   title:'Calendarios de desbloqueo',
   summary:'El equipo y los inversores suelen recibir tokens bloqueados que se liberan poco a poco. Cuando se libera mucho frente a lo que se negocia, puede aumentar la presión de venta.',
   takeaway:'Antes de comprar, mira cuándo se liberan tokens, cuántos y quién los recibe.',
   hook:'El mes que viene se liberan muchos FARO del equipo. Marcos: «¿Y eso qué más da?».',
   steps:[
    {type:'learn',title:'Tokens con candado',body:'El equipo y los primeros inversores suelen recibir tokens **bloqueados**. El calendario de desbloqueo decide cuándo pueden venderlos.\n\nEs habitual un periodo de espera sin liberar nada y, después, liberaciones cada mes.',takeaway:'Un calendario de desbloqueo libera poco a poco los tokens bloqueados.',
     terms:[{word:'Calendario de desbloqueo',meaning:'Plan que fija cuándo pasan a poder venderse los tokens bloqueados. En inglés, vesting.'},{word:'Periodo de espera',meaning:'Tiempo inicial en el que no se libera nada. En inglés, cliff.'}],
     figure:{kind:'timeline',caption:'Ejemplo inventado',events:[{when:'Inicio',label:'El equipo recibe sus FARO bloqueados'},{when:'Meses 1–12',label:'No se libera nada'},{when:'Mes 13',label:'Primer desbloqueo grande',highlight:true},{when:'Después',label:'Una parte cada mes'}]}},
    {type:'choice',title:'¿Qué viene después?',body:'El calendario del equipo de FARO.',
     activity:{kind:'sequence',instruction:'Elige el último paso.',sequence:['El equipo recibe tokens bloqueados','Pasan 12 meses sin liberar nada','?'],options:['Se libera un bloque y luego cada mes','El equipo devuelve sus tokens','Se queman todos'],answer:0},
     hint:'Tras el periodo de espera, el calendario empieza a liberar.',explanation:'Al acabar la espera llega un primer desbloqueo y luego liberaciones mensuales. Los tokens pasan a poder venderse.'},
    {type:'learn',title:'Calcular un desbloqueo',body:'Si se libera lo mismo cada mes, basta con dividir. Los inversores de FARO tienen 90.000 millones bloqueados que se liberan en 18 meses: 5.000 millones al mes.\n\n**Compáralo siempre con lo que ya circula.**',takeaway:'Divide lo bloqueado entre los meses y compáralo con lo que circula.',
     figure:{kind:'line',caption:'Miles de millones, inventado',values:[0,30,60,90],labels:['Mes 0','Mes 6','Mes 12','Mes 18'],marks:[{at:3,label:'Todo liberado'}]}},
    {type:'numeric',title:'¿Cuánto se libera cada mes?',body:'Al equipo de un token inventado le quedan 36 millones de unidades bloqueadas. Se liberarán a partes iguales en 24 meses. ¿Cuántos millones se liberan cada mes?',answer:1.5,unit:'millones',tolerance:0.01,calculator:true,
     hint:'Reparte lo bloqueado entre los meses: 36 ÷ 24.',explanation:'36 ÷ 24 = 1,5 millones al mes. Para saber si es mucho, hay que compararlo con lo que circula y con el volumen.'},
    {type:'learn',title:'Por qué pesa en el precio',body:'Quien recibe tokens desbloqueados los consiguió barato y puede querer vender. Si sale mucho más de lo que se negocia, **hacen falta muchos compradores**. Para medirlo, pásalo a euros y compáralo con el volumen diario: 10 millones € liberados, con 5 millones € negociados al día, son dos días enteros de compras.\n\nNo siempre baja el precio: a veces el mercado ya lo esperaba.',takeaway:'Un desbloqueo grande frente al volumen puede crear presión de venta.',
     figure:{kind:'bars',caption:'Ejemplo inventado',labels:['Desbloqueo','Volumen de un día'],values:[50,10],unit:'millones €'}},
    {type:'choice',title:'¿A cuántos días de volumen equivale?',body:'Un desbloqueo libera 30.000 millones de FARO. FARO cuesta 0,002 € y cada día se negocian 20 millones €. ¿A cuántos días de volumen equivale?',
     activity:{kind:'short',instruction:'Escribe el número de días.',answer:3,unit:'días',tolerance:0.01},
     hint:'Pasa el desbloqueo a euros y divídelo entre el volumen diario.',explanation:'30.000 millones × 0,002 € = 60 millones €. 60 ÷ 20 = 3 días de volumen.'},
    {type:'learn',title:'Leer el calendario',body:'La documentación del proyecto y algunas webs muestran los próximos desbloqueos.\n\nFíjate en la fecha, la cantidad, **qué parte supone de lo que circula** y quién lo recibe.',takeaway:'Fecha, cantidad, parte de lo que circula y destinatario.'},
    {type:'choice',title:'¿Qué mes merece más atención?',body:'Cuánto sube la oferta circulante de FARO cada mes por desbloqueos.',
     activity:{kind:'hotspot',instruction:'Toca el mes más delicado.',options:['Enero','Febrero','Marzo','Abril'],values:[1,1,10,2],axis:'Aumento de la oferta circulante',unit:'%',answer:2},
     hint:'Busca el mes en que llega más oferta nueva de golpe.',explanation:'En marzo se libera de golpe un 10 % más de oferta. Es el mes con más riesgo de presión de venta.'}
   ]
  },
  {
   title:'Reparto entre equipo, inversores y comunidad',
   summary:'Al nacer un token, sus unidades se reparten entre equipo, inversores, tesorería y comunidad. Cuánto recibe cada grupo, a qué precio y con qué bloqueos dice quién puede vender y quién manda.',
   takeaway:'El reparto inicial dice quién tiene los tokens, a qué precio y cuándo puede venderlos.',
   hook:'En la documentación de FARO, Lucía encuentra un gráfico con el reparto inicial. Tiene cinco trozos.',
   steps:[
    {type:'learn',title:'El reparto inicial',body:'El reparto inicial dice qué parte va a cada grupo. En FARO: equipo 20 %, inversores 15 %, tesorería 25 %, comunidad 30 % y venta pública 10 %.\n\n**Equipo e inversores suman el 35 %**: entraron antes que nadie.',takeaway:'El reparto inicial dice qué parte recibe cada grupo.',
     terms:[{word:'Tesorería',meaning:'Reserva de tokens o dinero que guarda el proyecto para pagar su desarrollo.'}],
     figure:{kind:'donut',caption:'Ejemplo inventado',labels:['Equipo','Inversores','Tesorería','Comunidad','Venta pública'],values:[20,15,25,30,10],unit:' %',center:'FARO'}},
    {type:'choice',title:'¿Cuántas fichas tiene cada grupo?',body:'Cada ficha es un 5 % de FARO.',
     activity:{kind:'allocate',instruction:'Reparte las 20 fichas.',labels:['Equipo e inversores','Tesorería','Comunidad y venta'],budget:20,tokenUnit:'5 % de los tokens',answer:[7,5,8]},
     hint:'Suma los porcentajes de cada grupo y divide entre 5.',explanation:'Equipo e inversores: 35 %, 7 fichas. Tesorería: 25 %, 5 fichas. Comunidad y venta pública: 40 %, 8 fichas.'},
    {type:'learn',title:'Quién pagó cuánto',body:'Los primeros inversores suelen pagar mucho menos que el público. En FARO pagaron **0,0002 €**; hoy vale 0,002 €.\n\nSu inversión se ha multiplicado por diez. Aunque el precio cayera a la mitad, ganarían al vender.',takeaway:'Quien compró muy barato puede vender con ganancias aunque el precio caiga.',
     figure:{kind:'table',caption:'Ejemplo inventado',headers:['Grupo','Pagó','Multiplicador'],rows:[['Primera ronda','0,0002 €','×10'],['Segunda ronda','0,0008 €','×2,5'],['Venta pública','0,0016 €','×1,25']]}},
    {type:'numeric',title:'¿Por cuánto se ha multiplicado?',body:'Un inversor compró un token inventado a 0,05 € en una ronda privada. Hoy cotiza a 1,50 €. ¿Por cuánto se ha multiplicado su inversión?',answer:30,unit:'veces',tolerance:0.01,calculator:true,
     hint:'Divide el precio de hoy entre lo que pagó.',explanation:'1,50 ÷ 0,05 = 30. Aunque el precio cayera un 80 %, seguiría ganando seis veces lo que puso.'},
    {type:'learn',title:'Equilibrado o concentrado',body:'Da más confianza un reparto con poco para los de dentro, bloqueos de varios años y una parte grande para la comunidad.\n\nSi equipo e inversores tienen la mayoría con bloqueos cortos, **pocas personas pueden vender mucho**.',takeaway:'Mucho para los de dentro y bloqueos cortos: más riesgo para el resto.',
     figure:{kind:'compare',caption:'Ejemplo inventado',columns:[{title:'Más equilibrado',tone:'good',items:['Equipo e inversores: 30 %','Bloqueo de 4 años']},{title:'Más concentrado',tone:'bad',items:['Equipo e inversores: 65 %','Bloqueo de 6 meses']}]}},
    {type:'choice',title:'¿En qué se diferencian?',body:'Reparto de dos tokens inventados.',
     activity:{kind:'differences',instruction:'Marca las filas distintas.',versionLabels:['Brisa','Rayo'],options:['Equipo','Inversores','Bloqueo del equipo'],before:['15 %','15 %','4 años'],after:['40 %','15 %','6 meses'],answers:[0,2]},
     hint:'Compara fila a fila: una tiene el mismo valor.',explanation:'Cambian el equipo (15 % frente a 40 %) y el bloqueo (4 años frente a 6 meses). En Rayo, el equipo tiene más y puede vender antes.'},
    {type:'learn',title:'La tesorería',body:'La **tesorería** guarda tokens para pagar el desarrollo del proyecto. En FARO es un 25 %.\n\nPregunta quién la controla, si publica en qué gasta y si puede vender cuando quiera. Si la maneja una sola persona sin rendir cuentas, es un riesgo.',takeaway:'Mira quién controla la tesorería y si explica en qué la gasta.'},
    {type:'choice',title:'¿Verdadero o falso?',body:'Sobre el reparto de FARO.',
     activity:{kind:'truth',instruction:'Marca cada frase.',rows:[{label:'Los primeros inversores pagaron menos que el público.',options:['Verdadero','Falso'],answer:0},{label:'Una tesorería grande garantiza que no se venderá.',options:['Verdadero','Falso'],answer:1}]},
     hint:'Repasa la tabla de precios y piensa quién decide sobre la tesorería.',explanation:'Los primeros inversores pagaron 0,0002 € frente a 0,0016 € del público. Una tesorería puede venderse si quien la controla lo decide.'}
   ]
  },
  {
   title:'Quema de tokens y sus límites',
   summary:'Quemar tokens es enviarlos a una dirección de la que nadie puede sacarlos. Una quema reduce la oferta, pero su efecto depende de su tamaño, de si esos tokens circulaban y de cuántos se crean a la vez.',
   takeaway:'Una quema solo pesa si es grande frente a la oferta y a la emisión.',
   hook:'Un anuncio: «¡FARO quemará 10.000 millones de tokens! ¡El precio se disparará!». Marcos se emociona.',
   steps:[
    {type:'learn',title:'Qué es quemar tokens',body:'**Quemar** un token es enviarlo a una dirección de la que nadie tiene la clave. Ya nadie puede moverlo.\n\nSi esos tokens circulaban, la oferta circulante baja. Cualquiera puede comprobarlo en la red.',takeaway:'Quemar es enviar tokens a una dirección sin clave: dejan de existir en la práctica.',
     terms:[{word:'Quema',meaning:'Envío de tokens a una dirección de la que nadie puede sacarlos.'}],
     figure:{kind:'transfer',caption:'Ejemplo inventado',from:'Proyecto FARO',to:'Dirección sin clave',amount:10000,unit:'millones de FARO'}},
    {type:'numeric',title:'¿Cuántos circularán después?',body:'Circulan 500.000 millones de FARO. Si se queman 10.000 millones que estaban en circulación, ¿cuántos millones circularán después?',answer:490000,unit:'millones',tolerance:0.5,calculator:true,
     hint:'Resta lo quemado a lo que circula.',explanation:'500.000 − 10.000 = 490.000 millones. Es una reducción, pero conviene ver qué parte supone.'},
    {type:'learn',title:'Compárala con la emisión',body:'10.000 millones de 500.000 es solo un 2 % de lo que circula.\n\nY FARO crea 25.000 millones al año. Aunque queme 10.000, **la oferta sigue creciendo** 15.000 millones al año.',takeaway:'Compara siempre la quema con la oferta y con la emisión.',
     figure:{kind:'bars',caption:'Millones, ejemplo inventado',labels:['Emisión anual','Quema','Aumento neto'],values:[25000,10000,15000],unit:'millones'}},
    {type:'choice',title:'¿Qué porcentaje se quema?',body:'Un token inventado tiene 80 millones de unidades en circulación y quema 2 millones que circulaban. ¿Qué porcentaje de la oferta circulante quema?',
     activity:{kind:'short',instruction:'Escribe el porcentaje.',answer:2.5,unit:'%',tolerance:0.01},
     hint:'Divide lo quemado entre lo que circula y multiplica por 100.',explanation:'2 ÷ 80 = 0,025: un 2,5 %. Para saber si es mucho, compáralo también con la emisión anual.'},
    {type:'learn',title:'Quemar lo que no circulaba',body:'Mira **de dónde salen** los tokens quemados. Si estaban bloqueados en la tesorería, la oferta circulante no cambia.\n\nBaja la oferta total, pero no lo que se negocia hoy. Un anuncio llamativo no siempre tiene efecto real.',takeaway:'Quemar tokens bloqueados no cambia la oferta que se negocia hoy.',
     figure:{kind:'compare',columns:[{title:'Quema de lo que circula',tone:'good',items:['Baja la circulante','Baja la total']},{title:'Quema de lo bloqueado',tone:'neutral',items:['La circulante no cambia','Baja la total']}]}},
    {type:'choice',title:'¿Qué pasa con la oferta circulante?',body:'Dos quemas del mismo tamaño.',
     activity:{kind:'classify',instruction:'Elige el grupo de cada quema.',rows:[{label:'Se queman tokens del público',options:['Baja','No cambia'],answer:0},{label:'Se queman tokens bloqueados de la tesorería',options:['Baja','No cambia'],answer:1}]},
     hint:'Los tokens bloqueados no formaban parte de la circulante.',explanation:'Quemar tokens del público baja la circulante. Quemar tokens bloqueados no la cambia, porque no estaban en ella.'},
    {type:'learn',title:'Quemas que dependen del uso',body:'Algunas redes queman parte de cada comisión. Ejemplo real: desde 2021, Ethereum destruye una parte de las comisiones.\n\nAhí **la quema depende del uso**: con mucha actividad se quema más; con poca, casi nada.',takeaway:'Una quema ligada al uso cambia con la actividad de la red.',
     figure:{kind:'line',caption:'Ejemplo inventado',values:[120,180,260,90,60,150],labels:['Ene','Feb','Mar','Abr','May','Jun'],marks:[{at:2,label:'Mucho uso'},{at:4,label:'Poco uso'}]}},
    {type:'choice',title:'¿Qué le preguntaron?',body:'Una analista responde así:',
     activity:{kind:'reverse',instruction:'Elige la pregunta.',response:'«Solo si es grande frente a la oferta y a la emisión, y si los tokens circulaban.»',options:['¿Qué es una dirección de quema?','¿Una quema sube siempre el precio?'],answer:1},
     hint:'La respuesta pone condiciones a un efecto.',explanation:'La respuesta dice que el efecto de una quema depende de su tamaño y de si los tokens circulaban: no siempre sube el precio.'}
   ]
  },
  {
   title:'Caso práctico: FARO frente a ROBLE',
   summary:'Lucía compara FARO y ROBLE con todo lo aprendido: capitalización, valoración diluida, parte que circula, desbloqueos y emisión. El precio por unidad era el dato menos útil.',
   takeaway:'Para comparar tokens, mira tamaño, unidades por llegar y quién las recibe; el precio por unidad no basta.',
   hook:'Lucía tiene 100 € para aprender. Duda entre FARO (0,002 €) y ROBLE (40 €). Marcos insiste: FARO es «más barato».',
   steps:[
    {type:'learn',title:'La ficha de los dos tokens',body:'FARO tiene más capitalización, pero solo circula **la mitad** de sus unidades. ROBLE es algo más pequeño, pero ya circula el 80 %.\n\nA FARO le falta mucho más valor por llegar al mercado.',takeaway:'La ficha muestra tamaño actual, tamaño diluido y parte que circula.',
     figure:{kind:'table',caption:'Ejemplo inventado',headers:['Dato','FARO','ROBLE'],rows:[['Capitalización','1.000 millones €','800 millones €'],['Valoración diluida','2.000 millones €','1.000 millones €'],['Parte que circula','50 %','80 %']]}},
    {type:'choice',title:'¿FARO o ROBLE?',body:'Usa la ficha de los dos tokens.',
     activity:{kind:'table',instruction:'Completa la tabla.',columnLabels:['Descripción','Token'],rows:[{label:'Mayor capitalización',options:['FARO','ROBLE'],answer:0},{label:'Más parte en circulación',options:['FARO','ROBLE'],answer:1},{label:'Más valor por llegar',options:['FARO','ROBLE'],answer:0}]},
     hint:'Para el valor por llegar, resta capitalización a valoración diluida.',explanation:'FARO tiene más capitalización y 1.000 millones € por llegar, frente a 200 de ROBLE. ROBLE tiene más en circulación: 80 %.'},
    {type:'learn',title:'Lo que llegará',body:'En marzo se liberan los tokens del equipo de FARO: **un 10 % de lo que circula, de golpe**. Además, FARO crea 25.000 millones al año.\n\nA ROBLE le quedan pocas unidades por llegar, y poco a poco.',takeaway:'FARO tiene más unidades por llegar, y algunas de golpe.',
     figure:{kind:'timeline',caption:'Ejemplo inventado',events:[{when:'Enero',label:'FARO: inversores, +1 %'},{when:'Marzo',label:'FARO: equipo, +10 %',highlight:true},{when:'Todo el año',label:'ROBLE: poco a poco'}]}},
    {type:'numeric',title:'¿Cuánto vale el desbloqueo de marzo?',body:'En marzo se libera un 10 % de los 500.000 millones de FARO que circulan. FARO cuesta 0,002 €. ¿Cuántos millones de euros vale ese desbloqueo?',answer:100,unit:'millones €',tolerance:0.5,calculator:true,
     hint:'Calcula el 10 % de 500.000 millones y multiplícalo por el precio.',explanation:'El 10 % son 50.000 millones de FARO. × 0,002 € = 100 millones €. Harían falta muchos compradores nuevos.'},
    {type:'learn',title:'La trampa del precio bajo',body:'Con 100 €, Lucía compraría 50.000 FARO o 2,5 ROBLE. Si la capitalización de cualquiera se duplica, sus 100 € pasan a 200 €.\n\n**El número de unidades no cambia el resultado.** Importa cuánto cambia el valor del conjunto.',takeaway:'Tener más unidades no da más ganancia.',
     figure:{kind:'compare',caption:'Si la capitalización se duplica',columns:[{title:'FARO',tone:'neutral',items:['50.000 unidades','100 € pasan a 200 €']},{title:'ROBLE',tone:'neutral',items:['2,5 unidades','100 € pasan a 200 €']}]}},
    {type:'choice',title:'Forma la conclusión de Lucía',body:'¿Qué importa al comparar dos tokens?',
     activity:{kind:'build',instruction:'Toca los bloques en orden.',items:['y cuántas unidades faltan por llegar.','No importa el precio por unidad,','sino el valor del conjunto'],answer:[1,2,0]},
     hint:'Empieza descartando el dato que confundía a Marcos.',explanation:'«No importa el precio por unidad, sino el valor del conjunto y cuántas unidades faltan por llegar.» Resume todo el mundo.'},
    {type:'learn',title:'Lo que has aprendido',body:'El precio por unidad no dice si algo es barato. La capitalización usa la oferta circulante; la valoración diluida, la máxima. Emisión y desbloqueos añaden unidades.\n\nEn el siguiente mundo medirás **rentabilidad, volatilidad y liquidez**.',takeaway:'Ya sabes medir el tamaño de un token; ahora toca medir resultados y riesgos.',
     figure:{kind:'timeline',events:[{when:'1–3',label:'Precio y las tres ofertas'},{when:'4–5',label:'Capitalización y valoración diluida'},{when:'6–9',label:'Emisión, desbloqueos, reparto, quemas'},{when:'10',label:'FARO frente a ROBLE',highlight:true}]}},
    {type:'match',title:'Une cada concepto con su significado',body:'Repaso del mundo.',pairs:[{left:'Capitalización',right:'Precio × oferta circulante'},{left:'Valoración diluida',right:'Precio × oferta máxima'},{left:'Quema',right:'Tokens enviados a una dirección sin clave'}],
     hint:'Dos son multiplicaciones; la otra describe un movimiento de tokens.',explanation:'La capitalización usa la oferta circulante y la valoración diluida, la máxima. Una quema retira tokens para siempre.'}
   ]
  }
 ],
 exam:[
  {type:'choice',title:'Dos precios muy distintos',body:'El token A cuesta 0,01 € y el token B, 25 €. Sin más datos, ¿qué puedes concluir?',options:['A es más barato y tiene más margen para subir','B es más grande porque su precio es mayor','Nada sobre su tamaño: falta saber cuántas unidades hay de cada uno'],answer:2,explanation:'El precio por unidad no dice nada del tamaño ni de si algo es barato. Hace falta multiplicarlo por las unidades en circulación.',review:0},
  {type:'numeric',title:'Parte que circula',body:'De un token inventado circulan 300 millones de unidades y su oferta máxima es de 1.200 millones. ¿Qué porcentaje circula?',answer:25,unit:'%',tolerance:0.5,explanation:'300 ÷ 1.200 = 0,25, es decir, un 25 %. Las tres cuartas partes de las unidades todavía tienen que llegar al mercado.',review:1},
  {type:'order',title:'Las tres ofertas',body:'Ordena las tres cifras de oferta de un token de menor a mayor.',items:['Oferta máxima','Oferta circulante','Oferta total'],answer:[1,2,0],explanation:'La circulante es lo que se negocia hoy; la total suma también lo bloqueado; y la máxima es el límite final. Siempre se cumple circulante ≤ total ≤ máxima.',review:2},
  {type:'numeric',title:'Calcula la capitalización',body:'Un token inventado cuesta 0,25 € y circulan 400 millones de unidades. ¿Cuál es su capitalización, en millones de euros?',answer:100,unit:'millones €',tolerance:0.5,explanation:'0,25 € × 400 millones = 100 millones €. Se usa la oferta circulante, no la máxima.',review:3},
  {type:'choice',title:'Capitalización y valoración diluida',body:'Un token tiene una capitalización de 100 millones € y una valoración totalmente diluida de 500 millones €. ¿Qué significa?',options:['Que circula el 20 % de sus unidades y el resto aún tiene que llegar','Que el proyecto tiene 500 millones € en el banco','Que el precio va a multiplicarse por cinco'],answer:0,explanation:'Las dos cifras usan el mismo precio, así que 100 ÷ 500 indica que circula el 20 %. El 80 % restante llegará más adelante.',review:4},
  {type:'numeric',title:'Emisión anual',body:'Un token inventado tiene 500 millones de unidades y una emisión del 3 % anual. ¿Cuántos millones de unidades tendrá dentro de un año?',answer:515,unit:'millones',tolerance:0.5,explanation:'El 3 % de 500 millones son 15 millones. 500 + 15 = 515 millones de unidades.',review:5},
  {type:'choice',title:'Un desbloqueo cercano',body:'Dentro de un mes se libera de golpe un 15 % de la oferta circulante de un token, para inversores que compraron a una décima parte del precio actual. ¿Qué es lo más razonable?',options:['Ignorarlo: un desbloqueo no afecta nunca al mercado','Tenerlo en cuenta: puede haber muchos vendedores con grandes ganancias','Suponer que el precio subirá porque habrá más unidades'],answer:1,explanation:'Un desbloqueo grande para quien compró muy barato puede traer muchas ventas. No siempre baja el precio, pero es un riesgo que hay que conocer.',review:6},
  {type:'multi',title:'Reparto preocupante',body:'Marca las características de un reparto que concentran el riesgo en pocas manos.',options:['Equipo e inversores con el 70 % de los tokens','Bloqueo de solo 3 meses para el equipo','Tesorería con gastos publicados y aprobados por votación','Comunidad con el 50 % de los tokens'],answers:[0,1],explanation:'Mucho para los de dentro y un bloqueo corto permiten que pocas personas vendan mucho pronto. Una tesorería transparente y una comunidad con una parte grande van en la dirección contraria.',review:7},
  {type:'choice',title:'Una quema llamativa',body:'Un proyecto quema tokens que estaban bloqueados en su tesorería. ¿Qué pasa con la oferta circulante?',options:['No cambia, porque esos tokens no circulaban','Baja en la misma cantidad que se ha quemado','Sube, porque se liberan los demás tokens'],answer:0,explanation:'Los tokens bloqueados no formaban parte de la oferta circulante. Quemarlos baja la oferta total, pero no cambia lo que se negocia hoy.',review:8},
  {type:'choice',title:'Comparar dos tokens',body:'El token X cuesta 0,001 € y tiene una capitalización de 300 millones €, con el 90 % de sus unidades en circulación. El token Y cuesta 50 € y tiene una capitalización de 300 millones €, con el 20 % en circulación. ¿Cuál tiene más unidades por llegar al mercado, en proporción?',options:['X, porque su precio es más bajo','Y, porque solo circula el 20 % de sus unidades','Ninguno: tienen la misma capitalización'],answer:1,explanation:'En Y falta por llegar el 80 % de las unidades; en X, solo el 10 %. El precio por unidad y la capitalización no responden a esta pregunta.',review:9}
 ],
 sources:[
  {title:'Bitcoin · límite de emisión',url:'https://developer.bitcoin.org/devguide/block_chain.html'},
  {title:'Ethereum · emisión de ether',url:'https://ethereum.org/es/roadmap/merge/issuance/'},
  {title:'EIP-1559 · quema de la comisión base en Ethereum',url:'https://eips.ethereum.org/EIPS/eip-1559'},
  {title:'CNMV · criptoactivos',url:'https://www.cnmv.es/portal/criptoactivos/criptoactivos.aspx'}
 ]
};
