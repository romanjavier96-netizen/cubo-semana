/* Motor de plantillas: genera la semana de contenido SIN IA (todo local) */
(function (G) {
var Banks = G.Banks, Fechas = G.Fechas;
var DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
var TIPOS = ["Reel", "Carrusel", "Historias", "Post"];
var NORTE = ["teloloapan", "iguala", "taxco", "arcelia", "cocula", "apaxtla", "ixcateopan", "tepecoacuilco", "huitzuco", "buenavista de cuellar", "tetipac", "pilcaya", "cuetzala", "pedro ascencio", "tlapehuala", "ajuchitlan", "coyuca de catalan", "san miguel totolapan", "tlalchapa", "general canuto"];
function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { var a = hash(String(seed)); return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function pick(r, a) { return a[Math.floor(r() * a.length)]; }
function shuffle(r, a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function strip(s) { return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
function tagify(s) { return "#" + strip(s).replace(/[^A-Za-z0-9 ]/g, " ").split(/\s+/).filter(Boolean).map(function (w) { return w[0].toUpperCase() + w.slice(1); }).join(""); }
function cap(s) { s = String(s || ""); return s.charAt(0).toUpperCase() + s.slice(1); }
function short(s, n) { s = String(s || ""); return s.length > n ? s.slice(0, n - 1) + "…" : s; }

function context(biz, weekStart, custom) {
  var g = Banks.GIROS[biz.giro] || Banks.GIROS.otro;
  var T = Banks.TONOS[biz.tono] || Banks.TONOS.cercano;
  var ciudad = (biz.ciudad || "tu ciudad").trim();
  var ciudadCorta = ciudad.split(",")[0].trim();
  var start = Fechas.parse(weekStart), end14 = Fechas.addDays(start, 16);
  return {
    biz: biz, g: g, T: T,
    negocio: (biz.nombre || "tu negocio").trim(),
    producto: (biz.producto || g.productos[0]).trim(),
    ciudad: ciudadCorta, ciudadFull: ciudad,
    publico: (biz.publico || "familias de " + ciudadCorta).trim(),
    promo: (biz.promo || "").trim(),
    redes: (biz.redes && biz.redes.length ? biz.redes : ["facebook", "whatsapp"]),
    local: (biz.fechasLocales || "").trim(),
    eventos: Fechas.eventsBetween(start, end14, custom),
    weekStart: weekStart
  };
}
function filler(c) {
  return function (t) {
    return String(t).replace(/\{negocio\}/g, c.negocio).replace(/\{producto\}/g, c.producto).replace(/\{ciudad\}/g, c.ciudad)
      .replace(/\{publico\}/g, c.publico).replace(/\{promo\}/g, c.promo || "Promo especial de la semana").replace(/\{lugar\}/g, c.g.lugar)
      .replace(/\{clientes\}/g, c.g.clientes).replace(/\{accion\}/g, c.g.accion);
  };
}
function hashtags(c, r, extra) {
  var tags = [tagify(c.ciudad)];
  var low = strip(c.ciudadFull).toLowerCase();
  if (/guerrero|\bgro\b/.test(low) || NORTE.some(function (n) { return low.indexOf(n) >= 0; })) tags.push(tagify(c.ciudad) + "Gro", "#NorteDeGuerrero", "#Guerrero");
  tags.push("#ConsumeLocal" + tagify(c.ciudad).slice(1));
  tags = tags.concat(shuffle(r, c.g.hashtags).slice(0, 3));
  tags.push(tagify(c.negocio));
  if (extra) tags = tags.concat(extra);
  var seen = {}; return tags.filter(function (t) { var k = t.toLowerCase(); if (seen[k] || t.length < 3) return false; seen[k] = 1; return true; }).slice(0, 10);
}
function emo(c, list) { var n = c.T.emoji; return list.slice(0, n).join(""); }
function ctaText(c, r) {
  var a = c.g.accion, wa = c.redes.indexOf("whatsapp") >= 0;
  var opts = wa ? ["Escríbenos por WhatsApp para " + a + " 📲", "Mándanos un mensaje y te atendemos al momento 💬", "Toca el botón de WhatsApp para " + a + " hoy mismo"] : ["Mándanos mensaje para " + a, "Comenta 'QUIERO' y te enviamos la información", "Visítanos en " + c.ciudad + " o escríbenos por inbox"];
  if (c.biz.tono === "profesional") opts = ["Agende o solicite información por mensaje.", "Contáctenos por mensaje para " + a + ".", "Le atendemos con gusto por mensaje o en sucursal."];
  return pick(r, opts);
}

/* ---------- Constructores por pilar ---------- */
var PILARES = [
  { key: "educa", nombre: "Educa y gana confianza", tipo: "Carrusel", emoji: "🧠",
    objetivo: ["Que te vean como el experto en lo que haces", "Dar valor gratis para que te guarden y compartan", "Resolver una duda común de tus {clientes}"] },
  { key: "detras", nombre: "Detrás de cámaras", tipo: "Reel", emoji: "🎬",
    objetivo: ["Humanizar el negocio: que conozcan a las personas detrás", "Generar confianza mostrando cómo trabajas", "Mostrar el cuidado y la limpieza de tu trabajo"] },
  { key: "producto", nombre: "Producto estrella", tipo: "Reel", emoji: "⭐",
    objetivo: ["Antojar / provocar deseo por tu {producto}", "Explicar por qué tu {producto} vale la pena", "Que la gente sepa exactamente qué ofreces y cómo pedirlo"] },
  { key: "prueba", nombre: "Prueba social", tipo: "Historias", emoji: "🗣️",
    objetivo: ["Que otros clientes vendan por ti", "Quitar miedos con experiencias reales", "Mostrar resultados reales (antes y después)"] },
  { key: "promo", nombre: "Promoción de la semana", tipo: "Reel", emoji: "🔥",
    objetivo: ["Vender: convertir seguidores en clientes este fin de semana", "Generar mensajes y pedidos por WhatsApp", "Crear urgencia con una oferta clara y con vigencia"] },
  { key: "comunidad", nombre: "Comunidad y fechas locales", tipo: "Post", emoji: "📍",
    objetivo: ["Conectar con {ciudad}: ser parte de la comunidad", "Aprovechar una fecha que todos están viviendo", "Que te asocien con el orgullo local"] },
  { key: "conexion", nombre: "Conversación y diversión", tipo: "Historias", emoji: "💬",
    objetivo: ["Generar interacción (respuestas, votos, mensajes)", "Que el algoritmo te muestre a más gente por la conversación", "Conocer mejor qué quieren tus {clientes}"] }
];

function reelBase(c, r, F, escenas, cta) {
  return { duracion: pick(r, ["15–20 s", "20–30 s", "30–45 s"]), escenas: escenas.map(function (e, i) { return { seg: e[0], toma: F(e[1]), texto: F(e[2]), voz: F(e[3] || "") }; }), cta: cta, audio: pick(r, ["Audio en tendencia a volumen bajo + tu voz", "Música alegre sin letra + texto en pantalla", "Sonido real del negocio (ASMR) + texto en pantalla", "Tu voz contando la historia, sin música"]) };
}

function buildDay(c, idx, variant, weekSeed) {
  var r = rng(weekSeed + "|" + idx + "|" + variant + "|" + c.negocio);
  var F = filler(c), g = c.g, P = PILARES[idx];
  var fecha = Fechas.iso(Fechas.addDays(Fechas.parse(c.weekStart), idx));
  var cta = ctaText(c, r), sal = pick(r, c.T.saludo), cie = pick(r, c.T.cierre);
  var d = { idx: idx, dia: DIAS[idx], fecha: fecha, pilar: P.nombre, pilarKey: P.key, emoji: P.emoji, tipo: P.tipo, objetivo: F(pick(r, P.objetivo)), variant: variant };
  var tip = pick(r, g.tips), mito = pick(r, g.mitos), obj = pick(r, g.objeciones), det = F(pick(r, g.detras)), dolor = pick(r, g.dolores), deseo = pick(r, g.deseos);
  var ev = c.eventos.filter(function (e) { return e.fecha >= fecha; })[0];
  var promo = c.promo;
  var body, extraTags = [];
  switch (P.key) {
    case "educa":
      var sub = pick(r, ["tip", "mito", "faq"]);
      if (sub === "tip") {
        d.gancho = F(pick(r, ["{t}", "Guarda esto: {t}", "Nadie te lo dice, pero… {t}", "{t} (el #4 casi nadie lo sabe)"]).replace("{t}", F(tip.titulo)));
        d.carrusel = [{ titulo: d.gancho, texto: "Portada: texto grande, foto real de " + g.lugar + ". Desliza 👉" }].concat(tip.puntos.map(function (p, i) { return { titulo: (i + 1) + ". " + F(p), texto: "Explica en 1–2 líneas por qué importa para " + c.publico + "." }; })).concat([{ titulo: "¿Te sirvió? Guárdalo 📌", texto: F("En {negocio} te ayudamos. ") + cta }]);
        body = "Te dejamos " + tip.puntos.length + " claves: " + tip.puntos.slice(0, 3).map(F).join(", ") + " y más en el carrusel 👉";
      } else if (sub === "mito") {
        d.gancho = "MITO o REALIDAD: \"" + mito.mito + "\" 🤔";
        d.carrusel = [{ titulo: d.gancho, texto: "Portada con ❌ / ✅ grandes" }, { titulo: "Lo que mucha gente cree", texto: mito.mito }, { titulo: "La realidad", texto: F(mito.verdad) }, { titulo: "Por qué importa", texto: "Relaciónalo con: " + dolor + "." }, { titulo: F("Cómo lo hacemos en {negocio}"), texto: "Muestra tu forma de trabajar con una foto real." }, { titulo: "¿Tú qué creías? Coméntanos 👇", texto: cta }];
        body = "Mucha gente cree que " + mito.mito.toLowerCase() + ". La realidad: " + F(mito.verdad).toLowerCase() + ". Desliza para saber más 👉";
      } else {
        d.gancho = "La pregunta que más nos hacen: \"" + obj.o + "\"";
        d.carrusel = [{ titulo: "Preguntas frecuentes en " + c.negocio, texto: "Portada con tu logo y una foto del equipo" }].concat(g.objeciones.map(function (o) { return { titulo: o.o, texto: F(o.r) }; })).concat([{ titulo: "¿Otra duda? Pregúntanos 💬", texto: cta }]);
        body = "Respondemos las dudas que más nos llegan por mensaje. ¿Te quedó alguna? Escríbela en comentarios 👇";
      }
      d.reel = reelBase(c, r, F, [["0–3 s", "Tú a cámara, plano medio, con " + g.lugar + " de fondo", d.gancho, "Di el gancho con energía, sin saludar primero"], ["3–10 s", "Muestra el punto 1 con una toma real", "Punto 1", "Explica el primer punto en una frase"], ["10–20 s", "Cortes rápidos de los puntos 2 y 3", "Punto 2 · Punto 3", "Una frase por punto"], ["20–25 s", "Tú a cámara señalando el texto", "Guárdalo para después 📌", cta]], cta);
      d.historias = [{ tipo: "Encuesta", texto: "¿Sabías esto? " + short(d.gancho, 60), sticker: "Encuesta: Sí / No" }, { tipo: "Foto", texto: "Spoiler del carrusel de hoy 👀", sticker: "Mención a la publicación" }, { tipo: "Quiz", texto: "Adivina el dato #1", sticker: "Quiz con 3 opciones" }, { tipo: "Caja", texto: "¿Qué otra duda tienes?", sticker: "Caja de preguntas" }];
      extraTags.push("#Tips");
      break;
    case "detras":
      d.gancho = F(pick(r, ["Lo que nadie ve de {negocio}: " + det, "Así empieza un día en {negocio} ☀️", "POV: eres parte del equipo de {negocio} por un día", "Esto pasa antes de que tú llegues " + g.lugar.replace(/^el /, "al ").replace(/^la /, "a la "), "No es magia, es trabajo: " + det]));
      d.reel = reelBase(c, r, F, [["0–2 s", "Toma rápida y llamativa: " + det, d.gancho, ""], ["2–8 s", "Manos trabajando, plano cerrado", "Todo empieza así…", "Cuenta qué estás haciendo y por qué"], ["8–15 s", "Plano general del equipo o del espacio", "Con cuidado y con ganas 💪", "Presenta a alguien del equipo por su nombre"], ["15–22 s", "Resultado final listo para el cliente", "Y así llega a ti ✨", ""], ["22–25 s", "Tú o el equipo saludando a cámara", "Te esperamos en " + c.ciudad, cta]], cta);
      d.carrusel = [{ titulo: d.gancho, texto: "Portada: foto espontánea del equipo" }, { titulo: "6:00 / temprano", texto: "Foto de la preparación o apertura" }, { titulo: "Las manos detrás", texto: "Presenta a una persona del equipo y qué hace" }, { titulo: "El detalle que cuidamos", texto: "Limpieza, calidad, ingredientes o herramientas" }, { titulo: "El resultado", texto: F("Tu {producto} listo") }, { titulo: "Gracias por confiar en nosotros", texto: cta }];
      d.historias = [{ tipo: "Video", texto: "Buenos días desde " + g.lugar + " ☀️", sticker: "Hora + ubicación" }, { tipo: "Video", texto: "Así va quedando…", sticker: "Emoji deslizable 😍" }, { tipo: "Foto", texto: "Te presento a nuestro equipo 🙌", sticker: "Mención (si tienen cuenta)" }, { tipo: "Encuesta", texto: "¿Te gusta ver cómo trabajamos?", sticker: "Sí 😍 / ¡Más videos! 🎬" }];
      body = "Hoy te mostramos lo que pasa detrás: " + det + ". Así cuidamos cada detalle para ti.";
      extraTags.push("#DetrásDeCámaras");
      break;
    case "producto":
      var sub2 = pick(r, ["proceso", "razones", "dolor"]);
      if (sub2 === "proceso") d.gancho = F(pick(r, ["Así se hace nuestro {producto} 🤤", "Del inicio al final: {producto} en {negocio}", "Mira todo lo que lleva un buen {producto}"]));
      else if (sub2 === "razones") d.gancho = F(pick(r, ["3 razones para elegir el {producto} de {negocio}", "¿Por qué todos piden {producto}? Te lo explicamos"]));
      else d.gancho = F(pick(r, ["¿Cansado de " + dolor + "? Mira esto", "Si te ha pasado esto: " + dolor + "… tenemos la solución"]));
      if (r() < .35) d.gancho = F(pick(r, g.ganchos));
      d.reel = reelBase(c, r, F, sub2 === "proceso" ? [["0–2 s", g.proceso[4] || "Resultado final", d.gancho, ""], ["2–6 s", g.proceso[0], "Paso 1", ""], ["6–12 s", g.proceso[1] + " · " + g.proceso[2], "Con dedicación", "Explica qué lo hace especial"], ["12–18 s", g.proceso[3], F("Tu {producto}"), ""], ["18–22 s", "Producto con precio o promo en pantalla", "Pídelo hoy", cta]] : [["0–3 s", "Toma impactante de tu " + c.producto, d.gancho, "Di el gancho"], ["3–8 s", "Detalle de cerca", "Razón 1: calidad", "Habla de " + deseo], ["8–14 s", "Cliente disfrutando o usándolo (con permiso)", "Razón 2: atención", "Cómo atiendes"], ["14–20 s", "Toma del lugar o del equipo", "Razón 3: precio justo", "Valor por lo que pagan"], ["20–25 s", "Tú a cámara", "¿Ya lo probaste?", cta]], cta);
      d.carrusel = [{ titulo: d.gancho, texto: "Portada: la mejor foto de tu " + c.producto }, { titulo: "¿Qué es?", texto: F("Describe tu {producto} en 1 línea, como se lo explicarías a un amigo") }, { titulo: "¿Para quién es?", texto: "Para " + c.publico + " que buscan " + deseo }, { titulo: "Lo que lo hace diferente", texto: "1 detalle que la competencia no cuida" }, { titulo: "Precio / presentación", texto: "Pon precio o 'desde $___' (la gente pregunta menos y compra más)" }, { titulo: "Cómo pedirlo", texto: cta }];
      d.historias = [{ tipo: "Video", texto: F("Hoy te presento a la estrella: {producto} ⭐"), sticker: "Emoji deslizable" }, { tipo: "Foto", texto: "Precio / presentación", sticker: "Enlace o botón de WhatsApp" }, { tipo: "Encuesta", texto: F("¿Ya probaste nuestro {producto}?"), sticker: "¡Sí! / Todavía no" }, { tipo: "Foto", texto: "¿Te lo aparto?", sticker: "Caja de preguntas: 'Escribe tu pedido'" }];
      body = F("Nuestro {producto} es para quienes buscan ") + deseo + ". " + (promo ? "Y esta semana: " + promo + ". " : "");
      break;
    case "prueba":
      var sub3 = pick(r, g.antesDespues ? ["testimonio", "antesdespues", "resena"] : ["testimonio", "resena", "resena"]);
      d.gancho = sub3 === "antesdespues" ? F(pick(r, ["Antes y después en {negocio} 👀", "Llegó así… y salió así", "El cambio habla por sí solo"])) : sub3 === "resena" ? F(pick(r, ["Esto nos escribió un cliente y nos hizo el día 💛", "Lo que dicen de {negocio} en {ciudad}", "No lo decimos nosotros, lo dicen ustedes"])) : F(pick(r, ["Le preguntamos a un cliente por qué regresa a {negocio}", "¿Por qué nos eligen? Que te lo cuente un cliente"]));
      d.historias = sub3 === "resena" ? [{ tipo: "Captura", texto: "Captura de una reseña o mensaje real (tapa datos personales y pide permiso)", sticker: "Emoji ❤️" }, { tipo: "Captura", texto: "Otra reseña", sticker: "\"¡Gracias!\"" }, { tipo: "Foto", texto: "Tú o el equipo agradeciendo", sticker: "GIF de gracias" }, { tipo: "Caja", texto: "¿Ya nos visitaste? Cuéntanos tu experiencia", sticker: "Caja de preguntas" }, { tipo: "Foto", texto: cta, sticker: "Enlace / WhatsApp" }] : [{ tipo: "Foto", texto: sub3 === "antesdespues" ? "ANTES 👇" : "Hoy nos visitó…", sticker: "Encuesta: ¿Adivinas el resultado?" }, { tipo: "Video", texto: sub3 === "antesdespues" ? "Proceso en cámara rápida" : "Cliente contando su experiencia en 10 s", sticker: "Texto con su frase clave" }, { tipo: "Foto", texto: sub3 === "antesdespues" ? "DESPUÉS ✨" : "Su frase: \"___\"", sticker: "Slider de emoji 😍" }, { tipo: "Caja", texto: "¿Tú también quieres este resultado?", sticker: "Caja: 'Escríbeme'" }, { tipo: "Foto", texto: cta, sticker: "Enlace / WhatsApp" }];
      d.reel = reelBase(c, r, F, [["0–3 s", sub3 === "antesdespues" ? "El ANTES en pantalla completa" : "Cliente a cámara (con su permiso)", d.gancho, ""], ["3–12 s", "El cliente cuenta su experiencia o se ve el proceso", "Su problema: " + dolor, "Pregunta: ¿qué buscabas?"], ["12–20 s", "Resultado / cliente contento", "El resultado ✨", "¿Por qué nos recomendarías?"], ["20–25 s", "Logo + datos de contacto", "Tú puedes ser el siguiente", cta]], cta);
      d.carrusel = [{ titulo: d.gancho, texto: "Portada con foto del cliente o del resultado" }, { titulo: "El reto", texto: "Qué necesitaba: " + dolor }, { titulo: "Lo que hicimos", texto: "Explica tu servicio en 2 líneas" }, { titulo: "El resultado", texto: "Foto o frase del cliente entre comillas" }, { titulo: "¿Quieres lo mismo?", texto: cta }];
      body = "Nada nos da más gusto que clientes felices. Gracias por confiar en " + c.negocio + " 💛";
      d.nota = "Pide SIEMPRE permiso al cliente antes de publicar su foto, nombre o mensaje.";
      break;
    case "promo":
      var hasPromo = !!promo;
      var pr = hasPromo ? promo : "[Escribe aquí tu promoción: qué incluye, precio y vigencia]";
      d.gancho = hasPromo ? F(pick(r, c.biz.tono === "profesional" ? ["Promoción de la semana: " + promo, promo + " — vigencia limitada", "Aproveche esta semana: " + promo] : ["🔥 " + promo + " — solo esta semana", "Esto no lo vas a ver todos los días: " + promo, "Atención " + c.ciudad + ": " + promo, "Corre, que se acaba: " + promo])) : "🔥 Promo de la semana en " + c.negocio;
      d.reel = reelBase(c, r, F, [["0–2 s", "Toma llamativa del producto en promoción", d.gancho, ""], ["2–8 s", "Muestra qué incluye la promo", pr, "Explica la promo en una frase"], ["8–14 s", "Producto + cliente o equipo", "Válido hasta el domingo (o mientras haya)", "Di la vigencia real"], ["14–20 s", "Tú a cámara con el teléfono en la mano", "¿Cómo la pido?", cta]], cta);
      d.carrusel = [{ titulo: d.gancho, texto: "Portada: precio/beneficio GRANDE" }, { titulo: "¿Qué incluye?", texto: pr }, { titulo: "¿Para quién?", texto: "Ideal para " + c.publico }, { titulo: "Vigencia", texto: "Del ___ al ___ o hasta agotar existencias (sé claro)" }, { titulo: "Cómo aprovecharla", texto: cta }];
      d.historias = [{ tipo: "Foto", texto: "📣 PROMO DE LA SEMANA", sticker: "Cuenta regresiva hasta el domingo" }, { tipo: "Video", texto: pr, sticker: "Emoji deslizable 🔥" }, { tipo: "Encuesta", texto: "¿La aprovechas?", sticker: "¡Claro! / ¿Cómo la pido?" }, { tipo: "Foto", texto: "Cómo pedirla: " + cta, sticker: "Enlace o botón de WhatsApp" }, { tipo: "Captura", texto: "Pedidos que ya llegaron (con permiso)", sticker: "\"¡Gracias!\"" }];
      body = (hasPromo ? promo : "Tenemos promo especial esta semana") + ". " + (ev ? "Perfecta para " + ev.nombre.toLowerCase() + ". " : "") + "Válida por tiempo limitado.";
      if (!hasPromo) d.nota = "Define una promoción REAL (qué incluye, precio y vigencia). Una oferta clara vende más que un descuento confuso.";
      extraTags.push("#Promoción");
      break;
    case "comunidad":
      if (ev) {
        d.gancho = ev.emoji + " " + pick(r, ["Se acerca " + ev.nombre + " y en " + c.negocio + " ya estamos listos", ev.nombre + " en " + c.ciudad + ": así lo vivimos", "¿Cómo celebras " + ev.nombre + "? Te leemos 👇"]);
        d.evento = ev;
        body = ev.idea + " ¿Tú cómo lo celebras en " + c.ciudad + "?";
      } else if (c.local && r() < .6) {
        d.gancho = "📍 " + pick(r, ["Así se vive " + c.ciudad + " esta semana", "Lo que está pasando en " + c.ciudad, "Orgullosamente de " + c.ciudad]);
        body = "Esta semana en " + c.ciudad + ": " + c.local + ". ¡Nos vemos ahí!";
      } else {
        d.gancho = pick(r, ["Orgullosamente de " + c.ciudad + " 💛", "3 cosas que amamos de " + c.ciudad, "Si eres de " + c.ciudad + " vas a entender esto", "Recomendación de la semana: otro negocio de " + c.ciudad + " que amamos"]);
        body = "Somos de aquí y crecemos con ustedes. Gracias, " + c.ciudad + ", por apoyar lo local.";
      }
      d.carrusel = [{ titulo: d.gancho, texto: "Portada: foto de un lugar reconocible de " + c.ciudad }, { titulo: ev ? "La tradición" : "Lo que nos hace únicos", texto: ev ? "Cuenta brevemente qué significa la fecha para tu negocio" : "Algo típico de la ciudad: comida, lugar, costumbre" }, { titulo: "Cómo lo vivimos en " + c.negocio, texto: "Foto del negocio decorado, del equipo o de clientes" }, { titulo: ev ? "Nuestra propuesta" : "Apoya lo local", texto: ev ? ev.idea : "Etiqueta a un negocio vecino que recomiendes" }, { titulo: "Cuéntanos 👇", texto: "Pregunta abierta para comentarios. " + cta }];
      d.reel = reelBase(c, r, F, [["0–3 s", "Toma de un lugar emblemático de " + c.ciudad, d.gancho, ""], ["3–10 s", "Tu negocio y su gente", "Somos parte de " + c.ciudad, "Habla del orgullo local"], ["10–18 s", ev ? "Decoración o producto especial por la fecha" : "Clientes y vecinos (con permiso)", ev ? ev.nombre : "Gracias por apoyar lo local", ""], ["18–22 s", "Equipo saludando", "Te esperamos", cta]], cta);
      d.historias = [{ tipo: "Foto", texto: "📍 " + c.ciudad, sticker: "Ubicación" }, { tipo: "Encuesta", texto: ev ? "¿Ya estás listo para " + ev.nombre + "?" : "¿Eres de " + c.ciudad + "?", sticker: "¡Sí! / Todavía no" }, { tipo: "Caja", texto: "Recomiéndanos un lugar de " + c.ciudad, sticker: "Caja de preguntas" }, { tipo: "Foto", texto: cta, sticker: "WhatsApp" }];
      extraTags.push("#OrgulloLocal");
      break;
    default:
      var enc = pick(r, g.encuestas).split("|").map(F);
      var sub4 = pick(r, ["encuesta", "frase", "juego"]);
      d.gancho = sub4 === "encuesta" ? enc[0] : sub4 === "juego" ? pick(r, ["Este o este: ¿tú cuál eliges? 👀", "Adivina cuánto tiempo tardamos en esto ⏱️", "Completa la frase: 'Un domingo perfecto es…'"]) : pick(r, ["Gracias por esta semana 💛", "Domingo de agradecer", "Lo mejor de la semana en " + c.negocio]);
      d.historias = [{ tipo: "Encuesta", texto: enc[0], sticker: "Encuesta: " + enc[1] + " / " + enc[2] }, { tipo: "Quiz", texto: "¿Cuánto sabes de " + c.negocio + "?", sticker: "Quiz de 3 opciones" }, { tipo: "Slider", texto: "¿Qué tanto se te antoja / te gusta?", sticker: "Slider de emoji 😍" }, { tipo: "Caja", texto: "¿Qué te gustaría ver la próxima semana?", sticker: "Caja de preguntas" }, { tipo: "Foto", texto: promo ? "Último día: " + promo : "Recordatorio: " + cta, sticker: "Cuenta regresiva / enlace" }];
      d.reel = reelBase(c, r, F, [["0–3 s", "Tú a cámara con dos opciones en las manos", d.gancho, ""], ["3–10 s", "Muestra la opción A", enc[1], ""], ["10–17 s", "Muestra la opción B", enc[2], ""], ["17–22 s", "Tú a cámara", "Comenta cuál eliges 👇", cta]], cta);
      d.carrusel = [{ titulo: "Resumen de la semana en " + c.negocio, texto: "Portada con collage" }, { titulo: "Lo más pedido", texto: c.producto }, { titulo: "El momento de la semana", texto: "Foto bonita o graciosa del equipo/clientes" }, { titulo: "Gracias", texto: "A todos los que nos visitaron" }, { titulo: "La próxima semana…", texto: "Adelanta una novedad (genera expectativa)" }];
      body = sub4 === "frase" ? "Cerramos la semana agradecidos con cada uno de ustedes. ¿Qué fue lo mejor de tu semana?" : d.gancho + " Respóndenos en comentarios o en historias 👇";
      extraTags.push("#Domingo");
  }
  d.tags = hashtags(c, r, extraTags);
  d.copy = sal + " " + emo(c, ["✨", "👇", "🙌"]) + "\n\n" + F(body).trim() + "\n\n👉 " + cta + "\n" + cie + "\n\n" + d.tags.join(" ");
  d.notas = [];
  if (d.nota) d.notas.push(d.nota);
  if (d.evento) d.notas.push("📅 " + d.evento.nombre + " (" + d.evento.fecha + (d.evento.aprox ? ", aprox." : "") + "): " + d.evento.idea);
  c.redes.forEach(function (k) { var R = Banks.REDES[k]; if (R && (d.tipo !== "Historias" || k !== "tiktok")) d.notas.push(R.nota); });
  if (d.tipo === "Reel") d.notas.push("Graba vertical (9:16), con luz natural y el celular limpio; agrega subtítulos: mucha gente ve sin sonido.");
  d.publicado = false;
  return d;
}
function weekSeed(biz, weekStart, regen) { return (biz.id || biz.nombre) + "|" + weekStart + "|" + (regen || 0); }
function generateWeek(biz, weekStart, regen, custom) {
  var c = context(biz, weekStart, custom), s = weekSeed(biz, weekStart, regen);
  var out = []; for (var i = 0; i < 7; i++) out.push(buildDay(c, i, 0, s));
  return { weekStart: weekStart, regen: regen || 0, days: out, eventos: c.eventos, generado: new Date().toISOString() };
}
function regenerateDay(biz, weekStart, idx, variant, custom) { var c = context(biz, weekStart, custom); return buildDay(c, idx, variant, weekSeed(biz, weekStart, 0) + "|v" + variant); }
function mondayOf(d) { d = d ? new Date(d) : new Date(); var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()), w = (x.getDay() + 6) % 7; x.setDate(x.getDate() - w); return Fechas.iso(x); }

/* ---------- Texto plano / WhatsApp ---------- */
function dayText(d, full) {
  var L = ["*" + d.dia + " " + fmtDate(d.fecha) + " · " + d.tipo + "* " + d.emoji + " (" + d.pilar + ")", "🎯 Objetivo: " + d.objetivo, "🪝 Gancho: " + d.gancho];
  if (full !== false) {
    if (d.tipo === "Reel" || full === "all") { L.push("🎬 Guion de Reel (" + d.reel.duracion + "):"); d.reel.escenas.forEach(function (e) { L.push("  • " + e.seg + ": " + e.toma + " | Texto: \"" + e.texto + "\"" + (e.voz ? " | Voz: " + e.voz : "")); }); L.push("  CTA: " + d.reel.cta); }
    if (d.tipo === "Carrusel" || full === "all") { L.push("🖼️ Carrusel:"); d.carrusel.forEach(function (s, i) { L.push("  " + (i + 1) + ") " + s.titulo + " — " + s.texto); }); }
    if (d.tipo === "Historias" || full === "all") { L.push("📱 Historias:"); d.historias.forEach(function (h, i) { L.push("  " + (i + 1) + ") [" + h.tipo + "] " + h.texto + " · " + h.sticker); }); }
    L.push("✍️ Copy:\n" + d.copy);
  }
  return L.join("\n");
}
var MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
function fmtDate(s) { var p = s.split("-"); return (+p[2]) + " " + MESES[+p[1] - 1]; }
function weekText(biz, week, full) {
  var L = ["📅 *Semana de contenido — " + biz.nombre + "*", "Del " + fmtDate(week.weekStart) + " al " + fmtDate(week.days[6].fecha), ""];
  week.days.forEach(function (d) { L.push(dayText(d, full)); L.push(""); });
  L.push("Hecho con Mi Semana de Contenido · Cubo Creativo");
  return L.join("\n");
}

/* ---------- Prompt "Mejorar con IA" ---------- */
function bizBlock(biz) {
  var g = Banks.GIROS[biz.giro] || Banks.GIROS.otro, T = Banks.TONOS[biz.tono] || Banks.TONOS.cercano;
  return ["- Negocio: " + (biz.nombre || "[nombre]"), "- Giro: " + g.label, "- Ciudad: " + (biz.ciudad || "[ciudad]"), "- Público: " + (biz.publico || "[público]"), "- Producto/servicio estrella: " + (biz.producto || "[producto]"), "- Promoción de la semana: " + (biz.promo || "[sin promoción definida]"), "- Tono: " + T.label, "- Redes: " + (biz.redes || []).map(function (k) { return Banks.REDES[k] ? Banks.REDES[k].label : k; }).join(", "), "- Fechas o eventos locales: " + (biz.fechasLocales || "ninguno indicado")].join("\n");
}
function dayPrompt(biz, d) {
  return "Actúa como estratega de contenido para pequeños negocios en México (estilo Cubo Creativo). Escribe en español mexicano natural, cercano y sin exagerar.\n\nDATOS DEL NEGOCIO:\n" + bizBlock(biz) +
    "\n\nTAREA: Mejora esta publicación del " + d.dia + " (" + d.pilar + ", formato " + d.tipo + "). Objetivo: " + d.objetivo + ".\n\nBORRADOR ACTUAL:\n" + dayText(d, "all") +
    "\n\nENTREGA:\n1) 5 ganchos alternativos (máx. 12 palabras, que detengan el scroll en 2 segundos).\n2) El " + (d.tipo === "Carrusel" ? "carrusel slide por slide (máx. 25 palabras por slide)" : d.tipo === "Historias" ? "secuencia de 5 historias con sticker sugerido en cada una" : "guion de Reel de 20–30 s por escenas: toma, texto en pantalla y lo que se dice") + ".\n3) Copy final con CTA claro y máx. 8 hashtags (incluye locales de la ciudad).\n4) Un consejo para grabarlo/diseñarlo solo con celular.\n\nREGLAS: no inventes precios, cifras, premios ni testimonios; si falta un dato, déjalo entre [corchetes] para que yo lo complete. Nada de promesas exageradas.";
}
G.Engine = { DIAS: DIAS, TIPOS: TIPOS, PILARES: PILARES, generateWeek: generateWeek, regenerateDay: regenerateDay, mondayOf: mondayOf, weekText: weekText, dayText: dayText, dayPrompt: dayPrompt, bizBlock: bizBlock, fmtDate: fmtDate, tagify: tagify, hash: hash };
})(typeof window !== "undefined" ? window : globalThis);
