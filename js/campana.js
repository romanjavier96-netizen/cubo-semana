/* Plan de Publicidad — campaña de 4 semanas (orgánico + qué promocionar en Facebook/Instagram). Cubo Creativo. */
(function (G) {
var R = "Reel", C = "Carrusel", P = "Post", H = "Historias";
var METAS = ["Atención", "Interés", "Confianza", "Conversión"];
var DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

/* público sugerido por giro: radio en km, edades e intereses (sugerencias para empezar, no reglas) */
var AUD = {
  comida: { km: "5–10", edad: "18 a 55", int: ["Comida mexicana", "Restaurantes", "Comida rápida", "Entrega de comida a domicilio"] },
  abarrotes: { km: "3–5", edad: "20 a 60", int: ["Compras", "Supermercados", "Cocina", "Padres de familia"] },
  belleza: { km: "8–15", edad: "16 a 45", int: ["Belleza", "Peinados", "Uñas", "Barbería", "Moda"] },
  papeleria: { km: "5–10", edad: "18 a 50", int: ["Útiles escolares", "Padres con hijos en edad escolar", "Manualidades", "Regalos"] },
  escuela: { km: "15–25", edad: "25 a 50", int: ["Padres con hijos en edad escolar", "Educación", "Cursos", "Inglés / computación"] },
  salud: { km: "15–25", edad: "25 a 65", int: ["Salud y bienestar", "Odontología", "Medicina familiar", "Padres de familia"] },
  ropa: { km: "15–25", edad: "16 a 45", int: ["Moda", "Ropa", "Zapatos", "Compras en línea"] },
  taller: { km: "15–25", edad: "21 a 60", int: ["Automóviles", "Motocicletas", "Camionetas", "Mantenimiento de vehículos"] },
  otro: { km: "10–20", edad: "21 a 55", int: ["Intereses relacionados con tu producto", "Compras", "Pequeñas empresas"] }
};

function mk(fmt, meta, titulo, gancho, extra) { var d = { fmt: fmt, meta: meta, titulo: titulo, gancho: gancho }; for (var k in extra) d[k] = extra[k]; return d; }
function at(a, i) { return a && a.length ? a[i % a.length] : ""; }

function genDias(b, g) {
  var F = function (s) {
    return String(s || "").replace(/\{negocio\}/g, b.nombre || "tu negocio").replace(/\{producto\}/g, b.producto || at(g.productos, 0) || "nuestro producto")
      .replace(/\{ciudad\}/g, (b.ciudad || "tu ciudad").split(",")[0]).replace(/\{publico\}/g, b.publico || g.clientes || "clientes").replace(/\{promo\}/g, b.promo || "nuestra promoción del mes");
  };
  var N = b.nombre || "tu negocio", Pr = F("{producto}"), Ci = F("{ciudad}"), Promo = b.promo ? F("{promo}") : "[tu promoción del mes: qué incluye, precio y vigencia]";
  var wa = "👉 Escríbenos por WhatsApp", tags = "#" + Ci.replace(/\s+/g, "") + " " + (g.hashtags || []).slice(0, 3).join(" ");
  var tip = g.tips[0] || { titulo: "Tips", puntos: [] }, tip2 = g.tips[1] || tip, mito = g.mitos || [], obj = g.objeciones || [];
  var d = [];
  /* Semana 1 · Atención: que te conozcan */
  d.push(mk(C, "Atención", "Problema que resuelves", F("¿Te pasa esto? " + cap(at(g.dolores, 0)) + " 😩"), { slides: [["¿" + cap(F(at(g.dolores, 0))) + "?", "Portada con foto real de " + g.lugar + "."], ["No eres el único", F("Muchos " + g.clientes + " de {ciudad} nos lo cuentan.")], ["Lo que de verdad quieres", cap(F(at(g.deseos, 0)))], ["Así lo resolvemos en " + N, F("Con {producto}.")], ["Escríbenos", "Te respondemos por WhatsApp."]], copy: F("¿Te ha pasado? " + cap(at(g.dolores, 0)) + ".\nEn {negocio} lo resolvemos con {producto}.\n") + wa + "\n" + tags, cta: "WhatsApp" }));
  d.push(mk(R, "Atención", "Preséntate: esto es " + N, F(at(g.ganchos, 0)), { guion: [["0–3 s", "Lo más llamativo de " + g.lugar + " o de tu " + Pr, F(at(g.ganchos, 0))], ["3–12 s", "Recorrido rápido por " + g.lugar, F("Somos {negocio}, en {ciudad}.")], ["12–22 s", "Tu " + Pr + " en primer plano", F("Lo que más nos piden: {producto}.")], ["22–30 s", "Tú a cámara, sonriendo", "«¿Se te antojó? Escríbenos por WhatsApp.»"]], copy: F("Somos {negocio} 👋 en {ciudad}. Lo que más nos piden: {producto}.\n") + wa + "\n" + tags, cta: "WhatsApp", boost: { obj: "Interacción (reproducciones del video)", dias: 3, peso: 0.4, nota: "Para que mucha gente de la zona te conozca barato y crear el público «vieron mi video»." } }));
  d.push(mk(P, "Atención", "Tip útil", F(tip.titulo), { copy: F(tip.titulo) + " 👇\n\n" + tip.puntos.map(function (p, i) { return (i + 1) + ". " + F(p); }).join("\n") + "\n\nGuárdalo 📌 y compártelo con quien lo necesite.\n" + tags, cta: "Guardar / compartir" }));
  d.push(mk(R, "Atención", "Así trabajamos", F("Esto es lo que nadie ve de {negocio} 👀"), { guion: [["0–3 s", F(cap(at(g.detras, 0))), F("Esto es lo que nadie ve de {negocio}.")], ["3–15 s", F(at(g.proceso, 0)) + " → " + F(at(g.proceso, 1)), "Texto en pantalla con cada paso"], ["15–25 s", F(at(g.proceso, 3)) + " → " + F(at(g.proceso, 4)), "«Así cuidamos cada detalle.»"], ["25–30 s", "Tú a cámara", "«Te esperamos. Escríbenos.»"]], copy: F("Detrás de cámaras en {negocio} 🎬\n") + wa, cta: "WhatsApp" }));
  d.push(mk(H, "Atención", "Encuesta para conocer a tu cliente", "Ayúdanos a conocerte 👇", { historias: [["Encuesta", (at(g.encuestas, 0) || "¿Qué prefieres?|A|B").split("|")[0], "Encuesta: " + (at(g.encuestas, 0) || "|A|B").split("|").slice(1).join(" / ")], ["Pregunta", F("¿Qué te gustaría ver en {negocio}?"), "Caja de preguntas"], ["Foto", F("Tu {producto} hoy"), "Sticker de ubicación: " + Ci], ["Texto", "¿Pedidos? Escríbenos", "Sticker de enlace a tu WhatsApp"]], copy: "Responde en nuestras historias 👆", cta: "WhatsApp" }));
  d.push(mk(R, "Atención", "Orgullo local", F("Orgullosamente de {ciudad} 💛"), { guion: [["0–3 s", "Toma bonita de " + Ci + " (calle, plaza, iglesia)", F("Orgullosamente de {ciudad}.")], ["3–15 s", "Llegando a " + g.lugar, F("Aquí estamos: {negocio}.")], ["15–25 s", "Clientes (con permiso) o tu equipo", "«Gracias por preferirnos.»"], ["25–30 s", "Fachada + cómo llegar", "«Te esperamos. Escríbenos.»"]], copy: F("Orgullosamente de {ciudad} 💛 Gracias por preferir lo local.\n") + wa + "\n" + tags, cta: "WhatsApp" }));
  d.push(mk(P, "Atención", "Invitación a escribir", F("¿Ya conoces {negocio}? Te damos la bienvenida 🎉"), { copy: F("¿Ya conoces {negocio}? 🎉\n\n✅ {producto}\n✅ Atención cercana en {ciudad}\n✅ Pedidos y dudas por WhatsApp\n\nEscríbenos «HOLA» y te mandamos precios.\n") + wa + "\n" + tags, cta: "WhatsApp «HOLA»", boost: { obj: "Mensajes a WhatsApp", dias: 4, peso: 0.6, nota: "El botón «Enviar mensaje de WhatsApp» manda a la gente directo a tu chat. Cada conversación es un posible cliente." } }));
  /* Semana 2 · Interés: tu producto */
  d.push(mk(C, "Interés", "Producto estrella", F("Todo sobre nuestro {producto} 👉"), { slides: [[F("Nuestro {producto}"), "Foto grande y apetecible / bonita."], ["Qué incluye", "Tamaños, opciones o paquetes."], ["Precio", "Pon el precio o «desde $…». Evita el «inbox»."], ["Por qué es diferente", cap(F(at(g.deseos, 1)))], ["Cómo pedir", "WhatsApp, horario y ubicación."]], copy: F("Todo sobre nuestro {producto} 👉 Desliza.\n") + wa, cta: "WhatsApp" }));
  d.push(mk(R, "Interés", "Proceso en 30 segundos", F("Así se hace nuestro {producto} ⏱️"), { guion: (g.proceso || []).slice(0, 5).map(function (p, i) { return [(i * 6) + "–" + (i * 6 + 6) + " s", F(p), i === 0 ? F("Así se hace nuestro {producto}.") : "Texto corto en pantalla"]; }).concat([["30–35 s", "Tú a cámara", "«¿Lo quieres? Escríbenos.»"]]), copy: F("Así se hace nuestro {producto} ⏱️\n") + wa, cta: "WhatsApp", boost: { obj: "Mensajes a WhatsApp", dias: 4, peso: 0.6, nota: "Agrega como público a quienes vieron el video de la semana 1, si Meta ya te deja." } }));
  d.push(mk(P, "Interés", "Preguntas frecuentes", F("Lo que más nos preguntan en {negocio} 👇"), { copy: F("Lo que más nos preguntan 👇\n\n") + obj.map(function (o) { return "❓ " + F(o.o) + "\n✅ " + F(o.r); }).join("\n\n") + "\n\n¿Otra duda? " + wa, cta: "WhatsApp" }));
  d.push(mk(R, "Interés", "Mito vs realidad", mito[0] ? "Mito: " + F(mito[0].mito) + " ❌" : "Mito vs realidad", { guion: [["0–3 s", "Texto grande «MITO»", mito[0] ? F(mito[0].mito) : ""], ["3–12 s", "Tú negando con la cabeza", "«¡Falso!»"], ["12–22 s", "Muestra tu " + Pr, mito[0] ? F(mito[0].verdad) : ""], ["22–28 s", "Tú a cámara", "«¿Tienes otra duda? Pregúntanos.»"]], copy: (mito[0] ? "❌ " + F(mito[0].mito) + "\n✅ " + F(mito[0].verdad) + "\n" : "") + wa, cta: "WhatsApp" }));
  d.push(mk(H, "Interés", "Producto en historias", F("Hoy en {negocio}…"), { historias: [["Video", F("{producto} recién hecho / recién llegado"), "Sticker «Hoy»"], ["Encuesta", (at(g.encuestas, 1) || "¿Te gusta?|Sí|Mucho").split("|")[0], "Encuesta"], ["Texto", "Precio y cómo pedir", "Sticker de enlace a WhatsApp"]], copy: "En historias 👆", cta: "WhatsApp" }));
  d.push(mk(C, "Interés", "Segundo tip", F(tip2.titulo), { slides: [[F(tip2.titulo), "Guárdalo 📌"]].concat(tip2.puntos.slice(0, 4).map(function (p, i) { return [(i + 1) + ". " + F(p), "1–2 líneas de explicación."]; })).concat([["En {negocio} te ayudamos".replace("{negocio}", N), "Escríbenos."]]), copy: F(tip2.titulo) + " 📌\n" + wa, cta: "Guardar + WhatsApp", boost: { obj: "Tráfico (visitas a tu WhatsApp, menú o catálogo)", dias: 3, peso: 0.4, nota: "Si no tienes catálogo o página, usa «Mensajes a WhatsApp» también aquí." } }));
  d.push(mk(R, "Interés", "Detrás de cámaras 2", F("Un día en {negocio} 🎬"), { guion: [["0–3 s", F(cap(at(g.detras, 1))), F("Un día en {negocio}.")], ["3–15 s", F(cap(at(g.detras, 2))), "Texto: hora del día"], ["15–25 s", F(cap(at(g.detras, 3))), "«Todo para ti.»"], ["25–30 s", "Cierre", "«Te esperamos.»"]], copy: F("Un día en {negocio} 🎬\n") + wa, cta: "WhatsApp" }));
  /* Semana 3 · Confianza */
  d.push(mk(R, "Confianza", "Quién está detrás", F("Te presento a quien está detrás de {negocio} 👋"), { guion: [["0–3 s", "Tú a cámara en tu negocio", F("Soy [tu nombre], de {negocio}.")], ["3–15 s", "Fotos de los inicios o del equipo", "«Empezamos así… (cuenta tu historia en 2 frases)»"], ["15–25 s", "Trabajando", F("«Lo que más nos importa: " + at(g.deseos, 2) + ".»")], ["25–30 s", "Tú", "«Gracias por confiar. Escríbenos.»"]], copy: F("La historia detrás de {negocio} 💛\n") + wa, cta: "WhatsApp" }));
  d.push(mk(C, "Confianza", "Opiniones de clientes", "Lo que dicen nuestros clientes ⭐", { slides: [["Lo que dicen de nosotros ⭐", "Reseñas REALES, con permiso."], ["Reseña 1", "Captura de una reseña real"], ["Reseña 2", "Captura de una reseña real"], ["Reseña 3", "Captura de una reseña real"], ["¿Ya nos conoces?", "Déjanos tu opinión."]], copy: "Gracias por sus palabras ⭐ (Solo reseñas reales con permiso.)\n" + wa, cta: "WhatsApp" }));
  d.push(mk(H, "Confianza", "Detrás de cámaras en historias", "Así preparamos tu pedido 👀", { historias: [["Video", F(cap(at(g.detras, 4))), "—"], ["Texto", "Limpieza, calidad y cuidado", "—"], ["Pregunta", "¿Qué quieres saber de nosotros?", "Caja de preguntas"]], copy: "En historias 👆", cta: "WhatsApp" }));
  d.push(mk(R, "Confianza", "Testimonio en video", "«[frase real de un cliente]» 🎤", { guion: [["0–3 s", "Cliente a cámara (con permiso)", "«[frase real]»"], ["3–20 s", "Por qué nos eligió", "Subtítulos grandes"], ["20–30 s", "Tu " + Pr, F("«Gracias por elegir {negocio}.»")]], copy: "Gracias por confiar en nosotros 💛 (Testimonio real y con permiso.)\n" + wa, cta: "WhatsApp", boost: { obj: "Mensajes a WhatsApp", dias: 4, peso: 0.6, nota: "Si aún no tienes testimonio real, promociona el Reel «Quién está detrás»." } }));
  d.push(mk(P, "Confianza", "Garantía y forma de trabajar", F("Cómo trabajamos en {negocio} ✅"), { copy: F("Cómo trabajamos en {negocio} ✅\n\n• Precios claros\n• " + cap(at(g.deseos, 3)) + "\n• Atención por WhatsApp\n• Formas de pago: [efectivo / transferencia / tarjeta]\n\n") + wa, cta: "WhatsApp" }));
  d.push(mk(R, "Confianza", "Responde una objeción", obj[0] ? F(obj[0].o) + " 🤔" : "Respondemos tus dudas", { guion: [["0–3 s", "Texto en pantalla con la pregunta", obj[0] ? F(obj[0].o) : ""], ["3–18 s", "Tú respondiendo con calma", obj[0] ? F(obj[0].r) : ""], ["18–25 s", "Muestra la prueba", "Producto / precio / tiempo"], ["25–30 s", "Tú", "«¿Otra duda? Escríbenos.»"]], copy: (obj[0] ? F(obj[0].o) + "\n" + F(obj[0].r) + "\n" : "") + wa, cta: "WhatsApp", boost: { obj: "Mensajes a WhatsApp", dias: 3, peso: 0.4, nota: "Compara su costo por mensaje con el del testimonio y quédate con el mejor." } }));
  d.push(mk(P, "Confianza", "Comunidad", F("Gracias, {ciudad} 💛"), { copy: F("Gracias, {ciudad} 💛 Cada cliente cuenta. Comenta con un 💛 si ya nos conoces.\n") + tags, cta: "Comentar" }));
  /* Semana 4 · Conversión */
  d.push(mk(C, "Conversión", "La promoción del mes", "🔥 " + Promo, { slides: [["🔥 Promoción", Promo], ["Qué incluye", "Detalla qué lleva."], ["Precio", "Precio normal vs precio de promo."], ["Vigencia", "Hasta el [fecha real]."], ["Cómo pedir", "Escríbenos por WhatsApp."]], copy: "🔥 " + Promo + "\nVigencia: [fecha real].\n" + wa, cta: "WhatsApp", boost: { obj: "Mensajes a WhatsApp", dias: 4, peso: 0.5, nota: "Público: quienes interactuaron con tu página o vieron tus videos (30 días) + tu público de la zona." } }));
  d.push(mk(R, "Conversión", "Promo en video", "Esto es lo que te llevas con la promo 👇", { guion: [["0–3 s", "Producto de la promo en primer plano", "«Esto te llevas con la promo.»"], ["3–15 s", "Muestra todo lo que incluye", Promo], ["15–25 s", "Precio en pantalla", "«Solo hasta el [fecha real].»"], ["25–30 s", "Tú", "«Escríbenos y apártalo.»"]], copy: Promo + "\n" + wa, cta: "WhatsApp" }));
  d.push(mk(H, "Conversión", "Cuenta regresiva", "⏳ Últimos días de la promo", { historias: [["Texto", Promo, "—"], ["Cuenta regresiva", "Termina el [fecha real]", "Sticker de cuenta regresiva"], ["Texto", "Aparta por WhatsApp", "Sticker de enlace"]], copy: "Solo usa cuenta regresiva si la fecha es real.", cta: "WhatsApp" }));
  d.push(mk(R, "Conversión", "Respuesta a pretextos", obj[1] ? F(obj[1].o) + " 👇" : "«Luego voy…» 👇", { guion: [["0–3 s", "Tú imitando al cliente", obj[1] ? F(obj[1].o) : "«Luego voy…»"], ["3–15 s", "Tú respondiendo", obj[1] ? F(obj[1].r) : "«La promo es solo esta semana.»"], ["15–25 s", "Producto", Promo], ["25–30 s", "Tú", "«Escríbenos hoy.»"]], copy: (obj[1] ? F(obj[1].o) + "\n" + F(obj[1].r) + "\n" : "") + wa, cta: "WhatsApp", boost: { obj: "Mensajes a WhatsApp", dias: 3, peso: 0.5, nota: "Si el anuncio del lunes tiene mejor costo por mensaje, pásale este dinero a ese." } }));
  d.push(mk(P, "Conversión", "Prueba social + promo", "⭐ «[reseña real]»", { copy: "⭐ «[reseña real de un cliente]»\n\nAprovecha: " + Promo + "\n" + wa, cta: "WhatsApp" }));
  d.push(mk(R, "Conversión", "Cómo pedir en 3 pasos", "Pedir es así de fácil 👇", { guion: [["0–3 s", "Tú con el celular", "«Pedir es así de fácil.»"], ["3–10 s", "Pantalla WhatsApp", "«1: nos escribes.»"], ["10–18 s", "Preparando", "«2: te confirmamos precio y hora.»"], ["18–25 s", "Entrega / cliente atendido", F("«3: listo, " + g.accion + " fue facilísimo.»")], ["25–30 s", "Logo", "«Escríbenos.»"]], copy: "1️⃣ Escríbenos 2️⃣ Te confirmamos 3️⃣ ¡Listo!\n" + wa, cta: "WhatsApp" }));
  d.push(mk(P, "Conversión", "Cierre del mes", "Gracias por este mes 💛", { copy: F("Gracias por este mes 💛 El próximo mes viene algo nuevo en {negocio}. Activa las notificaciones de la página 🔔\n") + tags, cta: "Seguir la página" }));
  return d;
}
function cap(s) { s = String(s || ""); return s.charAt(0).toUpperCase() + s.slice(1); }

function plan(b) {
  if (!b || b.id === "__cubo") return G.CampanaCubo;
  var g = Banks.GIROS[b.giro] || Banks.GIROS.otro, a = AUD[b.giro] || AUD.otro, ci = (b.ciudad || "tu ciudad");
  return {
    id: b.id, nombre: b.nombre, producto: b.producto || "", publico: b.publico || g.clientes,
    audiencia: { ubicacion: ci + " + radio de " + a.km + " km (ajústalo a qué tan lejos viene tu cliente)", edad: a.edad + " años", genero: "Todos (ajusta si tu cliente es mayoritariamente de un género)", intereses: a.int.concat(b.publico ? ["Pista: " + b.publico] : []), nota: "Empieza amplio. Si Meta te propone «Público Advantage+», pruébalo en la semana 3 contra tu público manual." },
    semanas: [
      { n: 1, meta: "Atención", titulo: "Que te conozcan", objetivo: "Que la gente de la zona sepa que existes y qué problema resuelves." },
      { n: 2, meta: "Interés", titulo: "Tu producto estrella", objetivo: "Mostrar tu producto, precios y cómo pedir." },
      { n: 3, meta: "Confianza", titulo: "Caras, opiniones y proceso", objetivo: "Que te vean como un lugar confiable: personas reales y opiniones reales." },
      { n: 4, meta: "Conversión", titulo: "Tu promoción del mes", objetivo: "Convertir mensajes en ventas con una promo clara y con fecha." }
    ],
    dias: genDias(b, g)
  };
}

/* variantes de texto para anuncios: corto, beneficio, urgencia (+ dolor) */
function variantes(b) {
  if (!b || b.id === "__cubo") return [
    { nombre: "Corto", titulo: "¿No sabes qué publicar?", texto: "Tu semana de publicaciones lista en 2 minutos 📲 Reto 7 días GRATIS para negocios de Teloloapan. Escribe RETO.", boton: "Enviar mensaje de WhatsApp" },
    { nombre: "Beneficio", titulo: "Publica diario sin agencia", texto: "Con «Mi Semana de Contenido» tienes cada día qué publicar: guion del Reel, carrusel, historias y texto con hashtags de tu ciudad. Sin pagar IA y sin ser experto. App + 10 plantillas de IA + grupo de apoyo + revisión semanal. Plan Sistema a $299 MXN al mes (precio de lanzamiento).", boton: "Más información" },
    { nombre: "Urgencia", titulo: "Reto 7 días GRATIS · solo 5 lugares", texto: "Este mes acompañamos GRATIS a solo 5 negocios de Teloloapan y el Norte de Guerrero: te armamos tu semana y te seguimos 7 días por WhatsApp. Cuando se llenen los lugares, se cierra. Escribe RETO y aparta el tuyo.", boton: "Enviar mensaje de WhatsApp" },
    { nombre: "Dolor", titulo: "¿Publicas solo cuando te acuerdas?", texto: "Tus clientes revisan tu página antes de ir. Si no ven nada reciente, se van con el de enfrente. Te ayudamos a publicar diario con un plan sencillo. Escríbenos.", boton: "Enviar mensaje de WhatsApp" }
  ];
  var g = Banks.GIROS[b.giro] || Banks.GIROS.otro, ci = (b.ciudad || "").split(",")[0] || "tu ciudad", pr = b.producto || at(g.productos, 0), N = b.nombre || "tu negocio";
  return [
    { nombre: "Corto", titulo: cap(pr) + " en " + ci, texto: cap(pr) + " en " + N + ", " + ci + ". Escríbenos por WhatsApp 📲", boton: "Enviar mensaje de WhatsApp" },
    { nombre: "Beneficio", titulo: cap(at(g.deseos, 0)), texto: "En " + N + " (" + ci + ") tenemos " + pr + ". " + cap(at(g.deseos, 1)) + ". Pregunta precios y aparta por WhatsApp.", boton: "Enviar mensaje de WhatsApp" },
    { nombre: "Urgencia", titulo: b.promo ? cap(b.promo) + " · solo esta semana" : "[Tu promo] · solo esta semana", texto: (b.promo ? cap(b.promo) : "[Describe tu promo]") + " en " + N + ". Válido hasta [fecha real] o hasta agotar existencias. Escríbenos hoy para apartar.", boton: "Enviar mensaje de WhatsApp" },
    { nombre: "Dolor", titulo: "¿" + cap(at(g.dolores, 0)) + "?", texto: "En " + N + " lo resolvemos con " + pr + ". Estamos en " + ci + ". Escríbenos y te pasamos precios.", boton: "Enviar mensaje de WhatsApp" }
  ];
}

var CHECK = [
  ["pagina", "Tu página de Facebook tiene foto de perfil, portada, horario, ubicación y botón de WhatsApp."],
  ["meta", "Entraste a Meta Business Suite (business.facebook.com) o a la app «Meta Business Suite» y conectaste Facebook e Instagram."],
  ["wa", "Conectaste tu WhatsApp a la página (Configuración → WhatsApp) para usar anuncios de «Mensajes a WhatsApp»."],
  ["pago", "Agregaste un método de pago para anuncios (Facturación). Pon un límite de gasto para no pasarte."],
  ["programa", "Programaste las publicaciones de la semana (Planificador de contenido)."],
  ["boost", "Promocionaste las publicaciones marcadas 💰 con el objetivo, público y presupuesto sugeridos."],
  ["respuestas", "Tienes respuestas rápidas listas en WhatsApp/Messenger (precios, horario, ubicación, cómo pagar)."],
  ["registro", "Cada domingo anotas aquí gasto, mensajes y ventas de la semana."],
  ["permiso", "Pediste permiso por escrito antes de publicar caras, nombres o testimonios de clientes."]
];
var REGLAS = [
  "Calcula tu «costo máximo por mensaje» con la calculadora de abajo: es lo más que puedes pagar por cada conversación sin perder dinero.",
  "A los 2–3 días de un anuncio: si ya gastó 2 veces tu costo máximo por mensaje y no trae mensajes, páusalo y cambia el gancho o la imagen.",
  "Cada domingo: al anuncio con menor costo por mensaje súbele 20–30 % el presupuesto; al peor, bájalo o apágalo.",
  "Si el CPM (costo por cada 1,000 veces que se mostró) sube semana tras semana y la frecuencia pasa de 3, tu público ya lo vio mucho: cambia el video o la foto.",
  "Si llegan mensajes pero no ventas, el problema no es el anuncio: revisa precio, rapidez de respuesta y cómo cierras la venta por WhatsApp.",
  "Estas reglas son puntos de partida prácticos, no garantías. Cada negocio y cada zona se comporta distinto: tus propios números mandan."
];
G.Campana = { plan: plan, variantes: variantes, CHECK: CHECK, REGLAS: REGLAS, METAS: METAS, DIAS: DIAS, AUD: AUD };
})(window);
