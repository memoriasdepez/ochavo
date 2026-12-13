// Acciones · mundo 1. Los nombres, las cifras y los acuerdos son ficticios.
// Cada reto se plantea antes de ver su respuesta y conserva su propia pista y corrección.
const learn=(title,body,takeaway,extra={})=>({type:'learn',title,body,takeaway,...extra});
const choice=(options,answer)=>({type:'choice',options,answer});
const multi=(options,answers)=>({type:'multi',options,answers});
const numeric=(answer,unit)=>({type:'numeric',answer,unit,tolerance:0});
const match=(...pairs)=>({type:'match',matchStyle:'arrows',pairs:pairs.map(([left,right])=>({left,right}))});
const order=(items,answer)=>({type:'order',items,answer});
const task=(kind,instruction,data)=>({type:'choice',activity:{kind,instruction,...data}});
const row=(label,options,answer)=>({label,options,answer});
const question=(title,body,exercise,hint,explanation,extra={})=>({title,body,...exercise,hint,explanation,...extra});
const table=(headers,rows)=>({figure:{kind:'table',headers,rows,caption:'Ejemplo ficticio'}});
const flow=(...items)=>({figure:{kind:'flow',items}});
const compare=(...columns)=>({figure:{kind:'compare',columns:columns.map(([title,...items])=>({title,items}))}});
const timeline=(...events)=>({figure:{kind:'timeline',events:events.map(([when,label])=>({when,label})),caption:'Ejemplo ficticio'}});
const examQuestion=(reviewLesson,title,body,exercise,explanation)=>({reviewLesson,title,body,...exercise,explanation});

export default {
 track:'stocks',world:45,
 group:{title:'Entrar en una empresa',short:'Ser accionista',sub:'Qué parte es tuya, qué puedes decidir y a qué te comprometes'},
 lessons:[
  {
   id:450,title:'La empresa detrás del escaparate',
   summary:'Tienes una acción de una librería. Al volver, encuentras un nombre nuevo en la puerta. ¿Cómo averiguas si sigues participando en esa tienda?',
   takeaway:'La propiedad sigue a la sociedad que figura en la acción, aunque uses otra marca para reconocerla.',
   steps:[
    learn('Tu primera acción','Imagina que varias personas juntan dinero para abrir una librería. Crean una sociedad anónima, una empresa con nombre propio, y dividen su propiedad en partes llamadas **acciones**.\n\nCuando adquieres una de ellas, te conviertes en accionista, es decir, en propietario de una parte de la empresa, aunque hayas comprado una sola.','Una acción representa una parte de la propiedad de una sociedad.'),
    question('¿Qué te hace copropietario?','La librería ofrece tres cosas por el mismo importe.',
     choice(['Una acción de la sociedad','Un abono anual de lecturas','Una tarjeta de compra sin caducidad'],0),
     'Piensa qué derecho te quedaría tras gastar todo el saldo.','La acción te da una parte de la empresa. Con un abono o una tarjeta recibes libros o servicios.'),
    learn('Dos nombres en un mismo recibo','La marca es el nombre con el que reconoces los productos, servicios o establecimientos de una compañía. La sociedad es quien desarrolla la actividad. A veces los nombres coinciden y otras veces no.\n\nImagina una librería en cuyo cartel lees «Luna». En el recibo, la línea «Vendido por» identifica a «Libros del Río, S. A.», la sociedad que lleva la librería Luna.','La marca y el nombre de quien vende pueden ser distintos.',
     table(['Dónde miras','Nombre'],[['Rótulo','Luna'],['Vendido por','Libros del Río, S. A.']])),
    question('Relaciona cada nombre con su función','En Café Azul compras un libro de Editorial Roca. El recibo dice «Vendido por Librerías Sal».',
     match(['Editorial Roca','Edita el libro'],['Librerías Sal','Vende el libro'],['Café Azul','Da nombre al local']),
     'La editorial puede vender sus libros a través de otros.','El recibo identifica a la sociedad vendedora. El rótulo y el sello editorial corresponden a funciones distintas.'),
    learn('Qué ocurre al cambiar el rótulo','Imagina que la librería cambia el rótulo de «Luna» a «Página». Libros del Río sigue al frente del local y tus acciones siguen a tu nombre.\n\nLa tienda ha cambiado su imagen, pero tú conservas la misma parte de la sociedad, igual que si hubiera cambiado el color de la fachada.','Cambiar la imagen comercial de un local deja intactas tus acciones.',
     table(['Mes','Rótulo','Vendedor'],[['Mayo','Luna','Libros del Río, S. A.'],['Junio','Página','Libros del Río, S. A.']])),
    question('Señala las dos pruebas insuficientes','La tienda reabre el lunes. ¿Qué dos datos, por sí solos, dejan dudas sobre si la sociedad sigue al frente?',
     task('all','Distingue las pistas de la confirmación.',{options:['El contrato confirma que otra sociedad la explota','Las bolsas llevan el logotipo nuevo','El personal de la tienda sigue siendo el mismo'],answers:[1,2]}),
     '¿Qué dato identifica directamente a la empresa que lleva el local?','El diseño puede cambiar en la misma sociedad y el personal puede continuar con otra. El contrato identifica a la empresa responsable.'),
    learn('La tienda se vende por separado','Imagina que, al año siguiente, Libros del Río abre una segunda librería y vende la primera a otra sociedad. Ambas acuerdan que el nombre «Página» se quede en la puerta.\n\nEn esta operación solo cambia de manos la primera tienda. Tú conservas tus acciones de Libros del Río y la segunda librería sigue perteneciendo a esa sociedad.','Si una empresa vende una tienda, tus acciones siguen vinculadas a la empresa.'),
    question('¿De qué empresa conservas acciones?','Tienes acciones de Norte. Norte vende su tienda de deportes a Sur por dinero y conserva su taller.',
     choice(['De Sur, que tiene la tienda','De Norte, que conserva el taller','De las dos sociedades por igual'],1),
     'Fíjate en lo que compró Sur y en quién recibió el dinero.','Sur compró la tienda, no tus acciones. Sigues participando en Norte, que conserva el taller y ha cobrado la venta.')
   ]
  },
  {
   id:451,title:'Una persona con tres funciones',
   summary:'Dejas la dirección de tu taller, sigues reparando bicicletas y conservas tus acciones. ¿Qué ha cambiado exactamente?',
   takeaway:'La función que alguien desempeña hoy y las acciones que conserva pueden cambiar en fechas distintas.',
   steps:[
    learn('Un taller de bicicletas','Imagina que tienes todas las acciones de un taller de bicicletas. Decides cómo se organiza el taller y cuánto cobrar por cada reparación. Además, arreglas bicicletas. En ese caso, reúnes tres funciones distintas.\n\nLa **propiedad** depende de quién tiene las acciones. La dirección organiza la actividad. El trabajo técnico consiste aquí en reparar bicicletas. En una empresa, una persona puede asumir una sola función o varias.','Las funciones se identifican por las acciones que tienes y las tareas que realizas.',
     table(['Lo que haces','Función'],[['Tienes las acciones','Propiedad'],['Fijas los precios','Dirección'],['Arreglas bicicletas','Trabajo técnico']])),
    question('¿Qué función ejerces en cada momento?','Tienes acciones de la imprenta y también trabajas en ella.',
     task('classify','Clasifica cada tarea.',{rows:[row('Encuadernas un pedido',['Dirección','Técnica'],1),row('Eliges al proveedor de papel',['Dirección','Técnica'],0),row('Ajustas el rodillo',['Dirección','Técnica'],1)]}),
     'Separa decidir cómo se organiza el negocio de manejar la maquinaria.','Elegir al proveedor es organizar los recursos de la imprenta. Ajustar y encuadernar forman parte del oficio.'),
    learn('Delegar la dirección','Imagina ahora que el taller crece. Contratas a un director para organizar el equipo y lo autorizas a hacer compras de hasta 500 € cada una. Esa cesión de tareas se llama **delegar**.\n\nEl encargo delimita lo que el director puede hacer. Para comprar una máquina más cara o tomar una decisión que quede fuera de sus competencias, necesitará otra autorización.','Mira qué decisiones se han delegado y hasta dónde llega el encargo.'),
    question('Señala el encargo que excede el límite','El director puede organizar turnos y autorizar compras de hasta 500 € cada una.',
     task('intruder','Busca la excepción.',{options:['Cambiar el turno del sábado','Aprobar una pieza de 500 €','Encargar una máquina de 550 €'],answer:2}),
     'Comprueba si el importe coincide con el tope o lo sobrepasa.','La máquina supera el importe autorizado en 50 €. Una compra de 500 € cabe exactamente dentro del encargo.'),
    learn('Al dejar el empleo','Imagina que en ese mismo taller recibes un sueldo por reparar bicicletas y conservas tus acciones. Si dejas el empleo sin venderlas, dejas de cobrar ese sueldo, pero mantienes tu parte del taller.\n\nTambién podrías vender todas tus acciones y seguir trabajando en el equipo con el mismo contrato laboral. Una cosa no excluye la otra.','Un cambio de empleo y una transmisión de acciones producen efectos diferentes.'),
    question('Actualiza tu ficha en el taller','Tienes todas las acciones. Dejas la dirección para dedicarte a reparar motores y conservas las acciones.',
     task('table','Actualiza cada dato.',{columnLabels:['Dato','Después'],rows:[row('Titular de las acciones',['Otra persona','Tú'],1),row('Tu tarea',['Reparar','Dirigir'],0)]}),
     'Fíjate en qué ha cambiado y qué conservas.','Has cambiado de tarea dentro del taller. La propiedad sigue en tus manos porque conservas las acciones.'),
    learn('El dato que envejece','A veces, los fundadores venden parte o la totalidad de sus acciones y pierden el control de la empresa.\n\nImagina que te quedas con menos del 50 % del taller. Aquí cada acción da un voto y la mayoría decide quién dirige. Si los nuevos dueños reúnen el 60 % y votan juntos, pueden apartarte de la dirección aunque tú hayas fundado el taller.','Fundar una empresa no te garantiza dirigirla siempre. Para saber quién decide hoy, comprueba los votos y las reglas de la sociedad.'),
    question('¿Qué falta por comprobar?','La fundadora de la fábrica la dirigió hasta ayer. El nuevo director te responde lo siguiente.',
     task('reverse','Elige la pregunta sin respuesta.',{response:'La fundadora ya ha dejado su puesto. He firmado hoy y asumiré todas sus tareas.',options:['¿Conserva la fundadora sus acciones?','¿Quién asume las tareas de la fundadora?','¿Quién dirige la fábrica desde hoy?'],answer:0}),
     'Fíjate en lo que acredita la firma del nuevo director.','La entrevista aclara el relevo. Para saber si la fundadora conserva acciones falta consultar el reparto actual.')
   ]
  },
  {
   id:452,title:'La caja y las llaves del local',
   summary:'Una lavandería usa máquinas alquiladas, cobra encargos y cuida ropa ajena. Distingue lo que posee de lo que tiene a mano.',
   takeaway:'Para saber de quién es un bien o un cobro, sigue el acuerdo de compra, alquiler o custodia.',
   steps:[
    learn('Dos patrimonios separados','El **patrimonio** de una sociedad reúne sus bienes, sus derechos y sus obligaciones. Se lleva por separado del patrimonio personal de sus socios.\n\nSi tienes todas las acciones de una lavandería, entre tus bienes figuran esas acciones. La furgoneta que compró la sociedad figura entre los bienes de la lavandería.','El patrimonio de la sociedad está separado del de sus accionistas.'),
    question('Corrige el inventario personal','Tienes todas las acciones de Sol. Sol compró la furgoneta.',
     task('repair','Sustituye el bien mal asignado.',{rows:[{...row('En mi inventario personal incluyo la furgoneta.',['el dinero de Sol','la maquinaria de Sol','las acciones de Sol'],2),wrongWord:'la furgoneta'}]}),
     'Comprueba qué compró la sociedad y qué posees tú.','Incluyes tus acciones. Si añadieras la furgoneta como propia, te atribuirías un bien que pertenece a Sol.'),
    learn('Usar una máquina ajena','El alquiler permite usar un bien durante un tiempo a cambio de pagos. La lavandería puede lavar cien prendas al día en una máquina alquilada y seguir sin ser su dueña.\n\nMuchas empresas alquilan maquinaria para no tener que financiar su compra. En la próxima lección veremos qué significa financiar un proyecto.','Un contrato de alquiler da uso durante el plazo pactado.'),
    question('Separa lo que se queda y lo que sale','Se acaba el plazo. La lavandería compró el mobiliario y alquiló los aparatos sin opción de compra.',
     task('classify','Ordena el inventario.',{rows:[row('Secadora',['Se queda','Se devuelve'],1),row('Mostrador',['Se queda','Se devuelve'],0),row('Plancha de vapor',['Se queda','Se devuelve'],1)]}),
     'Mira el contrato de cada objeto, aunque todos se utilicen a diario.','La firma conserva el mueble comprado. Los contratos de la secadora y la plancha solo daban derecho a utilizarlas.'),
    learn('Guardar algo por encargo','Imagina que en el local de la lavandería hay tres abrigos limpios pendientes de recogida. La custodia consiste en guardar algo para otra persona.\n\nEl cliente sigue siendo dueño del abrigo. Si falta pagar la limpieza, la lavandería tiene un **derecho de cobro**, es decir, puede reclamar el importe acordado por el servicio.','Custodiar un objeto y tener derecho a cobrar por el servicio son cosas distintas.',
     compare(['Cliente','Es dueño del abrigo','Debe el importe acordado'],['Lavandería','Guarda la prenda','Puede cobrar la limpieza'])),
    question('Une cada elemento con su dueño','La joyería Brillo repara tu reloj con una lupa prestada por el taller vecino. Falta pagar la reparación.',
     match(['Reloj','Tú'],['Derecho a cobrar','Brillo'],['Lupa','El taller vecino']),
     'Reconstruye quién encarga la reparación, quién la hace y quién presta la herramienta.','Conservas el reloj, Brillo puede cobrar el servicio y el taller vecino recuperará su lupa. Solo cambia quién tiene los objetos a mano.'),
    learn('El peligro de contar dos veces','La lavandería tiene 70 € en su cuenta y le deben 30 €. Cuando el cliente paga, el dinero sube a 100 € y el derecho a reclamar esos 30 € desaparece.\n\nSumar el saldo nuevo y la factura ya pagada contaría dos veces el mismo importe.','Cada cobro reduce lo que queda pendiente por ese encargo.',
     table(['Momento','Cuenta','Por cobrar'],[['Antes','70 €','30 €'],['Después','100 €','0 €']])),
    question('¿Qué importe queda por cobrar?','Te deben dos facturas, una de 35 € y otra de 50 €. Cobras la primera y 20 € de la segunda.',
     numeric(30,'€'),'Tacha la factura ya cobrada y resta el pago parcial de la que queda.','La primera queda saldada. De los 50 € de la segunda ya has recibido 20 €, así que quedan pendientes 30 €.')
   ]
  },
  {
   id:453,title:'Dos maneras de financiar un proyecto',
   summary:'Un laboratorio necesita dinero para fabricar una cámara. Compara los compromisos de aceptar un préstamo o incorporar a alguien como socio.',
   takeaway:'Antes de elegir una fuente de dinero, identifica qué se promete a cambio y en qué fecha.',
   steps:[
    learn('Lo que hay que devolver','**Financiar** un proyecto es conseguir los recursos para realizarlo. Si el laboratorio pide un préstamo de 8.000 €, se compromete a devolver ese dinero según el contrato.\n\nQuien se lo presta se llama acreedor. El laboratorio, que debe pagarlo, es el deudor.','El préstamo crea una obligación de pago y un derecho a cobrar.'),
    question('¿Quién le debe a quién?','La asociación presta dinero al estudio. El estudio, a su vez, presta una parte a la imprenta.',
     task('diagram','Completa la cadena de préstamos.',{rows:[row('La imprenta debe dinero…',['al estudio','a la asociación'],0),row('La asociación puede reclamar…',['a la imprenta','al estudio'],1)]}),
     'Sigue cada contrato por separado, aunque el dinero venga del mismo lugar.','El estudio tiene una deuda con la asociación y un derecho de cobro frente a la imprenta. Hay dos contratos.'),
    learn('El coste de pedir prestado','Los intereses son el importe que se paga por usar dinero prestado. El vencimiento es la fecha en que toca pagar.\n\nEl laboratorio recibe 8.000 € y pacta un solo pago al cabo de un año, con 400 € de intereses. Necesitará reunir **8.400 €** para ese día.','Distingue lo que recibes al principio del pago total pactado al final.',
     timeline(['Inicio','Entran 8.000 €'],['Al año','Salen 8.000 € más 400 €'])),
    question('¿Cuánto te cuesta el préstamo?','Recibes 6.000 € y al cabo de un año haces un único pago de 6.360 €. El único coste son los intereses.',
     numeric(360,'€'),'Descuenta del pago la cantidad que te habían entregado.','De los 6.360 €, devuelves 6.000 € prestados. La diferencia de 360 € corresponde a los intereses.'),
    learn('La alternativa de compartir','En lugar de pedir un préstamo, el laboratorio puede incorporar a una nueva socia que aporte los 8.000 € a cambio de acciones nuevas. Esa aportación pasa a formar parte del capital de la sociedad.\n\nLos fundadores comparten la propiedad con ella. El laboratorio puede dedicar el dinero al proyecto sin prometer que se lo devolverá en un año. Esta operación se llama **ampliación de capital**.','La sociedad emite nuevas acciones y recibe el dinero de la nueva socia.',
     compare(['Préstamo','Pagar en la fecha pactada','Sin dar acciones'],['Capital','Dar acciones a la socia','Sin fecha de devolución'])),
    question('Marca las dos ofertas compatibles','Al fundar una empresa quieres mantener toda la propiedad. Considera únicamente las condiciones indicadas.',
     multi(['Préstamo a dos años','Dinero a cambio de acciones','Préstamo sin intereses'],[0,2]),
     'El coste y el reparto de la propiedad son condiciones distintas.','Los dos préstamos dejan intacto el reparto de acciones. Aunque no haya intereses, sigue habiendo que devolver lo prestado.'),
    learn('¿Y si hay problemas?','Imagina que el laboratorio elige el préstamo. Cuenta con el dinero de un pedido de cámaras para devolverlo en julio, pero el cliente aplaza el pedido y el laboratorio no cobrará hasta octubre.\n\nAunque el cobro previsto supere la deuda, en julio faltará dinero. El laboratorio tendrá que conseguirlo antes del vencimiento o acordar otras condiciones con quien se lo prestó.','Un cobro posterior al vencimiento llega tarde para atender ese pago.'),
    question('¿Qué cambio permite pagar a tiempo?','No tienes saldo. Debes 5.000 € en agosto y cobrarás 8.000 € en noviembre. Prueba cada opción por separado.',
     choice(['Cobrar 10.000 € en noviembre','Aplazar el pago a septiembre','Cobrar 5.000 € por adelantado en julio'],2),
     'Sitúate en agosto y cuenta solo el dinero que ya ha entrado.','El anticipo de julio cubre la deuda en agosto. Septiembre sigue siendo anterior a noviembre, por mucho que aumente el cobro.'),
    learn('La misma persona, dos acuerdos','Imagina que una socia aporta 5.000 € al capital y presta otros 3.000 € al laboratorio. Ha entregado 8.000 €, pero solo hay una deuda de 3.000 € con ella.\n\nSi la empresa devuelve el préstamo completo, la socia conserva sus acciones. Cada acuerdo sigue sus propias condiciones.','Separa lo que la socia entregó por sus acciones de lo que prestó.',
     table(['Acuerdo','Entregado','A cambio'],[['Capital','5.000 €','Acciones'],['Préstamo','3.000 €','Cobro futuro']])),
    question('Reparte las diez fichas de 1.000 €','Un socio entrega 10.000 €. La empresa devolverá 4.000 € sin intereses. El resto corresponde a sus acciones.',
     task('allocate','Asigna el importe a cada acuerdo.',{labels:['Capital','Préstamo'],budget:10,tokenUnit:'1.000 €',answer:[6,4]}),
     'Reserva una ficha por cada mil euros que la empresa tendrá que devolver.','La obligación de devolver 4.000 € identifica cuatro fichas de préstamo. Las otras seis corresponden al capital.')
   ]
  },
  {
   id:454,title:'Reconstruir el reparto de acciones',
   summary:'Dos socios te enseñan su número de acciones. Para comparar qué parte tiene cada uno, necesitas saber cuántas componen cada empresa.',
   takeaway:'En una sociedad con acciones iguales, tu parte se calcula sobre todas las acciones que forman su capital.',
   steps:[
    learn('¿Cinco acciones son muchas?','Imagina dos empresas con acciones iguales dentro de cada una. En la primera tienes 5 de sus 10 acciones. En la segunda, 5 de 100.\n\nEn la primera te corresponde la mitad. En la segunda, harían falta veinte paquetes como el tuyo para reunirlas todas.','Para interpretar una cantidad de acciones hace falta el total de la misma sociedad.',
     table(['Empresa','Tuyas','En total'],[['Papel','5','10'],['Tinta','5','100']])),
    question('¿Dónde tienes la parte más grande?','Tienes diez acciones en cada sociedad. Dentro de cada una, todas las acciones son iguales. Compara los totales.',
     task('hotspot','Elige la empresa.',{options:['Ola','Sal','Red'],values:[100,40,80],answer:1,axis:'Acciones totales de cada empresa ficticia'}),
     'Reparte las mismas diez acciones sobre totales distintos.','En Sal tienes 10 de 40, una cuarta parte. En Red tienes una octava parte y en Ola una décima.'),
    learn('Llevar una fracción a cien','Un porcentaje indica cuántas partes te corresponderían si el total se dividiera en cien. El total equivale al 100 %.\n\nPara convertir tus acciones en un porcentaje, **divide las tuyas entre el total y multiplica por 100**. Si tienes 6 de 40, el resultado es 15 %.','6 ÷ 40 × 100 = 15 %.'),
    question('Ajusta tu porcentaje de propiedad','Tienes 18 de las 60 acciones iguales de una empresa.',
     task('slider','Marca el porcentaje.',{min:0,max:100,initial:50,step:5,answer:30,tolerance:0,unit:'%'}),
     'Divide primero 18 entre 60. Después multiplica el resultado por cien.','18 ÷ 60 = 0,30. Expresado sobre cien, tu participación es del 30 %.'),
    learn('El reparto tiene que cuadrar','Si el listado recoge a todos los accionistas una sola vez, sus porcentajes exactos deben sumar el 100 %.\n\nUna suma del 110 % señala un error si los datos son exactos.','Comprueba que el reparto cubre el 100 % de la sociedad.',
     table(['Socia','Reparto correcto','Reparto con error'],[['Primera','50 %','50 %'],['Segunda','30 %','30 %'],['Tercera','20 %','30 %'],['Total','100 %','110 %']])),
    question('Encuentra el reparto imposible','Cada fila recoge a todos los socios. Los porcentajes son exactos.',
     task('intruder','Señala la fila incorrecta.',{options:['55 %, 30 % y 15 %','40 %, 35 % y 30 %','62 %, 28 % y 10 %'],answer:1}),
     'Comprueba cuánto queda para la tercera persona al sumar las otras dos.','El segundo reparto da un 105 %. Después de asignar el 40 % y el 35 %, queda solo un 25 %.'),
    learn('Cuando falta el número de acciones','Puedes recorrer la cuenta al revés. Si tu parte es el 20 % de 80 acciones, multiplica 80 por 20 y divide entre 100. Tienes 16 acciones.\n\nSi sabes que esas 16 son una quinta parte, también puedes reconstruir el total multiplicando 16 por cinco.','Convierte el porcentaje en fracción para pasar de la parte al total y viceversa.'),
    question('¿Cuántas acciones hay en total?','Tus 35 acciones representan un 25 % de la empresa. Todas las acciones son iguales.',
     numeric(140,'acciones'),'El 25 % es una cuarta parte. ¿Cuántas partes iguales necesitas?','Cuatro paquetes de 35 acciones completan el 100 %. Por tanto, la sociedad tiene 140 acciones.')
   ]
  },
  {
   id:455,title:'Montar una empresa con dinero y bienes',
   summary:'Dos personas fundan una empresa de reparto. Una aporta una furgoneta. ¿Cómo encaja en el reparto y cuánto dinero hay para arrancar?',
   takeaway:'Distingue el valor aportado a la sociedad, la propiedad que recibe cada socio y el efectivo disponible.',
   steps:[
    learn('Una furgoneta a cambio de acciones','Al constituir una sociedad, sus fundadores pueden aportar dinero o transmitirle la propiedad de un bien que pueda valorarse en euros.\n\nEn este ejemplo ficticio, aportas una furgoneta valorada en 20.000 € y tu socio ingresa 60.000 €. Entre los dos aportáis 80.000 €, aunque solo haya 60.000 € en la cuenta.','Una aportación de bienes cuenta para el capital, aunque no entre dinero.',
     table(['Socio','Aportación','Valor'],[['Tú','Furgoneta','20.000 €'],['Tu socio','Dinero','60.000 €']])),
    question('¿Qué saldo queda en el banco?','Al crear la sociedad, ingresas 50.000 € y tu socio aporta equipos por 30.000 €. La empresa paga 8.000 € de alquiler.',
     numeric(42000,'€'),'De las dos aportaciones, solo una entra en la cuenta bancaria.','El banco recibe 50.000 € y salen 8.000 €. Los equipos forman parte del negocio, pero no aumentan el saldo de la cuenta.'),
    learn('Ponerle una cifra al bien','Para hacer el reparto, la cifra asignada a la furgoneta importa tanto como el dinero ingresado. En este pacto, cada 1.000 € reconocidos dan una acción.\n\nCon una valoración de 20.000 € te corresponden 20 acciones.','Para acordar el valor de un bien usado, compara su precio con el de otros en un estado similar.'),
    question('¿Qué prueba ayuda a valorar la máquina?','Una socia aporta una máquina usada y propone valorarla como nueva.',
     choice(['El precio de otra usada del mismo modelo y estado','Lo que le gustaría recibir a cambio','El saldo bancario del resto de socios'],0),
     'Busca una referencia comparable que tenga en cuenta el desgaste.','Una máquina similar y en el mismo estado ofrece una referencia independiente para discutir la cifra propuesta.'),
    learn('Hacer el reparto proporcional','En un reparto proporcional, cada socio recibe la misma fracción de acciones que representa su aportación sobre lo aportado por todos.\n\nTu furgoneta representa 20.000 de los 80.000 €. Eso equivale a una cuarta parte. Si se crean 80 acciones iguales, 20 serán tuyas y 60 serán de tu socio.','Comprueba que la fracción aportada coincide con la fracción recibida.'),
    question('Distribuye las doce acciones','Aportas un vehículo de 30.000 €. El taller ingresa 20.000 € y la fábrica, 10.000 €. El reparto es proporcional.',
     task('allocate','Reparte las acciones según lo aportado.',{labels:['Tú','Taller','Fábrica'],budget:12,tokenUnit:'1 acción',answer:[6,4,2]}),
     'Entre los tres aportan 60.000 €. Divide esa cifra por las doce acciones.','Cada 5.000 € aportados dan una acción. Recibes seis, el taller cuatro y la fábrica dos. Entre todos completáis las doce.'),
    learn('Lo que hace falta para abrir','El reparto puede ser justo y, aun así, faltar dinero para el primer día. Los fundadores necesitan saber qué gastos deben pagar ahora y qué bienes tienen ya.\n\nSi la furgoneta cubre la necesidad de transporte, puedes quitar su compra del presupuesto. Para pagar el seguro sigue haciendo falta dinero.','Un bien puede evitar una compra sin servir para pagar los demás gastos.'),
    question('¿Qué plan permite abrir hoy?','Necesitas una máquina y 12.000 € para otros pagos. Comprar la máquina costaría 20.000 €. No puedes venderla.',
     task('table','Comprueba los dos planes.',{columnLabels:['Recursos','¿Bastan?'],rows:[row('Máquina y 13.000 €',['Sí','No'],0),row('Solo 30.000 €',['Sí','No'],1)]}),
     'Si la máquina aún no está, añade su coste a los demás pagos.','Con máquina basta tener 12.000 €. Sin ella necesitas 32.000 €, por lo que faltan 2.000 € en el segundo plan.')
   ]
  },
  {
   id:456,title:'El coste de conseguir una participación',
   summary:'¿Puede quien menos ha pagado tener más acciones? Compara recibos y averigua qué se puede deducir de cada cifra.',
   takeaway:'La factura depende del precio pagado por cada acción. La participación depende de cuántas acciones iguales tienes sobre el total.',
   steps:[
    learn('Leer un importe por unidad','Te ofrecen tres acciones a 14 € cada una. Los 14 € son el precio unitario. Para hallar el importe conjunto, multiplica ese precio por el número de acciones. Aquí pagarías 42 €.','Importe de la compra = precio de cada acción × cantidad adquirida.'),
    question('¿Qué pareja de recibos encaja?','Compras 4 acciones a 7 € y después 3 a 8 €. Elige el importe sin gastos de cada compra.',
     task('diagram','Completa los dos recibos.',{rows:[row('Primera compra',['11 €','28 €','32 €'],1),row('Segunda compra',['24 €','21 €','11 €'],0)]}),
     'Cada grupo tiene su propio precio. Calcula los importes por separado.','El primer recibo recoge 4 × 7 = 28 €. En el segundo, 3 × 8 = 24 €. La cantidad y el precio han cambiado.'),
    learn('La misma parte a distinto precio','Pagaste 100 € por diez acciones en enero y tu hermana pagó 120 € por otras diez en junio. Conserváis todas y son acciones iguales de la misma sociedad.\n\nLas veinte tienen los mismos derechos por unidad. Los 20 € extra que desembolsó tu hermana no le dan una parte mayor de la empresa.','Los derechos de dos acciones iguales no dependen de lo que pagó cada titular.',
     table(['Titular','Acciones','Coste'],[['Tú','10','100 €'],['Tu hermana','10','120 €']])),
    question('¿Quién posee una parte mayor?','Compras 12 acciones a 5 €. Tu socio compra 10 a 7 €. Son acciones iguales de la misma empresa.',
     choice(['Tu socio, que gastó más','Los dos tenéis la misma parte','Tú, que compraste más acciones'],2),
     'Compara los títulos que conserva cada cual. El coste responde a otra pregunta.','Tienes dos acciones más pese a pagar 60 € en total. Los 70 € que pagó tu socio compraron una parte menor.',{calculator:true}),
    learn('¿Cuántas acciones puedes comprar?','Divide tu presupuesto entre el precio de cada acción. Algunas plataformas de inversión permiten comprar acciones fraccionadas, es decir, partes de una acción. Si la tuya solo admite acciones enteras, descarta los decimales del resultado.\n\nPor ejemplo, con 50 € y a 12 € cada acción, puedes comprar cuatro acciones enteras. Te sobran 2 €, insuficientes para comprar la quinta.','Si solo puedes comprar acciones enteras, comprueba que una más superaría tu presupuesto.'),
    question('Marca la compra máxima posible','Tienes 95 € y solo puedes comprar acciones enteras a 12 € cada una, sin gastos.',
     task('slider','Ajusta el número de acciones.',{min:0,max:12,step:1,initial:4,answer:7,tolerance:0,unit:'acciones'}),
     'Prueba dos cantidades consecutivas y compara el coste con el dinero disponible.','Siete cuestan 84 € y ocho costarían 96 €. Aunque te falte un solo euro para la octava, el límite son siete.'),
    learn('Partir del porcentaje deseado','Quieres tener el 10 % de una empresa formada por 200 acciones iguales. Primero traduce ese objetivo a 20 acciones.\n\nSi ya tienes 5, te faltan 15. Para calcular lo que te costaría completar tu parte, aplica el precio que te piden ahora solo a esas 15 acciones.','Para ampliar tu parte cuenta cuánto te falta, sin volver a pagar las acciones que ya tienes.',
     flow('Objetivo del 10 % de 200','20 acciones en total','Ya tienes 5','Te faltan 15')),
    question('¿Cuánto te falta por gastar?','Ya tienes 8 de las 120 acciones iguales de un negocio. Quieres llegar al 25 %. Puedes comprar las que te faltan a 6 € cada una, sin gastos.',
     numeric(132,'€'),'Calcula la cuarta parte de 120, resta las que tienes y multiplica por el precio.','Necesitas 30 acciones en total. Compras las 22 que faltan a 6 € cada una y pagas 132 €.')
   ]
  },
  {
   id:457,title:'¿Sale adelante la propuesta?',
   summary:'Una sociedad quiere cambiar su nombre. Descubre cómo el mismo apoyo puede producir resultados distintos al cambiar las reglas de la reunión.',
   takeaway:'Comprueba quién está representado, sobre qué total se cuentan los votos y qué mínimo exige el acuerdo.',
   steps:[
    learn('Una reunión de accionistas','La **junta** es la reunión en la que los accionistas votan determinados asuntos de la sociedad. Vamos a usar las reglas de una empresa ficticia que quiere cambiar de nombre.\n\nEn ella, cada acción da un voto. Una persona con seis acciones puede tener más votos que cinco personas con una acción cada una.','Cuando cada acción aporta un voto, contar personas puede llevar a un resultado erróneo.'),
    question('¿Qué opción reúne más votos?','Cada acción da un voto. Tienes 7 acciones. Dos socios con 3 y 2 acciones apoyan la otra opción.',
     choice(['La de tus dos socios','La tuya','Hay empate'],1),
     'Cuenta primero las acciones de quienes se han unido.','Tus dos socios reúnen cinco votos. Con tus siete acciones sumas siete votos aunque votes en solitario.'),
    learn('El mínimo para poder decidir','Para celebrar esta junta se exige que estén representadas al menos 60 de las 100 acciones. A ese mínimo se le llama **quórum**.\n\nCuenta también a quien haya autorizado a otra persona a representarle. Evita sumar dos veces las mismas acciones.','El quórum exige suficiente participación antes de contar votos a favor.',
     table(['Representación','Acciones'],[['En persona','48'],['Por delegación','12'],['Sin representar','40']])),
    question('Señala las dos reuniones válidas','Hacen falta al menos 60 acciones representadas. Cada acción aparece en una sola categoría.',
     task('all','Marca las que alcanzan el mínimo.',{options:['40 en persona y 20 delegadas','55 en persona y 4 delegadas','61 en persona, ninguna delegada','29 en persona y 30 delegadas'],answers:[0,2]}),
     'Suma las dos formas de participar. Llegar justo a 60 es suficiente.','Las representaciones suman 60, 59, 61 y 59 acciones. La primera y la tercera reunión cumplen el requisito.'),
    learn('¿Más de la mitad de qué?','En la junta hay 70 acciones representadas. Para aprobar el cambio se exige **más de la mitad de las representadas**, incluidas las que se abstienen, es decir, las que no votan ni a favor ni en contra.\n\nCon 35 votos favorables llegas justo a la mitad. El primer resultado que sirve es 36.','El acuerdo fija el conjunto sobre el que se calcula la mayoría.'),
    question('¿Cuántos votos a favor faltan?','Hay 80 acciones representadas. Hacen falta más de la mitad de las representadas. El recuento provisional lleva 38 votos a favor y aún quedan votos por contar.',
     numeric(3,'votos'),'Busca el primer número entero que supere la mitad de 80.','El mínimo son 41 votos. Con 38 ya contados hacen falta otros tres. Con dos llegarías justo al 50 %.'),
    learn('El efecto de una abstención','Con 30 votos a favor, 25 en contra y 15 abstenciones, el resultado depende de la regla.\n\nSi solo cuentas los votos a favor y en contra, ganan los 30 síes entre 55 votos. Si necesitas más de la mitad de las 70 acciones presentes, la propuesta queda por debajo.','Una abstención puede alterar el resultado si cambia el total que se usa como referencia.',
     compare(['Sobre 55 votos','Solo síes y noes','Mínimo de 28 síes','30 bastan'],['Sobre 70 presentes','Incluye abstenciones','Mínimo de 36 síes','30 no bastan'])),
    question('Aplica las dos reglas al recuento','Votan 42 a favor, 38 en contra y 10 se abstienen. En ambos casos se exige superar la mitad.',
     task('table','Calcula el resultado en cada caso.',{columnLabels:['Base de cálculo','¿Se aprueba?'],rows:[row('90 presentes',['Sí','No'],1),row('80 votos sí o no',['Sí','No'],0)]}),
     'Compara 42 con la mitad de cada base de cálculo.','Sobre 90, los 42 síes quedan por debajo de 45. Sobre 80, superan los 40. La votación es idéntica.',{calculator:true})
   ]
  },
  {
   id:458,title:'¿Qué deudas son tuyas?',
   summary:'Tus acciones pierden todo su valor. ¿Se hace cargo la sociedad de lo que pediste prestado para comprarlas? ¿Y tú de las facturas que debe ella?',
   takeaway:'La inversión en acciones y los préstamos que has firmado por tu cuenta tienen compromisos distintos.',
   steps:[
    learn('El nombre que figura en la deuda','Pides un préstamo para comprar acciones de una promotora de conciertos. Ese mismo día, la promotora pide otro para renovar sus instrumentos.\n\nLos dos contratos tienen relación con el mismo negocio. Para saber quién ha de devolver cada importe, mira a nombre de quién se ha pedido cada préstamo.','Identifica al deudor de cada contrato, aunque los préstamos tengan el mismo destino.'),
    question('¿A quién debe reclamar el banco?','La sociedad pidió el préstamo para reformar el local. Tu préstamo personal sirvió para comprar sus acciones.',
     match(['Importe de la reforma del local','A la sociedad'],['Dinero para tus acciones','A ti']),
     'La finalidad puede estar relacionada. Comprueba quién recibió cada préstamo.','La sociedad devuelve el dinero que pidió para reformar el local. Tu contrato te obliga a devolver el préstamo personal.'),
    learn('El precio que pagaste y el cierre','Al cerrar definitivamente una sociedad se resuelven los cobros y pagos pendientes. Si sobra dinero, se reparte. En esta sociedad ficticia, cada acción recibe la misma **cuota de liquidación**, el importe final que le corresponde.\n\nEl reparto depende de las acciones que conservas, aunque hubieras pagado mucho más por ellas.','El precio que pagaste por la acción no garantiza que vayas a recuperarlo.',
     {sourceLabel:'Consultar el criterio de la CNMV',sources:[{title:'CNMV · Derecho a la cuota de liquidación',url:'https://www.cnmv.es/portal/inversor/Acciones?lang=es'}]}),
    question('¿Qué parte de tu compra recuperas?','Pagaste 1.200 € por 30 acciones. La cuota definitiva al cierre es de 10 € por acción. Escribe el porcentaje de lo pagado que recibes.',
     numeric(25,'%'),'Calcula el importe recibido y exprésalo como una fracción de tu desembolso.','Las 30 acciones dan derecho a 300 €. Recibes 300 de los 1.200 € que pagaste, una cuarta parte o un 25 %.'),
    learn('Cuando el dinero se acaba','En una sociedad anónima, o S. A., ser accionista por sí solo no te obliga a pagar las deudas de la empresa con tus bienes personales. Es la **responsabilidad limitada**.\n\nSi pagaste tus acciones por completo y la sociedad cierra sin sobrante, puedes perder toda la inversión. Las deudas que hayas asumido aparte se rigen por sus propios acuerdos.','En este supuesto, el importe que recibe el accionista puede caer hasta cero.',
     {sourceLabel:'Consultar la regla para sociedades anónimas',sources:[{title:'Ley de Sociedades de Capital · Artículo 1.3',url:'https://www.boe.es/buscar/act.php?id=BOE-A-2010-10544#a1'}]}),
    question('Corrige el reparto de la pérdida','A una sociedad anónima le faltan 6.000 €. Solo eres accionista y pagaste íntegramente tu mitad del capital.',
     task('repair','Sustituye el importe incorrecto.',{rows:[{...row('Por ser accionista debo aportar 3.000 € al cierre.',['0 €','6.000 €','1.500 €'],0),wrongWord:'3.000 €'}]}),
     '¿Produce un déficit la misma clase de reparto que un sobrante?','Puedes quedarte sin recuperar nada. Tener el 50 % de las acciones no te obliga a cubrir la mitad del déficit de la sociedad.'),
    learn('La deuda que firmaste tú','Pagaste 1.000 € por tus acciones usando 600 € de tu bolsillo y 400 € que te prestó tu hermana. Esa deuda es tuya porque tú pediste el préstamo.\n\nSi la empresa cierra sin dejar sobrante, las acciones quedan sin valor y sigues debiendo 400 €. El préstamo financió parte de esos mismos 1.000 €.','Un préstamo personal para comprar acciones sigue pendiente aunque la inversión desaparezca.'),
    question('Marca las dos conclusiones válidas','Pagaste 900 € por acciones, 300 € con un préstamo personal pendiente sin intereses. Al cerrar no recuperas nada.',
     task('all','Elige dos conclusiones.',{options:['El préstamo queda cancelado','Sigo debiendo 300 €','He perdido los 900 € invertidos','La pérdida total suma 1.200 €'],answers:[1,2]}),
     'Los 300 € prestados ya estaban dentro del precio de compra.','Pierdes los 900 € y sigues debiendo 300 €. Sumarlos a la pérdida contaría dos veces la parte financiada.')
   ]
  },
  {
   id:459,title:'Caso práctico · El cine de la plaza',
   summary:'Fundas un cine de verano con dos negocios de tu barrio. Sigue el proyecto desde el reparto de acciones hasta una oferta por el cine.',
   takeaway:'Combina tus acciones, los acuerdos del cine y las condiciones de la oferta para evaluar el desenlace.',
   steps:[
    learn('Un cine en el barrio','En este caso ficticio fundas Cine de la Plaza con la librería y el bar del barrio. Acordáis entregar una acción por cada 1.000 € aportados al capital.\n\nTransmites al cine un proyector valorado en 30.000 €. Los otros dos socios aportan dinero. El ayuntamiento os alquila la plaza durante dos veranos.','Solo cuentan para el reparto las aportaciones de capital de los tres socios.',
     table(['Socio','Aportación','Importe'],[['Tú','Proyector','30.000 €'],['Librería','Ingreso','40.000 €'],['Bar','Ingreso','10.000 €']])),
    question('Completa la ficha de apertura','Aportas equipo por 30.000 €. Los otros socios ingresan 50.000 €. Cada 1.000 € aportados dan una acción.',
     task('table','Reconstruye el punto de partida.',{columnLabels:['Concepto','Al abrir'],rows:[row('Acciones entre todos',['50','80','30'],1),row('Dinero en cuenta',['50.000 €','80.000 €','30.000 €'],0)]}),
     'Haz dos sumas distintas. Incluye el proyector solo en la del capital.','Se reconocen 80.000 € de capital, suficientes para 80 acciones. En la cuenta hay 50.000 € porque el resto es equipo.'),
    learn('La primera tormenta','En junio, las lluvias obligan a suspender varios pases y toca devolver entradas. Faltan 6.000 € para atender los pagos del mes.\n\nEl bar, que tiene diez acciones, ofrece prestar al cine ese importe sin intereses hasta septiembre. El acuerdo se firma por separado y ese mismo día llega la transferencia.','El cine recibe dinero con una fecha de devolución y mantiene el reparto inicial.'),
    question('Detecta el error en el acta','El cine acepta los 6.000 € del bar como préstamo sin intereses. Señala la anotación incorrecta.',
     task('intruder','Localiza la anotación errónea.',{options:['El bar pasa a tener 16 acciones','El cine deberá devolver 6.000 €','La cuenta del cine recibe 6.000 €'],answer:0}),
     '¿Se aplica el acuerdo de una acción por cada mil euros a cualquier ingreso?','La regla de las acciones se aplicaba al capital. El bar es acreedor por los 6.000 € y conserva sus diez acciones.'),
    learn('La votación del segundo verano','Tras devolver el préstamo en septiembre, estudiáis cambiar el horario para el segundo verano y acordáis someterlo a votación.\n\nEstán representadas las 80 acciones. Cada una tiene un voto y hace falta más de la mitad de los 80 para cambiar el horario. Cada socio votará con todas sus acciones en el mismo sentido.','Para cambiar el horario hacen falta al menos 41 de los 80 votos.',
     table(['Socio','Votos'],[['Librería','40'],['Tú','30'],['Bar','10']])),
    question('Elige las dos alianzas que bastan','Hay que superar 40 votos. La librería tiene 40, tú 30 y el bar 10. Prueba cada pareja por separado.',
     multi(['La librería y tú','El bar y tú','La librería y el bar'],[0,2]),
     'Suma los votos de cada pareja y descarta la que solo alcanza la mitad.','Con la librería reúnes 70 votos. La librería y el bar suman 50. Con el bar te quedas en 40 y empatas con el resto.'),
    learn('La oferta del festival','Tras el segundo verano, un festival propone comprar las 80 acciones del cine al mismo precio por acción. El acuerdo solo se cerrará si aceptáis los tres socios.\n\nCada socio tiene un mínimo que quiere cobrar por su parte. Divide cada mínimo entre las acciones de ese socio. Para que aceptéis todos hay que alcanzar el mayor precio por acción que salga.','Una oferta por todas las acciones debe satisfacer a cada vendedor si se exige unanimidad.',
     table(['Socio','Acciones','Mínimo'],[['Tú','30','18.000 €'],['Librería','40','20.000 €'],['Bar','10','7.000 €']])),
    question('¿Cuál es la oferta mínima por el cine?','El festival compra las 80 acciones al mismo precio por acción. Las tres partes deben aceptar. Usa los mínimos que pide cada socio.',
     numeric(56000,'€'),'Calcula el precio mínimo por acción de cada socio y multiplica el mayor por 80.','Tú pides 600 € por acción, la librería 500 € y el bar 700 €. Para que los tres aceptéis hacen falta 700 × 80 = 56.000 €.',
     table(['Socio','Acciones','Mínimo'],[['Tú','30','18.000 €'],['Librería','40','20.000 €'],['Bar','10','7.000 €']]))
   ]
  }
 ],
 exam:[
  examQuestion(450,'¿Qué hecho cambia lo que posees?','Tienes acciones de la sociedad que explota un teatro. Quieres saber en qué caso dejas de ser accionista de esa sociedad.',
   choice(['El teatro adopta una nueva marca','Vendes todas tus acciones','La sociedad abre otro teatro'],1),
   'Al vender todas tus acciones dejas de participar en la sociedad. Un cambio de marca o de locales no transfiere tus acciones.'),
  examQuestion(451,'Elige las dos conclusiones seguras','Vendes todas tus acciones de la fábrica al encargado. Conservas tu puesto en la dirección hasta diciembre.',
   multi(['El encargado adquiere acciones','El encargado te sustituye hoy en la dirección','Sigues dirigiendo la fábrica sin tener acciones'],[0,2]),
   'El encargado recibe las acciones. El acuerdo te mantiene en tu puesto hasta diciembre, aunque hayas vendido toda tu participación.'),
  examQuestion(452,'¿A quién corresponde cada derecho?','El taller alquila su local a la sociedad Nube. Nube entrega un encargo a un cliente que aún debe pagarlo. Posees todas las acciones de Nube.',
   match(['Propiedad del local','El taller'],['Cobro del encargo','Nube'],['Propiedad de las acciones','Tú']),
   'La sociedad ocupa un local ajeno y puede reclamar el pago de su servicio. Tú posees las acciones y el taller conserva el local.'),
  examQuestion(453,'¿Qué pago tiene fecha de vencimiento?','Una fundadora entrega 20.000 € en dos acuerdos. Aporta 12.000 € por acciones y presta el resto a un año, con 300 € de intereses totales. Se paga todo al final.',
   numeric(8300,'€'),'La parte prestada suma 8.000 €. Añadir los intereses da un pago de 8.300 € al año.'),
  examQuestion(454,'¿Qué porcentaje tiene la tercera socia?','Una empresa tiene 200 acciones iguales y tres socias. La primera posee 70 y la segunda tiene el 40 %.',
   numeric(25,'%'),'70 de 200 son el 35 %. Sumado al 40 % da un 75 %. A la tercera socia le corresponde el 25 % restante.'),
  examQuestion(455,'¿Qué cambia al sustituir la aportación?','Se sustituye una aportación de 25.000 € en dinero por una máquina del mismo valor. Se mantiene la misma regla de acciones por euro aportado.',
   choice(['El capital baja 25.000 €','El socio obtiene menos acciones','Hay 25.000 € menos en la cuenta'],2),
   'La máquina mantiene el importe aportado y las acciones asignadas. La sociedad arranca con menos efectivo.'),
  examQuestion(456,'Ordena de menor a mayor desembolso','Ordena las compras por su coste total, sin gastos. Cada precio es por acción.',
   order(['8 acciones a 9 €','5 acciones a 14 €','10 acciones a 6 €'],[2,1,0]),
   'Diez a 6 € cuestan 60 €. Cinco a 14 € cuestan 70 €. Ocho a 9 € cuestan 72 €.'),
  examQuestion(457,'¿Es válido el cambio?','Se exigen al menos 75 acciones representadas y más de la mitad de ellas a favor. Hay 31 síes, 29 noes y 15 abstenciones. Cada acción da un voto.',
   choice(['Hay quórum, pero faltan votos a favor','Se aprueba porque los síes ganan a los noes','Falta quórum porque solo hay 60 síes y noes'],0),
   'Están representadas 75 acciones, incluidas las abstenciones. Hacen falta 38 síes y solo hay 31.'),
  examQuestion(458,'¿Cuánto sigues debiendo personalmente?','Invertiste 3.000 € en acciones de una sociedad anónima. Te prestaron personalmente 1.200 € sin intereses y has devuelto 500 €. La sociedad cierra sin sobrante y sin otras obligaciones tuyas.',
   numeric(700,'€'),'La deuda personal queda en 1.200 − 500 = 700 €. El cierre de la sociedad no cancela ese préstamo.'),
  examQuestion(459,'¿Cuánto recibes por ambos acuerdos?','Al cerrar, la sociedad te devuelve 10.000 € que le prestaste. Después de todos los pagos queda un sobrante definitivo de 40.000 €. Tienes 15 de las 60 acciones iguales.',
   numeric(20000,'€'),'Recibes 10.000 € por el préstamo. Del sobrante te corresponde una cuarta parte, otros 10.000 €. Suman 20.000 €.')
 ]
};
