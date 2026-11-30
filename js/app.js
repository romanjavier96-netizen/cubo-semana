/* Mi Semana de Contenido — interfaz (Cubo Creativo). Todo se guarda en este dispositivo (localStorage). */
(function () {
var KEY = "cubo_semana_v1", CFG = window.CUBO_CONFIG || {};
var GIROS = Banks.GIROS, TONOS = Banks.TONOS, REDES = Banks.REDES, E = Engine, Fx = Fechas;
var S = load(), V = { week: E.mondayOf(), open: -1, tab: {}, cal: null, skillBiz: null, skillVals: {} };
function load() { try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return s; } catch (e) {} return { v: 1, negocios: [], activo: null, semanas: {}, pub: {}, fechas: [], best: {} }; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("No se pudo guardar (memoria llena)"); } }
function $(s, el) { return (el || document).querySelector(s); }
function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function uid() { return "n" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function biz() { return S.negocios.filter(function (b) { return b.id === S.activo; })[0] || S.negocios[0] || null; }
function today() { return Fx.iso(new Date()); }
function toast(m) { var t = $(".toast"); if (t) t.remove(); t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = m; document.body.appendChild(t); clearTimeout(toast.h); toast.h = setTimeout(function () { t.remove(); }, 2400); }
function copy(text, msg) {
  window.__lastCopy = text;
  var done = function () { toast(msg || "¡Copiado! Pégalo donde quieras 📋"); };
  var fb = function () { var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} ta.remove(); done(); };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fb); else fb();
}
function download(name, text) { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
function slug(s) { return String(s || "negocio").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/gi, "-").toLowerCase().replace(/^-|-$/g, ""); }

/* ---------- navegación ---------- */
var NAV = [["#/", "🏠", "Inicio"], ["#/semana", "🗓️", "Mi semana"], ["#/plantillas", "🤖", "Plantillas IA"], ["#/fechas", "📅", "Fechas"]];
function navHtml(cur) { return NAV.map(function (n) { return '<a href="' + n[0] + '" class="' + (cur === n[0] ? "on" : "") + '" data-testid="nav-' + n[0].slice(2) + '"><span>' + n[1] + "</span>" + n[2] + "</a>"; }).join(""); }
function route() {
  var h = location.hash || "#/", app = $("#app");
  var base = h.split("?")[0];
  $("#topnav").innerHTML = navHtml(base) + '<a href="oferta.html">Cubo Creativo ↗</a>';
  $("#bnav").innerHTML = navHtml(base);
  if (base === "#/nuevo") app.innerHTML = formView(null);
  else if (base === "#/editar") app.innerHTML = formView(biz());
  else if (base === "#/semana") app.innerHTML = weekView();
  else if (base === "#/plantillas") app.innerHTML = skillsView();
  else if (base === "#/fechas") app.innerHTML = fechasView();
  else app.innerHTML = homeView();
  bind(base);
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
function go(h) { if (location.hash === h) route(); else location.hash = h; }
function rerender() { var y = window.scrollY; var h = (location.hash || "#/").split("?")[0]; route(); window.scrollTo(0, y); }

/* ---------- racha ---------- */
function pubSet(b) { return S.pub[b.id] || (S.pub[b.id] = {}); }
function racha(b) { var p = pubSet(b), d = new Date(), n = 0; if (!p[Fx.iso(d)]) d = Fx.addDays(d, -1); while (p[Fx.iso(d)]) { n++; d = Fx.addDays(d, -1); } return n; }
function totalPub(b) { return Object.keys(pubSet(b)).length; }

/* ---------- INICIO ---------- */
function homeView() {
  var h = '<section class="hero"><h1>Tu semana de contenido, lista en 2 minutos</h1><p>Guiones de Reels, carruseles, historias y copys con hashtags de tu ciudad. Sin pagar IA y sin internet.</p><div class="row"><a class="btn sun" href="#/nuevo" data-testid="new-biz">➕ Agregar mi negocio</a>' + (S.negocios.length ? '<a class="btn" href="#/semana">Ver mi semana</a>' : "") + "</div></section>";
  if (!S.negocios.length) {
    h += '<div class="card empty"><div class="big">🧊</div><h2>Empieza con tu negocio</h2><p class="muted">Llena un formulario corto (nombre, giro, ciudad, producto estrella y promoción) y la app arma tus 7 días de publicaciones.</p></div>';
    h += howItWorks();
  } else {
    h += "<h2>Mis negocios</h2>";
    S.negocios.forEach(function (b) {
      var g = GIROS[b.giro] || GIROS.otro, r = racha(b);
      h += '<div class="card biz" data-testid="biz-card"><div class="ico">' + g.emoji + '</div><div class="info"><b>' + esc(b.nombre) + '</b><span class="small muted">' + esc(g.label) + " · " + esc(b.ciudad) + '</span><br><span class="small"><span class="streak">🔥 ' + r + " día" + (r === 1 ? "" : "s") + "</span> de racha · " + totalPub(b) + ' publicaciones</span></div><button class="btn pri sm" data-act="open" data-id="' + b.id + '" data-testid="open-biz">Abrir</button></div>';
    });
    h += howItWorks();
  }
  h += '<div class="card"><h3>¿Quieres que lo hagamos por ti?</h3><p class="muted small">Cubo Creativo tiene un plan donde tú publicas con este sistema y otro donde nosotros hacemos todo.</p><a class="btn ghost sm" href="oferta.html" data-testid="go-oferta">Conoce los planes →</a></div>';
  h += footer();
  return h;
}
function howItWorks() { return '<div class="card"><h3>Cómo funciona</h3><ol class="small" style="padding-left:18px;margin:0"><li><b>Llena los datos</b> de tu negocio una sola vez.</li><li><b>Recibe tu semana:</b> lunes a domingo con qué publicar, gancho, guion, carrusel, historias y copy.</li><li><b>Edita o regenera</b> lo que no te guste. Si quieres, toca <b>✨ Mejorar con IA</b> para pegarlo en ChatGPT, Gemini o Claude gratis.</li><li><b>Publica y marca ✅</b> para mantener tu racha 🔥.</li></ol></div>'; }
function footer() { return '<footer class="ft">Mi Semana de Contenido · ' + esc(CFG.marca || "Cubo Creativo") + ' · Tus datos se guardan solo en este dispositivo.</footer>'; }

/* ---------- FORMULARIO ---------- */
function formView(b) {
  var e = b || { giro: "comida", tono: "cercano", redes: ["facebook", "whatsapp"], ciudad: CFG.ciudadBase || "" };
  var giroOpts = Object.keys(GIROS).map(function (k) { return '<option value="' + k + '"' + (e.giro === k ? " selected" : "") + ">" + GIROS[k].emoji + " " + esc(GIROS[k].label) + "</option>"; }).join("");
  var tonos = Object.keys(TONOS).map(function (k) { return '<button type="button" class="opt' + (e.tono === k ? " on" : "") + '" data-tono="' + k + '">' + esc(TONOS[k].label) + "</button>"; }).join("");
  var redes = Object.keys(REDES).map(function (k) { return '<button type="button" class="opt' + ((e.redes || []).indexOf(k) >= 0 ? " on" : "") + '" data-red="' + k + '">' + REDES[k].label + "</button>"; }).join("");
  function f(id, label, ph, val, help, ta) { return '<label class="f" for="' + id + '">' + label + (help ? " <small>" + help + "</small>" : "") + "</label>" + (ta ? '<textarea class="in" id="' + id + '" placeholder="' + esc(ph) + '">' + esc(val || "") + "</textarea>" : '<input class="in" id="' + id + '" placeholder="' + esc(ph) + '" value="' + esc(val || "") + '">'); }
  return '<h1>' + (b ? "Editar negocio" : "Agrega tu negocio") + '</h1><p class="muted">Entre más claro, mejor sale tu semana. Puedes cambiarlo cuando quieras.</p><form class="card" id="bizform" novalidate>' +
    f("f-nombre", "Nombre del negocio *", "ej. Pozolería Doña Mary", e.nombre) +
    '<label class="f" for="f-giro">Giro *</label><select class="in" id="f-giro">' + giroOpts + "</select>" +
    f("f-ciudad", "Ciudad", "ej. Teloloapan, Guerrero", e.ciudad) +
    f("f-publico", "¿A quién le vendes?", "ej. familias, trabajadores, estudiantes", e.publico) +
    f("f-producto", "Producto o servicio estrella", "ej. pozole verde, corte fade, afinación", e.producto, "(lo que más quieres vender)") +
    f("f-promo", "Promoción de esta semana", "ej. 2x1 en tostadas el jueves", e.promo, "(opcional, pero vende más)") +
    '<label class="f">Tono</label><div class="opts" id="tonos">' + tonos + "</div>" +
    '<label class="f">Redes donde publicas</label><div class="opts" id="redes">' + redes + "</div>" +
    f("f-locales", "Fechas o eventos locales", "ej. feria del pueblo 1–10 de marzo, fiesta patronal, partido del domingo", e.fechasLocales, "(opcional)", true) +
    '<div class="row" style="margin-top:16px"><button class="btn pri" type="submit" data-testid="save-biz">' + (b ? "Guardar cambios" : "✨ Crear mi semana") + '</button><a class="btn ghost" href="#/' + (b ? "semana" : "") + '">Cancelar</a>' + (b ? '<button type="button" class="btn ghost" data-act="delbiz" style="margin-left:auto;color:#C9363B">Eliminar</button>' : "") + "</div></form>";
}
function readForm(old) {
  var b = old || { id: uid(), creado: today() };
  b.nombre = $("#f-nombre").value.trim(); b.giro = $("#f-giro").value; b.ciudad = $("#f-ciudad").value.trim();
  b.publico = $("#f-publico").value.trim(); b.producto = $("#f-producto").value.trim(); b.promo = $("#f-promo").value.trim();
  b.fechasLocales = $("#f-locales").value.trim();
  var t = $("#tonos .on"); b.tono = t ? t.dataset.tono : "cercano";
  b.redes = $$("#redes .on").map(function (x) { return x.dataset.red; });
  return b;
}

/* ---------- SEMANA ---------- */
function weekOf(b, ws, create) {
  var m = S.semanas[b.id] || (S.semanas[b.id] = {});
  if (!m[ws] && create) { m[ws] = E.generateWeek(b, ws, 0, S.fechas); syncPub(b, m[ws]); save(); }
  return m[ws];
}
function syncPub(b, w) { var p = pubSet(b); w.days.forEach(function (d) { d.publicado = !!p[d.fecha]; }); }
function weekView() {
  var b = biz();
  if (!b) return '<div class="card empty"><div class="big">🗓️</div><h2>Primero agrega tu negocio</h2><a class="btn pri" href="#/nuevo">➕ Agregar negocio</a></div>';
  var w = weekOf(b, V.week, true); syncPub(b, w);
  var g = GIROS[b.giro] || GIROS.otro, done = w.days.filter(function (d) { return d.publicado; }).length, r = racha(b);
  S.best[b.id] = Math.max(S.best[b.id] || 0, r);
  var sel = S.negocios.length > 1 ? '<select class="in" id="bizsel" style="max-width:260px;min-height:38px;padding:6px 10px">' + S.negocios.map(function (x) { return '<option value="' + x.id + '"' + (x.id === b.id ? " selected" : "") + ">" + esc(x.nombre) + "</option>"; }).join("") + "</select>" : "";
  var h = '<div class="card"><div class="biz"><div class="ico">' + g.emoji + '</div><div class="info"><b data-testid="week-biz">' + esc(b.nombre) + '</b><span class="small muted">' + esc(g.label) + " · " + esc(b.ciudad) + '</span></div><a class="btn ghost sm" href="#/editar" data-testid="edit-biz">✏️ Editar</a></div>' + (sel ? '<div style="margin-top:10px">' + sel + "</div>" : "") +
    '<div class="weekbar" style="margin-top:12px"><button class="btn sm" data-act="prevw" aria-label="Semana anterior">◀</button><b data-testid="week-range">' + E.fmtDate(w.weekStart) + " – " + E.fmtDate(w.days[6].fecha) + '</b><button class="btn sm" data-act="nextw" aria-label="Semana siguiente">▶</button></div>' +
    '<div style="margin-top:12px" class="progress" aria-label="Avance de la semana"><i style="width:' + Math.round(done / 7 * 100) + '%"></i></div>' +
    '<div class="stats"><div class="stat"><b data-testid="done-count">' + done + '/7</b><span>publicados</span></div><div class="stat"><b class="streak" data-testid="streak">🔥 ' + r + '</b><span>días de racha</span></div><div class="stat"><b>🏆 ' + (S.best[b.id] || 0) + "</b><span>mejor racha</span></div></div>" +
    (done === 7 ? '<div class="banner" data-testid="week-complete">🏆 ¡Semana completa! Publicaste los 7 días. Así se construye una marca.</div>' : "") +
    '<div class="actions"><button class="btn coral sm" data-act="print" data-testid="print">🖨️ PDF / imprimir</button><button class="btn teal sm" data-act="share" data-testid="share">📤 Texto / WhatsApp</button><button class="btn sm" data-act="regenw" data-testid="regen-week">🎲 Regenerar semana</button></div></div>';
  if (w.eventos && w.eventos.length) h += '<div class="banner" data-testid="events-banner">📅 <b>Fechas cercanas:</b> ' + w.eventos.slice(0, 4).map(function (e) { return e.emoji + " " + esc(e.nombre) + " (" + E.fmtDate(e.fecha) + ")"; }).join(" · ") + "</div>";
  if (!b.promo) h += '<div class="banner">💡 No pusiste promoción de la semana. <a href="#/editar">Agrégala</a> y el viernes saldrá lista para vender.</div>';
  w.days.forEach(function (d, i) { h += dayCard(b, d, i); });
  h += footer();
  return h;
}
function dayCard(b, d, i) {
  var open = V.open === i, tab = V.tab[i] || (d.tipo === "Carrusel" ? "carrusel" : d.tipo === "Historias" ? "historias" : d.tipo === "Post" ? "copy" : "reel");
  var dd = d.fecha.split("-")[2];
  var h = '<article class="card day' + (open ? " open" : "") + (d.publicado ? " done" : "") + '" data-day="' + i + '" data-testid="day-' + i + '"><div class="hd" data-act="toggle" data-i="' + i + '"><div class="dnum"><small>' + d.dia.slice(0, 3) + "</small><b>" + (+dd) + '</b></div><div style="flex:1;min-width:0"><div class="row" style="gap:6px"><span class="chip ' + d.tipo + '">' + d.tipo + '</span><span class="small muted">' + d.emoji + " " + esc(d.pilar) + "</span>" + (d.publicado ? '<span class="chip" style="background:#DDF7F3;color:#0B7F74">✅ Publicado</span>' : "") + '</div><p class="hk">' + esc(d.gancho) + '</p><div class="obj">🎯 ' + esc(d.objetivo) + '</div></div><span class="caret">▾</span></div><div class="bd">';
  if (open) {
    var T = [["reel", "🎬 Guion Reel"], ["carrusel", "🖼️ Carrusel"], ["historias", "📱 Historias"], ["copy", "✍️ Copy"]];
    h += '<div class="tabs" role="tablist">' + T.map(function (t) { return '<button data-act="tab" data-i="' + i + '" data-tab="' + t[0] + '" class="' + (tab === t[0] ? "on" : "") + '" data-testid="tab-' + t[0] + '">' + t[1] + (t[1].indexOf(d.tipo) >= 0 ? " ★" : "") + "</button>"; }).join("") + "</div>";
    h += '<div class="sec" data-testid="sec-' + tab + '">' + secHtml(d, tab) + "</div>";
    if (d.notas && d.notas.length) h += '<ul class="notes">' + d.notas.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>";
    h += '<div class="actions"><button class="btn sm" data-act="copyday" data-i="' + i + '" data-testid="copy-day">📋 Copiar</button><button class="btn sun sm" data-act="ai" data-i="' + i + '" data-testid="ai-day">✨ Mejorar con IA</button><button class="btn sm" data-act="regend" data-i="' + i + '" data-testid="regen-day">🎲 Otra idea</button><button class="btn sm" data-act="edit" data-i="' + i + '" data-testid="edit-day">✏️ Editar</button><select class="in" data-act="tipo" data-i="' + i + '" aria-label="Cambiar formato" style="width:auto;min-height:36px;padding:4px 8px;font-size:14px">' + E.TIPOS.map(function (t) { return "<option" + (t === d.tipo ? " selected" : "") + ">" + t + "</option>"; }).join("") + "</select></div>";
    h += '<label class="pubtoggle"><input type="checkbox" data-act="pub" data-i="' + i + '" data-testid="pub-' + i + '"' + (d.publicado ? " checked" : "") + "> Ya lo publiqué ✅</label>";
  }
  return h + "</div></article>";
}
function secHtml(d, tab) {
  if (tab === "reel") return '<div class="small muted">Duración: ' + esc(d.reel.duracion) + " · Audio: " + esc(d.reel.audio) + "</div>" + d.reel.escenas.map(function (e) { return '<div class="scene"><span class="t">' + esc(e.seg) + "</span><div><b>" + esc(e.texto) + '</b><br><span class="small">🎥 ' + esc(e.toma) + "</span>" + (e.voz ? '<br><span class="small muted">🗣️ ' + esc(e.voz) + "</span>" : "") + "</div></div>"; }).join("") + '<p><b>CTA:</b> ' + esc(d.reel.cta) + "</p>";
  if (tab === "carrusel") return '<div class="slides">' + d.carrusel.map(function (s, k) { return '<div class="slide"><span class="n">' + (k + 1) + "/" + d.carrusel.length + "</span><b>" + esc(s.titulo) + "</b><p>" + esc(s.texto) + "</p></div>"; }).join("") + '</div><p class="small muted">Diséñalo en Canva gratis (formato 1080×1350) con tus colores y fotos reales.</p>';
  if (tab === "historias") return '<div class="stories">' + d.historias.map(function (s, k) { return '<div class="story"><span class="k">' + (k + 1) + " · " + esc(s.tipo) + "</span><span>" + esc(s.texto) + '</span><span class="s">' + esc(s.sticker) + "</span></div>"; }).join("") + "</div>";
  return '<div class="copy" data-testid="copy-text">' + esc(d.copy) + "</div>";
}

/* ---------- impresión ---------- */
function buildPrint() {
  var b = biz(); if (!b) return;
  var w = weekOf(b, V.week, true), g = GIROS[b.giro] || GIROS.otro;
  var h = '<div class="phead"><div><h1>Semana de contenido · ' + esc(b.nombre) + "</h1><div>" + esc(g.label) + " · " + esc(b.ciudad) + " · Del " + E.fmtDate(w.weekStart) + " al " + E.fmtDate(w.days[6].fecha) + "</div></div><div><b>Cubo Creativo</b></div></div>";
  w.days.forEach(function (d) {
    h += '<section class="pday"><h2><span class="chk"></span>' + d.dia + " " + E.fmtDate(d.fecha) + " · " + d.tipo + " · " + esc(d.pilar) + "</h2><p><b>Objetivo:</b> " + esc(d.objetivo) + "</p><p><b>Gancho:</b> " + esc(d.gancho) + "</p>";
    if (d.tipo === "Reel" || d.tipo === "Post") h += "<h3>Guion de Reel (" + esc(d.reel.duracion) + ")</h3><ol>" + d.reel.escenas.map(function (e) { return "<li><b>" + esc(e.seg) + ":</b> " + esc(e.toma) + " — <i>“" + esc(e.texto) + "”</i>" + (e.voz ? " · " + esc(e.voz) : "") + "</li>"; }).join("") + "</ol>";
    if (d.tipo === "Carrusel" || d.tipo === "Post") h += "<h3>Carrusel</h3><ol>" + d.carrusel.map(function (s) { return "<li><b>" + esc(s.titulo) + "</b> — " + esc(s.texto) + "</li>"; }).join("") + "</ol>";
    h += "<h3>Historias</h3><ol>" + d.historias.map(function (s) { return "<li>[" + esc(s.tipo) + "] " + esc(s.texto) + " · <i>" + esc(s.sticker) + "</i></li>"; }).join("") + "</ol>";
    h += '<h3>Copy</h3><div class="copy" style="white-space:pre-wrap">' + esc(d.copy) + "</div></section>";
  });
  h += '<p style="font-size:9pt;color:#555">Hecho con Mi Semana de Contenido · Cubo Creativo</p>';
  $("#print").innerHTML = h;
}
window.addEventListener("beforeprint", buildPrint);

/* ---------- compartir ---------- */
function shareModal() {
  var b = biz(), w = weekOf(b, V.week, true);
  var full = E.weekText(b, w, true), resumen = E.weekText(b, w, false);
  modal('<h2>📤 Compartir la semana</h2><p class="muted small">Mándala a quien te ayuda a grabar o diseñar, o guárdala en tus notas.</p><div class="grid2">' +
    '<button class="btn pri" data-m="copyfull" data-testid="copy-week">📋 Copiar semana completa</button>' +
    '<a class="btn teal" target="_blank" rel="noopener" data-testid="wa-week" href="https://wa.me/?text=' + encodeURIComponent(resumen) + '">💬 Enviar resumen por WhatsApp</a>' +
    '<button class="btn" data-m="txt" data-testid="txt-week">⬇️ Descargar .txt</button>' +
    (navigator.share ? '<button class="btn" data-m="native">📲 Compartir…</button>' : "") +
    '</div><h3>Vista previa del resumen</h3><pre class="sec" style="white-space:pre-wrap;font-family:inherit;font-size:13px;max-height:240px;overflow:auto" data-testid="share-preview">' + esc(resumen) + '</pre><button class="btn ghost wide" data-m="close">Cerrar</button>', function (act) {
    if (act === "copyfull") copy(full, "Semana completa copiada 📋");
    if (act === "txt") download("semana-" + slug(b.nombre) + "-" + w.weekStart + ".txt", full);
    if (act === "native") navigator.share({ title: "Semana de contenido · " + b.nombre, text: full }).catch(function () {});
  });
}
function modal(html, onAct) {
  var m = document.createElement("div"); m.className = "modal"; m.innerHTML = '<div class="box" role="dialog" aria-modal="true">' + html + "</div>";
  m.addEventListener("click", function (e) { if (e.target === m) m.remove(); var t = e.target.closest("[data-m]"); if (!t) return; var a = t.dataset.m; if (a === "close") { m.remove(); return; } if (onAct && onAct(a, m) === "close") m.remove(); });
  document.body.appendChild(m); return m;
}
function editModal(i) {
  var b = biz(), w = weekOf(b, V.week, true), d = w.days[i];
  var reel = d.reel.escenas.map(function (e) { return [e.seg, e.toma, e.texto, e.voz].join(" | "); }).join("\n");
  var car = d.carrusel.map(function (s) { return s.titulo + " — " + s.texto; }).join("\n");
  var his = d.historias.map(function (s) { return s.tipo + " | " + s.texto + " | " + s.sticker; }).join("\n");
  function ta(id, l, v, rows) { return '<label class="f" for="' + id + '">' + l + '</label><textarea class="in" id="' + id + '" rows="' + (rows || 3) + '">' + esc(v) + "</textarea>"; }
  modal("<h2>✏️ Editar " + d.dia + "</h2>" + ta("e-gancho", "Gancho", d.gancho, 2) + ta("e-objetivo", "Objetivo", d.objetivo, 2) + ta("e-reel", "Guion de Reel <small>(una escena por línea: tiempo | toma | texto | voz)</small>", reel, 5) + ta("e-car", "Carrusel <small>(un slide por línea: título — texto)</small>", car, 5) + ta("e-his", "Historias <small>(una por línea: tipo | texto | sticker)</small>", his, 4) + ta("e-copy", "Copy", d.copy, 7) +
    '<div class="row" style="margin-top:12px"><button class="btn pri" data-m="save" data-testid="save-day">Guardar</button><button class="btn ghost" data-m="close">Cancelar</button></div>', function (a, m) {
    if (a !== "save") return;
    d.gancho = $("#e-gancho", m).value.trim(); d.objetivo = $("#e-objetivo", m).value.trim(); d.copy = $("#e-copy", m).value;
    d.reel.escenas = lines($("#e-reel", m).value).map(function (l) { var p = l.split("|").map(function (x) { return x.trim(); }); return { seg: p[0] || "", toma: p[1] || "", texto: p[2] || "", voz: p[3] || "" }; });
    d.carrusel = lines($("#e-car", m).value).map(function (l) { var p = l.split(" — "); return { titulo: p[0].trim(), texto: (p.slice(1).join(" — ") || "").trim() }; });
    d.historias = lines($("#e-his", m).value).map(function (l) { var p = l.split("|").map(function (x) { return x.trim(); }); return { tipo: p[0] || "Foto", texto: p[1] || "", sticker: p[2] || "" }; });
    d.editado = true; save(); rerender(); toast("Cambios guardados ✅"); return "close";
  });
}
function lines(s) { return s.split("\n").map(function (x) { return x.trim(); }).filter(Boolean); }

/* ---------- PLANTILLAS IA ---------- */
function skillsView() {
  var b = S.negocios.filter(function (x) { return x.id === V.skillBiz; })[0] || biz();
  var sel = '<select class="in" id="skbiz">' + (S.negocios.length ? S.negocios.map(function (x) { return '<option value="' + x.id + '"' + (b && x.id === b.id ? " selected" : "") + ">" + esc(x.nombre) + "</option>"; }).join("") : '<option value="">(sin negocio — se usarán [corchetes])</option>') + "</select>";
  var h = '<h1>🤖 Plantillas de IA de Cubo Creativo</h1><p class="muted">10 instrucciones probadas para <b>ChatGPT, Gemini o Claude (versión gratis)</b>. Se llenan solas con los datos de tu negocio: copia, pega y ajusta.</p><div class="card"><label class="f" for="skbiz">Negocio</label>' + sel + '<div class="row small" style="margin-top:10px">Abrir: <a href="https://chatgpt.com/" target="_blank" rel="noopener">ChatGPT</a> · <a href="https://gemini.google.com/app" target="_blank" rel="noopener">Gemini</a> · <a href="https://claude.ai/new" target="_blank" rel="noopener">Claude</a></div></div>';
  Skills.SKILLS.forEach(function (s) {
    var vals = V.skillVals[s.id] || {};
    h += '<div class="card skill" data-skill="' + s.id + '" data-testid="skill-' + s.id + '"><div class="hd"><div class="em">' + s.emoji + '</div><div><b>' + s.n + ". " + esc(s.nombre) + '</b><div class="small muted">' + esc(s.para) + "</div></div></div>" +
      s.campos.map(function (c) { return '<label class="f">' + esc(c.label) + '</label><input class="in" data-sk="' + s.id + '" data-k="' + c.k + '" placeholder="' + esc(c.ph) + '" value="' + esc(vals[c.k] || "") + '">'; }).join("") +
      '<div class="actions"><button class="btn sun sm" data-act="skcopy" data-id="' + s.id + '" data-testid="skcopy-' + s.id + '">📋 Copiar prompt</button><button class="btn ghost sm" data-act="skshow" data-id="' + s.id + '">👁️ Ver</button></div><pre></pre></div>';
  });
  return h + footer();
}
function skillPrompt(id) {
  var s = Skills.SKILLS.filter(function (x) { return x.id === id; })[0];
  var b = S.negocios.filter(function (x) { return x.id === V.skillBiz; })[0] || biz();
  var block = b ? E.bizBlock(b) : "- Negocio: [nombre]\n- Giro: [giro]\n- Ciudad: [ciudad]\n- Público: [público]\n- Producto/servicio estrella: [producto]\n- Promoción de la semana: [promoción]\n- Tono: [tono]";
  return s.build(block, V.skillVals[id] || {});
}

/* ---------- FECHAS ---------- */
var MES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
function fechasView() {
  var now = new Date(); if (!V.cal) V.cal = { y: now.getFullYear(), m: now.getMonth() };
  var y = V.cal.y, m = V.cal.m, evs = Fx.eventsForYear(y, S.fechas), byDay = {};
  evs.forEach(function (e) { (byDay[e.fecha] = byDay[e.fecha] || []).push(e); });
  var first = new Date(y, m, 1), off = (first.getDay() + 6) % 7, start = Fx.addDays(first, -off), t = today();
  var cells = ["L", "M", "M", "J", "V", "S", "D"].map(function (x) { return '<div class="h">' + x + "</div>"; }).join("");
  for (var k = 0; k < 42; k++) { var d = Fx.addDays(start, k), s = Fx.iso(d), es = byDay[s] || []; if (k >= 35 && d.getMonth() !== m) break; cells += '<div class="c' + (d.getMonth() !== m ? " out" : "") + (s === t ? " today" : "") + (es.length ? (es.some(function (e) { return e.tipo === "local"; }) ? " loc" : " has") : "") + '" title="' + esc(es.map(function (e) { return e.nombre; }).join(", ")) + '">' + d.getDate() + es.slice(0, 2).map(function (e) { return '<span class="e">' + e.emoji + "</span>"; }).join("") + "</div>"; }
  var monthEv = evs.filter(function (e) { return +e.fecha.slice(5, 7) === m + 1; });
  var b = biz(), city = b && b.ciudad ? b.ciudad.split(",")[0] : (CFG.ciudadBase || "mi ciudad").split(",")[0];
  var h = '<h1>📅 Fechas que venden</h1><p class="muted">Fechas comerciales de México y las de tu ciudad. La app las usa para tu sábado de comunidad y tus promos.</p><div class="card"><div class="weekbar"><button class="btn sm" data-act="prevm" aria-label="Mes anterior">◀</button><h2 style="margin:0" data-testid="cal-title">' + MES[m] + " " + y + '</h2><button class="btn sm" data-act="nextm" aria-label="Mes siguiente">▶</button></div><div class="cal" style="margin-top:10px">' + cells + '</div><ul class="evlist small" data-testid="month-events">' + (monthEv.length ? monthEv.map(function (e) { return "<li><b>" + e.emoji + " " + (+e.fecha.slice(8)) + " · " + esc(e.nombre) + "</b>" + (e.tipo === "local" ? ' <span class="chip">local</span> <button class="btn ghost sm" data-act="delev" data-id="' + e.id + '">Quitar</button>' : "") + '<br><span class="muted">' + esc(e.idea) + "</span></li>"; }).join("") : "<li class=muted>Sin fechas este mes: buen momento para una promo propia.</li>") + "</ul></div>";
  h += '<form class="card" id="evform"><h3>➕ Agrega una fecha local</h3><p class="small muted">La feria de tu ciudad, la fiesta patronal, el aniversario de tu negocio… (edítala cada año si cambia).</p><label class="f" for="ev-nombre">Nombre</label><input class="in" id="ev-nombre" value="' + esc("Feria de " + city) + '"><label class="f" for="ev-fecha">Fecha</label><input class="in" id="ev-fecha" type="date"><label class="f" for="ev-idea">Idea de contenido <small>(opcional)</small></label><input class="in" id="ev-idea" placeholder="ej. horario especial y promo para visitantes"><label class="small" style="display:flex;gap:8px;align-items:center;margin-top:10px"><input type="checkbox" id="ev-anual" checked> Se repite cada año</label><div style="margin-top:12px"><button class="btn pri" type="submit" data-testid="add-event">Agregar fecha</button></div></form>';
  if (S.fechas.length) h += '<div class="card"><h3>Mis fechas locales</h3><ul class="evlist small">' + S.fechas.map(function (f) { return "<li>📍 <b>" + esc(f.nombre) + "</b> · " + esc(f.fecha) + (f.anual ? " (cada año)" : "") + ' <button class="btn ghost sm" data-act="delev" data-id="' + f.id + '">Quitar</button></li>'; }).join("") + "</ul></div>";
  return h + '<p class="small muted">Las fechas marcadas como “aprox.” (Buen Fin, regreso a clases) cambian cada año: confirma la fecha oficial.</p>' + footer();
}

/* ---------- eventos ---------- */
function bind(base) {
  var app = $("#app");
  app.onclick = function (e) {
    var t = e.target.closest("[data-act]"); if (!t || t.tagName === "SELECT" || (t.tagName === "INPUT")) return;
    var a = t.dataset.act, i = +t.dataset.i, b = biz();
    if (a === "open") { S.activo = t.dataset.id; save(); go("#/semana"); }
    else if (a === "toggle") { V.open = V.open === i ? -1 : i; rerender(); if (V.open === i) { var el = $('[data-day="' + i + '"]'); if (el && el.scrollIntoView) el.scrollIntoView({ block: "start" }); } }
    else if (a === "tab") { V.tab[i] = t.dataset.tab; rerender(); }
    else if (a === "prevw" || a === "nextw") { V.week = Fx.iso(Fx.addDays(Fx.parse(V.week), a === "prevw" ? -7 : 7)); V.open = -1; rerender(); }
    else if (a === "regenw") { if (!confirm("¿Generar una semana nueva? Se reemplazan las ideas (y tus ediciones) de esta semana.")) return; var old = weekOf(b, V.week, true); var nw = E.generateWeek(b, V.week, (old.regen || 0) + 1, S.fechas); S.semanas[b.id][V.week] = nw; syncPub(b, nw); save(); rerender(); toast("Semana nueva lista 🎲"); }
    else if (a === "regend") { var w = weekOf(b, V.week, true), d = w.days[i]; var nd = E.regenerateDay(b, V.week, i, (d.variant || 0) + 1, S.fechas); nd.publicado = d.publicado; w.days[i] = nd; save(); rerender(); toast("Nueva idea para el " + nd.dia + " 🎲"); }
    else if (a === "copyday") { var w2 = weekOf(b, V.week, true); copy(E.dayText(w2.days[i], "all")); }
    else if (a === "ai") { var w3 = weekOf(b, V.week, true); copy(E.dayPrompt(b, w3.days[i]), "Prompt copiado ✨ Pégalo en ChatGPT, Gemini o Claude"); }
    else if (a === "edit") editModal(i);
    else if (a === "print") { buildPrint(); setTimeout(function () { window.print(); }, 50); }
    else if (a === "share") shareModal();
    else if (a === "delbiz") { if (!confirm("¿Eliminar " + b.nombre + " y sus semanas guardadas?")) return; S.negocios = S.negocios.filter(function (x) { return x.id !== b.id; }); delete S.semanas[b.id]; delete S.pub[b.id]; S.activo = S.negocios[0] ? S.negocios[0].id : null; save(); go("#/"); }
    else if (a === "skcopy") { copy(skillPrompt(t.dataset.id), "Prompt copiado ✨ Pégalo en tu IA favorita"); }
    else if (a === "skshow") { var c = t.closest(".skill"); c.classList.toggle("show"); $("pre", c).textContent = skillPrompt(t.dataset.id); }
    else if (a === "prevm" || a === "nextm") { var mm = V.cal.m + (a === "prevm" ? -1 : 1); V.cal = { y: V.cal.y + Math.floor(mm / 12), m: (mm + 12) % 12 }; rerender(); }
    else if (a === "delev") { S.fechas = S.fechas.filter(function (f) { return f.id !== t.dataset.id; }); save(); rerender(); }
  };
  app.onchange = function (e) {
    var t = e.target, b = biz();
    if (t.dataset.act === "pub") {
      var w = weekOf(b, V.week, true), d = w.days[+t.dataset.i], p = pubSet(b);
      d.publicado = t.checked; if (t.checked) p[d.fecha] = true; else delete p[d.fecha];
      var r = racha(b); S.best[b.id] = Math.max(S.best[b.id] || 0, r); save();
      var n = w.days.filter(function (x) { return x.publicado; }).length; rerender();
      toast(t.checked ? (n === 7 ? "🏆 ¡Semana completa!" : "✅ ¡Bien! " + n + "/7 esta semana · racha 🔥 " + r) : "Marcado como pendiente");
    } else if (t.dataset.act === "tipo") { var w2 = weekOf(b, V.week, true), d2 = w2.days[+t.dataset.i]; d2.tipo = t.value; V.tab[+t.dataset.i] = undefined; save(); rerender(); }
    else if (t.id === "bizsel") { S.activo = t.value; save(); V.open = -1; rerender(); }
    else if (t.id === "skbiz") { V.skillBiz = t.value; $$(".skill.show").forEach(function (c) { $("pre", c).textContent = skillPrompt(c.dataset.skill); }); }
  };
  app.oninput = function (e) { var t = e.target; if (t.dataset.sk) { (V.skillVals[t.dataset.sk] = V.skillVals[t.dataset.sk] || {})[t.dataset.k] = t.value; var c = t.closest(".skill"); if (c.classList.contains("show")) $("pre", c).textContent = skillPrompt(t.dataset.sk); } };
  var f = $("#bizform");
  if (f) {
    $$("#tonos .opt").forEach(function (o) { o.onclick = function () { $$("#tonos .opt").forEach(function (x) { x.classList.remove("on"); }); o.classList.add("on"); }; });
    $$("#redes .opt").forEach(function (o) { o.onclick = function () { o.classList.toggle("on"); }; });
    f.onsubmit = function (e) {
      e.preventDefault();
      var editing = base === "#/editar" ? biz() : null;
      if (!$("#f-nombre").value.trim()) { toast("Escribe el nombre del negocio"); $("#f-nombre").focus(); return; }
      var b = readForm(editing);
      if (!editing) S.negocios.push(b);
      S.activo = b.id;
      // al crear/editar se regenera la semana actual (las ediciones manuales se reemplazan)
      if (S.semanas[b.id]) delete S.semanas[b.id][V.week];
      save(); V.open = 0; go("#/semana"); toast(editing ? "Negocio actualizado y semana regenerada ✅" : "¡Tu semana está lista! 🎉");
    };
  }
  var ef = $("#evform");
  if (ef) ef.onsubmit = function (e) {
    e.preventDefault(); var n = $("#ev-nombre").value.trim(), d = $("#ev-fecha").value;
    if (!n || !d) { toast("Escribe nombre y fecha"); return; }
    S.fechas.push({ id: uid(), nombre: n, fecha: d, anual: $("#ev-anual").checked, idea: $("#ev-idea").value.trim() });
    var p = d.split("-"); V.cal = { y: +p[0], m: +p[1] - 1 }; save(); rerender(); toast("Fecha agregada 📍");
  };
}
window.CS = { state: function () { return S; }, view: V, buildPrint: buildPrint };
route();
if ("serviceWorker" in navigator && /^https?:/.test(location.protocol)) navigator.serviceWorker.register("sw.js").catch(function () {});
})();
