/* Página de oferta de Cubo Creativo: todo el texto variable sale de config.js */
(function () {
var C = window.CUBO_CONFIG || {}, P = C.precios || {}, PL = C.planes || {};
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
var num = String(C.whatsapp || "").replace(/\D/g, "");
function wa(kind, label, cls, tid) {
  var msg = (C.mensajes || {})[kind] || "¡Hola Cubo Creativo! ";
  if (!num) return '<a class="btn ' + cls + '" href="#contacto" data-wa-missing="1" data-testid="' + tid + '">' + label + '</a><div class="warn" data-testid="wa-warning">⚠️ Falta configurar el número de WhatsApp en <b>config.js</b> (campo <code>whatsapp</code>).</div>';
  return '<a class="btn ' + cls + '" target="_blank" rel="noopener" href="https://wa.me/' + num + "?text=" + encodeURIComponent(msg) + '" data-testid="' + tid + '">' + label + "</a>";
}
function price(p) {
  if (!p || !p.lanzamiento) return '<div class="price" style="font-size:24px">A cotizar</div><div class="small muted">' + esc((p && p.nota) || "Precio según tu negocio") + "</div>";
  return '<span class="tag">Precio de lanzamiento</span><div class="price">' + esc(p.lanzamiento) + (p.normal ? "<s>" + esc(p.normal) + "</s>" : "") + '</div><div class="small muted">' + esc(p.periodo || "MXN al mes") + " · " + esc(p.nota || "tentativo") + "</div>";
}
function plan(k, cls, btnCls) {
  var p = PL[k] || {}; return '<div class="card plan ' + cls + '" data-testid="plan-' + k + '"><h2 style="margin-bottom:0">' + esc(p.nombre) + '</h2><div class="muted">' + esc(p.subtitulo) + "</div>" + price(P[k]) + '<h3>Incluye</h3><ul class="list yes">' + (p.incluye || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul><h3>No incluye</h3><ul class="list no">' + (p.noIncluye || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" + wa(k, k === "sistema" ? "Quiero el Plan Sistema" : "Quiero que lo hagan por mí", btnCls, "wa-" + k) + "</div>";
}
var giros = Object.keys(Banks.GIROS).filter(function (k) { return k !== "otro"; }).map(function (k) { var g = Banks.GIROS[k]; return '<span class="chip">' + g.emoji + " " + esc(g.label) + "</span>"; }).join("");
var R = C.reto || {};
var faq = [
  ["¿Necesito saber de marketing o de tecnología?", "No. Si sabes usar WhatsApp y Facebook, puedes usar el sistema. La app te dice qué publicar cada día y cómo grabarlo con tu celular."],
  ["¿Tengo que pagar ChatGPT u otra IA?", "No. La app funciona sola, sin IA y sin internet. Si quieres, el botón «Mejorar con IA» te copia una instrucción lista para pegar en ChatGPT, Gemini o Claude en su versión gratis."],
  ["¿Cuánto tiempo me toma a la semana?", "Depende de tu negocio, pero la idea es que planear la semana te tome minutos y que puedas grabar varias tomas en una sola sesión."],
  ["¿Me garantizan más ventas?", "No prometemos cifras. Publicar con constancia y con una oferta clara ayuda a que más gente te conozca y te escriba, pero los resultados dependen de tu producto, tu atención y tu constancia."],
  ["¿Cómo pago?", "En pesos mexicanos. Te compartimos el enlace de pago (Mercado Pago) o datos para transferencia cuando te inscribas."],
  ["¿Puedo cancelar?", "Sí, el Plan Sistema es mes a mes. El Plan Agencia se acuerda según el trabajo."],
  ["¿Qué es el Reto 7 días?", "Una prueba de una semana para " + (R.cupos || 5) + " negocios de la región: usas el sistema, publicas 7 días seguidos con nuestro acompañamiento y al final vemos juntos qué funcionó. " + esc(R.precio || "") + "."],
  ["¿Y mis datos?", "La app guarda la información de tu negocio solo en tu teléfono o computadora. No se sube a ningún servidor."]
];
var h = '<section class="hero"><span class="tag">' + esc(C.region || "Tu región") + '</span><h1 style="margin-top:10px">Tu semana de contenido lista, para tu tipo de negocio</h1><p>Deja de pensar cada día «¿qué publico?». Con el sistema de ' + esc(C.marca) + " sabes qué subir de lunes a domingo: guiones de Reels, carruseles, historias y textos con hashtags de tu ciudad.</p>" + '<div class="row">' + wa("reto", "🚀 Quiero el Reto 7 días", "sun", "wa-reto-hero") + '<a class="btn" style="background:#fff" href="index.html" data-testid="hero-app">Probar la app gratis</a></div></section>';
h += '<h2 class="sec-t">¿Qué es?</h2><div class="feat"><div class="card"><div class="em">📱</div><h3>App «Mi Semana de Contenido»</h3><p class="small muted">Llenas los datos de tu negocio una vez y te arma los 7 días: qué formato, gancho, guion, carrusel, historias y copy.</p></div><div class="card"><div class="em">🤖</div><h3>10 plantillas de IA propias</h3><p class="small muted">Instrucciones listas para ChatGPT, Gemini o Claude gratis: Reels, ganchos, ofertas, respuestas a comentarios y más.</p></div><div class="card"><div class="em">🤝</div><h3>Acompañamiento</h3><p class="small muted">No estás solo: grupo de apoyo y revisión de tus publicaciones. O, si prefieres, nosotros hacemos todo.</p></div></div>';
h += '<h2 class="sec-t">Para negocios como el tuyo</h2><div class="giros">' + giros + "</div>";
h += '<h2 class="sec-t">Elige cómo trabajar</h2><p class="muted small">Precios de lanzamiento en pesos mexicanos. Pueden cambiar; confírmalos por WhatsApp.</p><div class="plans">' + plan("sistema", "a", "pri") + plan("agencia", "b", "coral") + "</div>";
h += '<section class="reto" id="reto" data-testid="reto"><h2>🚀 Reto 7 días de contenido</h2><p>Buscamos <b>' + esc(R.cupos || 5) + " negocios</b> de " + esc(C.region || "la región") + " para probar el sistema una semana. " + esc(R.precio || "") + " · " + esc(R.nota || "") + '.</p><ul class="small" style="padding-left:18px"><li>Día 1: configuramos tu negocio en la app (15 min).</li><li>Días 2 a 7: publicas cada día con tu guion listo y te ayudamos por WhatsApp.</li><li>Al final: revisamos juntos qué funcionó y decides si sigues.</li></ul>' + wa("reto", "Apartar mi lugar por WhatsApp", "", "wa-reto") + "</section>";
h += '<h2 class="sec-t">Así funciona</h2><div class="steps"><div class="card"><b>Escríbenos</b><p class="small muted">Nos cuentas de tu negocio por WhatsApp.</p></div><div class="card"><b>Configuramos tu semana</b><p class="small muted">Dejamos lista la app con tus datos, tu producto estrella y tu promo.</p></div><div class="card"><b>Publicas y medimos</b><p class="small muted">Publicas con constancia y revisamos qué te trae más mensajes.</p></div></div>';
h += '<h2 class="sec-t" id="contacto">Preguntas frecuentes</h2>' + faq.map(function (f) { return '<details class="faq"><summary>' + esc(f[0]) + '</summary><p class="small">' + f[1] + "</p></details>"; }).join("");
h += '<div class="card" style="margin-top:18px"><p class="small muted" style="margin:0">Transparencia: no prometemos ingresos, ventas ni seguidores garantizados. Los ejemplos de la app son ilustrativos. Precios en MXN, de lanzamiento y sujetos a cambio.</p></div>';
var links = [C.facebook ? '<a href="' + esc(C.facebook) + '" target="_blank" rel="noopener">Facebook</a>' : "", C.instagram ? '<a href="' + esc(C.instagram) + '" target="_blank" rel="noopener">Instagram</a>' : ""].filter(Boolean).join(" · ");
h += '<footer class="ft">' + esc(C.marca) + " · " + esc(C.ciudadBase || "") + (links ? " · " + links : "") + "</footer>";
document.getElementById("oferta").innerHTML = h;
document.getElementById("o-marca").textContent = C.marca || "Cubo Creativo";
document.getElementById("o-lema").textContent = C.lema || "";
document.addEventListener("click", function (e) { var a = e.target.closest("[data-wa-missing]"); if (a) { e.preventDefault(); alert("Falta configurar el número de WhatsApp en config.js"); } });
if ("serviceWorker" in navigator && /^https?:/.test(location.protocol)) navigator.serviceWorker.register("sw.js").catch(function () {});
})();
