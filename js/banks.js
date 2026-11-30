/* Bancos de contenido por giro — Cubo Creativo. Placeholders: {negocio} {producto} {ciudad} {publico} {promo} */
(function (G) {
var B = {};
B.comida = {
  label: "Restaurante / comida / antojitos", emoji: "🌮", lugar: "el restaurante", clientes: "comensales", accion: "pedir",
  productos: ["pozole", "tacos", "comida corrida", "mole", "hamburguesas"],
  dolores: ["no saber qué comer hoy", "llegar tarde de trabajar sin ganas de cocinar", "pagar caro por porciones chiquitas", "esperar mucho por su pedido", "comida que llega fría a domicilio"],
  deseos: ["comer rico como en casa", "un antojo que valga la pena", "porciones que llenan a buen precio", "pasar un buen rato en familia", "recibir su pedido rápido y caliente"],
  tips: [
    { titulo: "5 señales de que una comida está hecha con cariño", puntos: ["Ingredientes frescos del día", "Salsas hechas en casa, no de bote", "Tortillas calientitas", "Sazón que no cambia de un día a otro", "Te atienden como de la familia"] },
    { titulo: "Cómo pedir para toda la familia sin gastar de más", puntos: ["Pide paquetes familiares en vez de platillos sueltos", "Pregunta por la comida del día", "Aprovecha los días de promoción", "Comparte entradas grandes", "Pide por WhatsApp para evitar filas"] },
    { titulo: "Lo que no sabías de nuestro {producto}", puntos: ["De dónde vienen los ingredientes", "Cuánto tiempo se cocina", "El secreto de la receta (sin revelarlo todo 😉)", "Con qué se acompaña mejor", "A qué hora sale más fresco"] }
  ],
  detras: ["preparando la salsa del día desde temprano", "el mercado de la mañana comprando ingredientes frescos", "la cocina antes de abrir", "el equipo sirviendo en hora pico", "empacando pedidos a domicilio", "la primera tanda de {producto} del día"],
  proceso: ["Ingredientes frescos sobre la mesa", "Las manos del cocinero preparando", "El vapor y el sonido del comal o la olla", "Emplatado en cámara lenta", "Primer bocado del cliente (con su permiso)"],
  mitos: [{ mito: "Lo rico siempre es caro", verdad: "Tenemos opciones completas a precio justo" }, { mito: "La comida a domicilio llega fría", verdad: "Empacamos para que llegue calientita" }, { mito: "Comer fuera es solo para ocasiones especiales", verdad: "Cualquier día es buen día para darte un gusto" }],
  objeciones: [{ o: "¿No está muy caro?", r: "Nuestras porciones son para llenar; compara precio por plato y verás" }, { o: "¿Tardan mucho?", r: "Si pides por WhatsApp te lo tenemos listo a tu hora" }, { o: "¿Tienen servicio a domicilio?", r: "Pregúntanos por la zona de entrega en {ciudad}" }],
  encuestas: ["¿Picante o sin picante?|🔥 Picante|😇 Sin picante", "¿Para comer aquí o para llevar?|🍽️ Aquí|🛵 Llevar", "¿Qué se te antoja hoy?|{producto}|Sorpréndeme", "¿Salsa verde o roja?|🟢 Verde|🔴 Roja"],
  ganchos: ["Si no has probado el {producto} de {negocio}, no conoces {ciudad} 🤤", "Así se ve un {producto} hecho desde las 6 de la mañana", "La comida que te hace sentir en casa de tu abuela", "Este es el plato que más piden en {negocio} (y no es casualidad)", "¿Hambre? Mira esto antes de decidir qué comer hoy", "3 razones por las que nuestros clientes regresan cada semana"],
  hashtags: ["#ComidaCasera", "#Antojitos", "#ComidaMexicana", "#DondeComer", "#SazónMexicano", "#Foodie"]
};
B.abarrotes = {
  label: "Abarrotes / minisúper / tienda", emoji: "🛒", lugar: "la tienda", clientes: "vecinos", accion: "comprar",
  productos: ["despensa básica", "refrescos fríos", "frutas y verduras", "productos de limpieza", "botanas"],
  dolores: ["caminar lejos por algo que se les olvidó", "que en el súper grande todo sale más caro de lo planeado", "no encontrar productos frescos", "hacer filas largas", "no tener efectivo"],
  deseos: ["resolver el mandado rápido", "precios justos cerca de casa", "un trato amable y de confianza", "que les aparten o lleven su pedido", "encontrar todo en un solo lugar"],
  tips: [
    { titulo: "5 trucos para que tu despensa te rinda toda la semana", puntos: ["Haz lista antes de salir", "Compra frutas y verduras de temporada", "Aprovecha los paquetes y promociones", "Revisa fechas de caducidad", "Guarda lo nuevo atrás y lo viejo adelante"] },
    { titulo: "Lo que debe tener tu alacena básica", puntos: ["Arroz, frijol y pasta", "Aceite, sal y azúcar", "Huevo y leche", "Latas de atún o chiles", "Productos de limpieza esenciales"] },
    { titulo: "Cómo hacer tu pedido sin salir de casa", puntos: ["Mándanos tu lista por WhatsApp", "Te confirmamos precios y existencias", "Lo preparamos mientras tú sigues en lo tuyo", "Pasas por él o te lo llevamos (pregunta la zona)", "Pagas como te acomode"] }
  ],
  detras: ["acomodando la mercancía nueva temprano", "recibiendo al proveedor", "seleccionando la fruta más fresca", "armando un pedido por WhatsApp", "limpiando y ordenando los anaqueles", "la tienda abriendo sus puertas en la mañana"],
  proceso: ["Llega el pedido por WhatsApp", "Buscamos cada producto en el anaquel", "Revisamos fechas y calidad", "Empacamos con cuidado", "Entrega con una sonrisa"],
  mitos: [{ mito: "La tienda de la esquina siempre es más cara", verdad: "Te ahorras pasajes, tiempo y compras de impulso" }, { mito: "En la tienda solo hay lo básico", verdad: "Pregúntanos, seguro lo tenemos o te lo conseguimos" }, { mito: "Hacer pedido por WhatsApp es complicado", verdad: "Solo mandas tu lista y listo" }],
  objeciones: [{ o: "¿Aceptan tarjeta o transferencia?", r: "Pregúntanos las formas de pago disponibles" }, { o: "¿Tienen entrega?", r: "Consulta si llegamos a tu colonia en {ciudad}" }, { o: "¿Por qué no voy al súper?", r: "Aquí resuelves en 5 minutos, cerca de tu casa y con trato de vecino" }],
  encuestas: ["¿Coca o agua de sabor?|🥤 Refresco|💧 Agua", "¿Haces tu mandado diario o semanal?|📅 Diario|🗓️ Semanal", "¿Qué no puede faltar en tu casa?|🥚 Huevo|🫘 Frijol", "¿Te gustaría pedir por WhatsApp?|✅ Sí|🤔 Tal vez"],
  ganchos: ["Lo que se te olvidó comprar, está a una cuadra 😉", "Así preparamos tu pedido cuando nos escribes por WhatsApp", "{promo} — y no tienes que salir de {ciudad} ni hacer fila", "Esto es lo que más compran nuestros vecinos cada semana", "¿Sabías que en {negocio} también puedes...?", "La tienda de confianza de tu colonia tiene novedades"],
  hashtags: ["#TiendaDeLaEsquina", "#Abarrotes", "#ConsumeLocal", "#Despensa", "#ComercioLocal", "#ApoyaLoLocal"]
};
B.belleza = {
  antesDespues: true,
  label: "Estética / barbería / uñas", emoji: "💇", lugar: "la estética", clientes: "clientes", accion: "agendar",
  productos: ["corte de cabello", "fade / degradado", "tinte y mechas", "uñas acrílicas", "tratamiento capilar"],
  dolores: ["un corte que no quedó como lo pidieron", "esperar horas sin cita", "cabello maltratado por tintes", "no saber qué estilo les queda", "uñas que se despegan en días"],
  deseos: ["verse y sentirse bien", "un cambio de look seguro", "atención puntual con cita", "un estilo que dure", "consentirse un rato"],
  tips: [
    { titulo: "5 cuidados para que tu corte dure más", puntos: ["Lava con shampoo adecuado a tu tipo de cabello", "No abuses de la plancha o secadora", "Usa protector térmico", "Agenda tu retoque a tiempo", "Duerme sin amarrar el cabello mojado"] },
    { titulo: "Cómo elegir el corte según tu tipo de cara", puntos: ["Cara redonda: busca altura arriba", "Cara alargada: volumen a los lados", "Cara cuadrada: suaviza con capas", "Cara ovalada: casi todo te queda", "Pregúntanos y te asesoramos sin costo"] },
    { titulo: "Lo que debes saber antes de pintarte el cabello", puntos: ["Haz prueba de alergia", "Llega con el cabello sin productos", "Lleva fotos de referencia", "Pregunta por el cuidado posterior", "Usa productos para cabello teñido"] }
  ],
  detras: ["desinfectando herramientas antes de cada cliente", "preparando la mezcla de tinte", "un antes y después en proceso", "acomodando la estación de trabajo", "practicando una técnica nueva", "el equipo capacitándose"],
  proceso: ["Toma del antes (con permiso del cliente)", "Asesoría: qué quiere y qué le queda", "Manos trabajando en cámara rápida", "Detalles finales de cerca", "El después y la reacción del cliente"],
  mitos: [{ mito: "Cortarse seguido hace que el cabello crezca más rápido", verdad: "Lo que hace es mantener las puntas sanas" }, { mito: "El tinte siempre maltrata", verdad: "Con buena técnica y cuidado no tiene por qué" }, { mito: "Las uñas acrílicas dañan siempre", verdad: "El daño viene de un mal retiro; hazlo con profesionales" }],
  objeciones: [{ o: "¿Necesito cita?", r: "Con cita no esperas; agenda por WhatsApp" }, { o: "¿Y si no me queda?", r: "Te asesoramos antes de empezar para elegir lo que te favorece" }, { o: "¿Cuánto cuesta?", r: "Depende del largo y servicio; mándanos foto y te cotizamos" }],
  encuestas: ["¿Cambio radical o solo retoque?|⚡ Radical|✂️ Retoque", "¿Fade alto o bajo?|⬆️ Alto|⬇️ Bajo", "¿Uñas cortas o largas?|💅 Cortas|💎 Largas", "¿Rubio o castaño?|👱 Rubio|🤎 Castaño"],
  ganchos: ["Este cambio de look tardó 2 horas y valió cada minuto 😍", "Lo que pides vs. lo que te hacemos en {negocio}", "Si tu corte no te dura ni una semana, mira esto", "El error que todos cometen después de pintarse el cabello", "Antes y después: tú decides cuál te gusta más", "¿Por qué tantos en {ciudad} agendan con nosotros cada mes?"],
  hashtags: ["#Barbería", "#Estética", "#CambioDeLook", "#AntesYDespués", "#Uñas", "#Barber"]
};
B.papeleria = {
  label: "Papelería / copias / regalos", emoji: "✏️", lugar: "la papelería", clientes: "clientes", accion: "encargar",
  productos: ["lista de útiles", "impresiones y copias", "material para maquetas", "regalos y envolturas", "engargolados"],
  dolores: ["no encontrar el material que pidió el maestro", "hacer tareas a última hora", "filas largas en temporada escolar", "imprimir con mala calidad", "gastar de más en útiles"],
  deseos: ["resolver la tarea rápido", "tener todo en un solo lugar", "imprimir sin complicaciones", "ahorrar en útiles", "regalos bonitos sin gastar mucho"],
  tips: [
    { titulo: "5 trucos para que tus útiles duren todo el ciclo", puntos: ["Fórralos desde el primer día", "Etiqueta todo con nombre", "Compra calidad en lo que más se usa", "Guarda lo que sobró del año pasado", "Revisa la lista antes de comprar"] },
    { titulo: "Cómo mandar a imprimir sin errores", puntos: ["Envía tu archivo en PDF", "Revisa que no falten páginas", "Indica si es a color o blanco y negro", "Di cuántas copias y si va engargolado", "Pide con anticipación en temporada de entregas"] },
    { titulo: "Material para maquetas: lo que sí funciona", puntos: ["Unicel para bases ligeras", "Silicón frío para pegar seguro", "Pintura acrílica que seca rápido", "Plastilina para detalles", "Pregúntanos ideas, ¡ya hemos visto de todo!"] }
  ],
  detras: ["armando listas de útiles por encargo", "la impresora trabajando sin parar", "acomodando la mercancía nueva", "envolviendo un regalo paso a paso", "preparando paquetes escolares", "un día de entregas de proyectos"],
  proceso: ["Llega la lista o el archivo por WhatsApp", "Buscamos o imprimimos", "Revisamos que esté completo", "Empacamos o engargolamos", "Listo para recoger sin filas"],
  mitos: [{ mito: "En la papelería solo hay cuadernos", verdad: "También imprimimos, engargolamos, enmicamos y tenemos regalos" }, { mito: "Encargar la lista es más caro", verdad: "Te ahorras vueltas y te decimos opciones para todo bolsillo" }, { mito: "Imprimir a color siempre sale caro", verdad: "Pregunta por precios de volumen" }],
  objeciones: [{ o: "¿Puedo mandar mi archivo por WhatsApp?", r: "¡Claro! Mándalo en PDF y te avisamos cuando esté listo" }, { o: "¿Tienen todo lo de la lista?", r: "Mándanos foto de la lista y te confirmamos" }, { o: "¿Y si lo necesito urgente?", r: "Escríbenos y vemos cómo te ayudamos" }],
  encuestas: ["¿Haces la tarea temprano o a última hora?|🌞 Temprano|🌙 Última hora", "¿Cuaderno de cuadro o raya?|🔲 Cuadro|📏 Raya", "¿Lápiz o pluma?|✏️ Lápiz|🖊️ Pluma", "¿Te gustaría encargar tu lista por WhatsApp?|✅ Sí|🤔 Tal vez"],
  ganchos: ["Mamá, papá: la lista de útiles ya no tiene que ser un dolor de cabeza", "Así salvamos tu maqueta a las 8 de la noche 😅", "Lo que nadie te dice antes de mandar a imprimir", "{promo} en {negocio} — corre la voz", "¿Te dejaron una tarea imposible? Mira esto", "El regalo perfecto cuesta menos de lo que crees"],
  hashtags: ["#Papelería", "#ÚtilesEscolares", "#RegresoAClases", "#Impresiones", "#Tareas", "#Regalos"]
};
B.escuela = {
  label: "Escuela / academia / cursos", emoji: "🎓", lugar: "la academia", clientes: "alumnos y papás", accion: "inscribirse",
  productos: ["curso de inglés", "clases de regularización", "curso de computación", "clases de música", "preparación para examen"],
  dolores: ["hijos que se atrasan en la escuela", "no tener tiempo para enseñarles", "cursos caros que no dan resultados", "miedo a reprobar el examen", "no saber qué curso conviene"],
  deseos: ["que sus hijos mejoren calificaciones", "aprender algo útil para el trabajo", "un lugar seguro y confiable", "maestros que expliquen bien", "ver avances reales"],
  tips: [
    { titulo: "5 hábitos de estudio que sí funcionan", puntos: ["Estudia en bloques cortos de 25 minutos", "Explica el tema en voz alta", "Repasa antes de dormir", "Haz ejercicios, no solo leas", "Descansa: la memoria también necesita pausa"] },
    { titulo: "Cómo saber si tu hijo necesita regularización", puntos: ["Baja de calificaciones repentina", "Evita hacer la tarea", "Dice que 'no entiende nada'", "Recados frecuentes del maestro", "Pierde la confianza en sí mismo"] },
    { titulo: "Lo que debes preguntar antes de inscribirte a un curso", puntos: ["¿Cuántos alumnos hay por grupo?", "¿Qué voy a saber hacer al terminar?", "¿Hay clase muestra?", "¿Cómo miden el avance?", "¿Qué horarios manejan?"] }
  ],
  detras: ["preparando el material de la clase", "el salón listo antes de que lleguen", "un maestro explicando un tema difícil", "alumnos trabajando en equipo (con permiso)", "revisando avances de los alumnos", "la graduación o entrega de diplomas"],
  proceso: ["El alumno llega con dudas", "Diagnóstico de nivel", "Clase práctica y dinámica", "Ejercicio resuelto en el pizarrón", "La cara de '¡ya entendí!'"],
  mitos: [{ mito: "Aprender inglés de adulto es imposible", verdad: "Con método y práctica se aprende a cualquier edad" }, { mito: "La regularización es solo para alumnos 'malos'", verdad: "Es para quien quiere entender mejor y ganar confianza" }, { mito: "Los cursos en línea gratis son iguales", verdad: "La guía de un maestro y la constancia hacen la diferencia" }],
  objeciones: [{ o: "¿Hay clase muestra?", r: "Pregúntanos por tu clase de prueba" }, { o: "¿Qué horarios tienen?", r: "Tenemos opciones; escríbenos y te mandamos los horarios" }, { o: "¿Cuánto tiempo tarda en verse el avance?", r: "Cada alumno es distinto; te damos seguimiento y reportes" }],
  encuestas: ["¿Qué materia se te complica más?|➗ Matemáticas|📖 Español", "¿Clases en la mañana o en la tarde?|🌞 Mañana|🌇 Tarde", "¿Te gustaría aprender inglés este año?|✅ Sí|📅 Más adelante", "¿Estudias con música o en silencio?|🎧 Música|🤫 Silencio"],
  ganchos: ["Si tu hijo dice 'no entiendo nada', este video es para ti", "Así es una clase en {negocio} (spoiler: nadie se aburre)", "El error #1 al estudiar para un examen", "De reprobar a entender: lo que cambió en 4 semanas", "¿Inglés en {ciudad}? Mira cómo aprenden nuestros alumnos", "3 señales de que es momento de inscribirte"],
  hashtags: ["#Educación", "#ClasesDeInglés", "#Regularización", "#AprendeConNosotros", "#Cursos", "#Estudiantes"]
};
B.salud = {
  antesDespues: true,
  label: "Consultorio / dentista / salud", emoji: "🩺", lugar: "el consultorio", clientes: "pacientes", accion: "agendar",
  productos: ["consulta general", "limpieza dental", "consulta de nutrición", "terapia física", "examen de la vista"],
  dolores: ["dejar pasar un malestar hasta que empeora", "miedo al dentista o al doctor", "esperar mucho para ser atendidos", "no saber a quién acudir", "gastar en tratamientos que no funcionan"],
  deseos: ["sentirse bien y con energía", "atención confiable y cercana", "prevenir antes que curar", "citas puntuales", "explicaciones claras sin términos complicados"],
  tips: [
    { titulo: "5 hábitos sencillos para cuidar tu salud", puntos: ["Toma suficiente agua", "Duerme de 7 a 8 horas", "Camina 30 minutos al día", "No te automediques", "Haz chequeos preventivos"] },
    { titulo: "Cuándo es momento de ir a consulta", puntos: ["Un malestar que dura más de unos días", "Dolor que no te deja dormir", "Cambios que te preocupan", "Si tienes una enfermedad crónica, chequeos periódicos", "Ante la duda, pregúntanos"] },
    { titulo: "Cómo prepararte para tu cita", puntos: ["Anota tus síntomas y desde cuándo", "Lleva tus estudios anteriores", "Lista de medicamentos que tomas", "Escribe tus dudas", "Llega 10 minutos antes"] }
  ],
  detras: ["esterilizando el instrumental", "preparando el consultorio antes de abrir", "el equipo en capacitación", "recepción lista para recibir pacientes", "explicando un procedimiento con modelos", "un día normal en el consultorio"],
  proceso: ["Recepción amable", "Escuchamos al paciente", "Revisión con equipo limpio y moderno", "Explicación clara del diagnóstico", "Plan de cuidado y seguimiento"],
  mitos: [{ mito: "Si no duele, no hay que ir al doctor", verdad: "La prevención detecta problemas antes de que duelan" }, { mito: "Ir al dentista siempre duele", verdad: "Hoy existen técnicas mucho más cómodas" }, { mito: "Los remedios caseros curan todo", verdad: "Pueden ayudar, pero no sustituyen una valoración profesional" }],
  objeciones: [{ o: "¿Necesito cita?", r: "Con cita te atendemos puntual; agenda por WhatsApp" }, { o: "¿Cuánto cuesta la consulta?", r: "Escríbenos y te informamos" }, { o: "Me da miedo ir", r: "Te explicamos todo antes y vamos a tu ritmo" }],
  encuestas: ["¿Cada cuánto vas a chequeo?|📅 Cada año|😬 Casi nunca", "¿Te da miedo el dentista?|😰 Sí|😎 No", "¿Agua natural o refresco?|💧 Agua|🥤 Refresco", "¿Prefieres cita en la mañana o tarde?|🌞 Mañana|🌇 Tarde"],
  ganchos: ["Esto le pasa a tu cuerpo si dejas pasar ese malestar", "Así preparamos el consultorio antes de recibirte", "El mito de salud que más escuchamos en {ciudad}", "3 señales de que ya deberías agendar tu cita", "¿Miedo al {producto}? Mira cómo es realmente", "Lo que tu {producto} puede prevenir"],
  hashtags: ["#Salud", "#Prevención", "#Bienestar", "#CuidaTuSalud", "#Consultorio", "#SaludEnFamilia"]
};
B.ropa = {
  label: "Tienda de ropa / zapatos / boutique", emoji: "👗", lugar: "la tienda", clientes: "clientas y clientes", accion: "apartar",
  productos: ["vestidos", "jeans", "tenis", "ropa para niños", "conjuntos de temporada"],
  dolores: ["no encontrar su talla", "ropa que se ve bonita en foto pero no en persona", "no saber combinar", "comprar algo que se desgasta rápido", "viajar lejos para encontrar algo diferente"],
  deseos: ["verse bien sin gastar de más", "estrenar para un evento", "ropa cómoda y de moda", "atención personalizada", "apartar y pagar en partes"],
  tips: [
    { titulo: "5 formas de combinar una sola prenda", puntos: ["Casual con tenis", "Formal con zapatos y blazer", "Para salir de noche con accesorios", "Cómoda para el fin de semana", "En capas para clima fresco"] },
    { titulo: "Cómo elegir tu talla sin probártela", puntos: ["Mide tu busto, cintura y cadera", "Compara con la tabla de tallas", "Revisa el tipo de tela (¿estira?)", "Pregúntanos medidas exactas", "Pide fotos reales de la prenda"] },
    { titulo: "Prendas básicas que todos deberían tener", puntos: ["Un jean que te quede perfecto", "Playera blanca", "Una chamarra versátil", "Tenis cómodos", "Un outfit para evento"] }
  ],
  detras: ["desempacando mercancía nueva", "armando el aparador", "eligiendo outfits para la semana", "doblando y acomodando por tallas", "preparando un pedido apartado", "la tienda lista para abrir"],
  proceso: ["La prenda en el gancho", "Detalles de tela y costuras de cerca", "Tres formas de combinarla", "Puesta (modelo o maniquí)", "Precio y tallas disponibles"],
  mitos: [{ mito: "Vestir bien es caro", verdad: "Combinar bien vale más que gastar mucho" }, { mito: "En tiendas locales no hay moda", verdad: "Traemos novedades cada temporada" }, { mito: "Si no me la pruebo no sé mi talla", verdad: "Te damos medidas exactas y asesoría" }],
  objeciones: [{ o: "¿Tienen mi talla?", r: "Pregúntanos y te mandamos fotos reales" }, { o: "¿Puedo apartar?", r: "Pregunta por nuestro sistema de apartado" }, { o: "¿Hacen cambios?", r: "Consulta nuestra política de cambios antes de comprar" }],
  encuestas: ["¿Outfit casual o arreglado?|👟 Casual|👠 Arreglado", "¿Colores neutros o llamativos?|🤍 Neutros|🌈 Llamativos", "¿Tenis o botas?|👟 Tenis|🥾 Botas", "¿Qué estrenas este mes?|👗 Vestido|👖 Jeans"],
  ganchos: ["1 prenda, 3 outfits: mira cómo combinarla 👀", "Llegó mercancía nueva a {negocio} y esto vuela", "El outfit perfecto para tu próximo evento en {ciudad}", "Si nunca sabes qué ponerte, guarda este video", "Lo que te pruebas vs. cómo te queda (sin filtros)", "{promo} — solo esta semana"],
  hashtags: ["#Moda", "#Outfit", "#Boutique", "#EstiloMexicano", "#ModaLocal", "#OOTD"]
};
B.taller = {
  antesDespues: true,
  label: "Taller mecánico / servicios técnicos", emoji: "🔧", lugar: "el taller", clientes: "clientes", accion: "agendar",
  productos: ["afinación", "cambio de aceite", "frenos", "reparación de celulares", "servicio de motos"],
  dolores: ["una falla que aparece en el peor momento", "talleres que cobran de más", "no entender qué le hicieron", "esperar días por una reparación", "desconfianza de que cambien piezas buenas"],
  deseos: ["un vehículo o equipo que funcione sin sustos", "presupuesto claro antes de empezar", "trabajo garantizado", "entrega a tiempo", "alguien de confianza"],
  tips: [
    { titulo: "5 revisiones que te evitan una descompostura", puntos: ["Nivel de aceite cada mes", "Presión de llantas", "Líquido de frenos", "Luces y direccionales", "Ruidos raros: no los ignores"] },
    { titulo: "Señales de que necesitas servicio ya", puntos: ["Testigos encendidos en el tablero", "Ruido al frenar", "Más consumo de gasolina", "Humo de color raro", "Vibraciones al manejar"] },
    { titulo: "Cómo elegir un taller de confianza", puntos: ["Que te den presupuesto antes", "Que te muestren las piezas cambiadas", "Que expliquen sin tecnicismos", "Que den garantía", "Recomendaciones de otros clientes"] }
  ],
  detras: ["un diagnóstico paso a paso", "las herramientas listas para el día", "cambiando una pieza en cámara rápida", "el antes y después de una limpieza", "revisando un vehículo antes de entregarlo", "el equipo trabajando en hora pico"],
  proceso: ["Llega el vehículo o equipo con la falla", "Diagnóstico explicado al cliente", "Reparación en cámara rápida", "Prueba final", "Entrega con garantía"],
  mitos: [{ mito: "El aceite se cambia cada 3,000 km siempre", verdad: "Depende del aceite y del manual de tu vehículo" }, { mito: "Si el carro prende, está bien", verdad: "Muchas fallas se detectan antes de que te dejen tirado" }, { mito: "Los talleres siempre cobran de más", verdad: "Pide presupuesto por escrito; nosotros te lo damos" }],
  objeciones: [{ o: "¿Me dan presupuesto antes?", r: "Siempre: no empezamos sin tu autorización" }, { o: "¿Cuánto tardan?", r: "Depende de la falla; te damos fecha de entrega clara" }, { o: "¿Dan garantía?", r: "Pregúntanos por la garantía de cada servicio" }],
  encuestas: ["¿Cada cuánto le das servicio?|📅 Cada 6 meses|😬 Cuando falla", "¿Carro o moto?|🚗 Carro|🏍️ Moto", "¿Revisas tú el aceite?|✅ Sí|🙈 Nunca", "¿Qué falla te ha pasado?|🔋 Batería|🛞 Llanta"],
  ganchos: ["Este ruidito te puede salir muy caro si lo ignoras", "Así revisamos tu {producto} antes de entregártelo", "Lo que un buen taller SIEMPRE debe mostrarte", "El error que más vemos en {ciudad} (y cómo evitarlo)", "Llegó así… y salió así 👀", "3 señales de que tu vehículo te está pidiendo servicio"],
  hashtags: ["#TallerMecánico", "#Mecánica", "#Afinación", "#ServicioAutomotriz", "#Motos", "#Reparación"]
};
B.otro = {
  label: "Otro negocio / servicios", emoji: "🏪", lugar: "el negocio", clientes: "clientes", accion: "contactar",
  productos: ["producto principal", "servicio estrella", "paquete especial"],
  dolores: ["perder tiempo buscando quién les resuelva", "malas experiencias con otros proveedores", "precios poco claros", "atención lenta", "no saber si vale la pena"],
  deseos: ["resolver su necesidad rápido", "trato de confianza", "precio justo", "calidad garantizada", "atención cercana"],
  tips: [
    { titulo: "5 cosas que debes revisar antes de contratar", puntos: ["Opiniones de otros clientes", "Que te expliquen claro qué incluye", "Precio por escrito", "Tiempos de entrega", "Garantía o respaldo"] },
    { titulo: "Cómo sacarle más provecho a nuestro {producto}", puntos: ["Úsalo como te recomendamos", "Pregunta todas tus dudas", "Aprovecha las promociones", "Dale mantenimiento o seguimiento", "Recomiéndanos y gana beneficios"] },
    { titulo: "Preguntas frecuentes de nuestros clientes", puntos: ["¿Cuánto cuesta?", "¿Cuánto tarda?", "¿Dónde están?", "¿Qué formas de pago aceptan?", "¿Cómo los contacto?"] }
  ],
  detras: ["preparando el día de trabajo", "atendiendo a un cliente", "organizando el espacio", "el equipo en acción", "preparando un pedido especial", "lo que nadie ve antes de abrir"],
  proceso: ["El cliente llega con su necesidad", "Lo escuchamos", "Manos a la obra", "Revisión de calidad", "Cliente satisfecho"],
  mitos: [{ mito: "Lo local es de menor calidad", verdad: "Aquí cuidamos cada detalle porque somos tus vecinos" }, { mito: "Es muy caro", verdad: "Pregúntanos, tenemos opciones" }, { mito: "Es complicado contactarlos", verdad: "Escríbenos por WhatsApp y te respondemos" }],
  objeciones: [{ o: "¿Cuánto cuesta?", r: "Escríbenos y te damos precio claro" }, { o: "¿Dónde están?", r: "Estamos en {ciudad}; te mandamos ubicación" }, { o: "¿Puedo pagar con transferencia?", r: "Pregúntanos las formas de pago" }],
  encuestas: ["¿Nos conocías?|✅ Sí|👀 Apenas", "¿Prefieres que te atendamos por WhatsApp o en persona?|💬 WhatsApp|🤝 En persona", "¿Qué te gustaría ver más?|🎥 Videos|📸 Fotos", "¿Mañana o tarde?|🌞 Mañana|🌇 Tarde"],
  ganchos: ["Lo que nadie te cuenta de {producto}", "Así trabajamos en {negocio}", "3 razones por las que nuestros clientes nos recomiendan", "{promo} — solo esta semana en {ciudad}", "Si buscas {producto} en {ciudad}, mira esto", "El error más común al elegir {producto}"],
  hashtags: ["#ConsumeLocal", "#NegocioLocal", "#Emprendedores", "#PyME", "#HechoEnMéxico", "#ApoyaLoLocal"]
};
var TONOS = {
  cercano: { label: "Cercano y amigable", saludo: ["¡Hola, vecino!", "¡Qué tal, amigos!", "¡Buen día, familia!"], cierre: ["Te esperamos 💛", "Aquí estamos para ti 🙌", "Gracias por preferirnos 🤗"], emoji: 2 },
  divertido: { label: "Divertido y relajado", saludo: ["¡Ey, ey, ey! 🙌", "¿Listos? 😎", "¡Atención, banda!"], cierre: ["¡No te quedes con las ganas! 😜", "¡Corre la voz! 📣", "Nos vemos, no faltes 😎"], emoji: 3 },
  profesional: { label: "Profesional y confiable", saludo: ["Buen día.", "Estimados clientes:", "Les compartimos:"], cierre: ["Será un gusto atenderle.", "Quedamos a sus órdenes.", "Agende con anticipación."], emoji: 1 },
  inspirador: { label: "Inspirador y emotivo", saludo: ["Hoy queremos contarte algo ✨", "Detrás de cada día hay una historia 💫", "Cada cliente nos inspira 🌱"], cierre: ["Gracias por ser parte de esta historia ✨", "Seguimos creciendo contigo 🌱", "Lo hacemos con el corazón 💛"], emoji: 2 }
};
var REDES = {
  facebook: { label: "Facebook", nota: "Facebook: publica también en grupos de compra-venta y de tu ciudad (respetando sus reglas) y responde cada comentario." },
  instagram: { label: "Instagram", nota: "Instagram: comparte el Reel en tus historias y usa la etiqueta de ubicación de tu ciudad." },
  tiktok: { label: "TikTok", nota: "TikTok: los primeros 2 segundos deciden todo; usa un audio popular a volumen bajo y texto en pantalla." },
  whatsapp: { label: "WhatsApp", nota: "WhatsApp: sube las historias a tu Estado y manda la promo a tu lista de difusión (solo a quien aceptó recibirla)." }
};
G.Banks = { GIROS: B, TONOS: TONOS, REDES: REDES };
})(typeof window !== "undefined" ? window : globalThis);
