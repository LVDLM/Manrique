// ---- Guion: árbol de escenas ----
const T=(m,alt)=>({tipo:"habla",m,alt});
const V=(id,m,opts={})=>({tipo:"verso",id,m,...opts});
const ACTOS=[
{t:"Acto primero",s:"La vida que pasa",c:"Coplas 1 a 13",nodos:[
 T("Buenas noches, don Jorge. Velas solo, con la pluma en la mano y tu padre en el pensamiento. No temas, que hoy no vengo por ti. Vengo a conversar."),
 {tipo:"eleccion",m:"Dime primero qué buscas al escribir.",ops:[
  ["Quiero llorar a mi padre hasta que se me acaben las palabras.","Llorar es justo. Mas un llanto se apaga, y yo te he de pedir algo que dure. Antes de hablar de él, habla de todos."],
  ["Quiero que quien me lea despierte y vea cómo vive.","Entonces no empieces por tu padre. Empieza por quien te escucha, que anda dormido."],
  ["Quiero vencerte, Muerte, con mis versos.","Muchos lo han intentado con espadas. Prueba con la pluma, y veremos qué parte de ti se me escapa."]]},
 {tipo:"eleccion",clave:"respVidas",m:"Y otra pregunta, que guardaré para más tarde. ¿Cuántas vidas tiene un hombre?",ops:[
  ["Una sola, y tú la acabas.","Eso crees esta noche. Volveremos sobre ello."],
  ["Dos: la del cuerpo y la del alma.","Te dejas una, y es la que te ha puesto la pluma en la mano."],
  ["Tres.","Lo dices pronto. Habrá que ver si sabes nombrarlas."]]},
 V("c1a","Llama, pues, al que duerme. ¿Cómo lo despiertas?"),
 V("c1b","Ya abre los ojos. ¿Y qué le dirás de los gozos que recuerda?"),
 V("c3a","Hablas del tiempo, pero a mí aún no me has nombrado. Muéstrame con una imagen adónde va todo eso que pasa."),
 {tipo:"ruta",m:"Río y mar. Bien. ¿Por dónde quieres seguir? Elige dos sendas, en el orden que gustes.",n:2,ops:[
  ["El viaje de la vida",V("camino","Si la vida es agua que corre, el hombre es caminante. Cuenta su jornada entera.")],
  ["La edad que todo lo gasta",V("edad","Mira tus manos a la luz de la vela. ¿Qué hace el tiempo con la fuerza de los mozos?")],
  ["La Fortuna y su rueda",V("fortuna","Los hombres se fían de sus haciendas como si fueran firmes. Desengáñalos.")]]},
 {tipo:"reto",m:"Antes de seguir, enséñame que conoces tu propio molde. ¿Cómo está hecha cada mitad de tu copla?",ops:["Dos octosílabos y un tetrasílabo, dos veces, con rima abc abc","Cuatro octosílabos con rima abab","Endecasílabos y heptasílabos con rima libre"],ok:0,
  n:"Es la sextilla de pie quebrado o copla manriqueña: 8a 8b 4c 8a 8b 4c. Cada copla une dos sextillas (abc abc def def). El pie quebrado, a veces de cinco sílabas por compensación, frena el verso como un toque de campana."}
]},
{t:"Acto segundo",s:"Los que fueron",c:"Coplas 14 a 29",nodos:[
 T("Has hablado de todos los hombres. Ahora dame nombres. Yo los recuerdo uno por uno."),
 V("c14","Dirás que a los grandes los trato con más miramiento."),
 V("c16","Deja a los antiguos, que nadie de tu tiempo los vio. Pregúntame por los de ayer."),
 {tipo:"ruta",m:"Preguntas y preguntas, y yo callo. ¿Por qué más quieres preguntar? Elige dos.",n:2,ops:[
  ["Las damas y las fiestas",V("damas","Hubo en aquella corte música, danza y amores. Llámalos.")],
  ["Las riquezas del rey Enrique",V("tesoros","Don Enrique tuvo vajillas, monedas y caballos. ¿Dónde están?")],
  ["El poderoso condestable",V("condestable","Acuérdate de don Álvaro, que mandó más que nadie y acabó en el cadalso.")]]},
 V("c24","Quedan los castillos. ¿No dirás que también contra mí hay murallas?"),
 {tipo:"eleccion",m:"Reyes, galas, torres: todo lo he llevado. Entonces, don Jorge, ¿no queda nada?",ops:[
  ["Nada. Todo es humo.","Si así fuera, romperías esos pliegos. Y no los rompes. Háblame de él."],
  ["Queda lo que un hombre hizo, mientras haya quien lo cuente.","Ahora nombras la segunda vida sin saberlo. Háblame de él."],
  ["Quedan sus riquezas y sus títulos.","¿Los mismos que acabas de ver deshacerse como rocío? Mira mejor. Háblame de él."]]},
 V("c26","¿Quién fue don Rodrigo para los suyos y para sus contrarios?"),
 V("c29","¿Y en qué se distingue de aquellos señores cargados de oro?"),
 {tipo:"reto",m:"Muchas veces me has preguntado «¿qué se hicieron?». Los doctos tienen un nombre para ese modo de preguntar.",ops:["Ubi sunt","Carpe diem","Locus amoenus"],ok:0,
  n:"Ubi sunt: preguntar dónde están los que ya no están. No invita a gozar el momento (carpe diem) ni describe un paraje ameno (locus amoenus)."}
]},
{t:"Acto tercero",s:"En Ocaña",c:"Coplas 33 a 40",nodos:[
 T("Yo estuve con él, y tú lo sabes. Te contaré cómo fue y tú lo pondrás en coplas. No fui como me pintan en las danzas, riendo y arrastrando a la gente. A tu padre le hablé con cortesía."),
 V("c33","Empieza por mi llegada. ¿Cómo la contarás?"),
 V("c35a","Le dije que no le amargara la última batalla, porque algo suyo iba a quedar aquí. Pon mis palabras."),
 V("c35b","Pero no quise engañarlo sobre lo que vale eso que queda."),
 V("c36","Él quiso saber cómo se gana la vida que no acaba."),
 V("c37","Y entonces le di esperanza."),
 V("c38","Ahora deja hablar a tu padre. ¿Cómo me respondió?"),
 V("c40","Termina tú, que eres su hijo. ¿Cómo se fue, y qué os dejó?"),
 {tipo:"reto",m:"Antes de irme, don Jorge: ordena las tres vidas, de la que menos vale a la que más.",ops:["Terrenal, de la fama, eterna","De la fama, terrenal, eterna","Terrenal, eterna, de la fama"],ok:0,
  n:"La terrenal es perecedera; la de la fama es «más larga» y «muy mejor», pero «tampoco no es eternal»; la eterna es «el vivir que es perdurable»."}
]}];
const REACCION={
 alta:["Esos versos quedarán cuando tú ya no estés.","Callo y escucho. Así suena tu voz.","Ni yo podría borrar esos versos.",
  "Me has dejado sin réplica, y eso me ocurre pocas veces.","Así se habla. Tu padre te habría escuchado en silencio.",
  "He oído a muchos poetas. A pocos con esa claridad.","Pocas palabras y todas en su sitio.","Sigue, que la noche es tuya.",
  "Eso se dirá de memoria cuando nadie recuerde a los reyes.","Hasta a mí me cuesta seguir mi camino después de oírte."],
 media:["Suena bien, pero otro pudo escribirlo. Aún no eres tú.","La medida está; le falta el nervio.","Casi. Compara y verás dónde flaquea.",
  "Hay oficio en esos versos. Falta que se claven.","Vas por buen camino, pero te has quedado a media jornada.","Eso lo diría cualquier trovador de la corte. Tú puedes más."],
 baja:["Tu verso cojea, don Jorge.","Eso se lo lleva el viento antes que yo.","Así no despiertas a nadie.",
  "Cuenta las sílabas, que yo tengo tiempo de sobra.","Se te ha quebrado algo más que el pie.","Respira y vuelve a oírlo: no suena."]};
const ACIERTO=["¡Correcto!","¡Muy bien visto!","¡Exacto!","¡Así es!","¡Buen ojo!","¡Acertaste de lleno!","¡Respuesta certera!","¡Eso es!"];
const FALLO=["No era esa.","Esta vez no.","Casi, pero no.","Hay que mirarlo otra vez."];

// Cuando eligen la versión que imita bien a Manrique sin ser la suya
const CERCANO=[
 "No es lo que Manrique escribiría, pero has captado su estilo.",
 "Suena a Manrique, pero no es de Manrique: te has acercado mucho.",
 "Casi. Has oído la música de las Coplas, aunque estos versos no son suyos.",
 "Buen oído: la forma se parece a la suya. Falta lo que solo él sabía decir.",
 "Manrique lo habría dicho de otro modo, pero vas por buen camino.",
 "Se nota que has leído las Coplas. Estos versos se le parecen, sin llegar a ser los suyos."];
