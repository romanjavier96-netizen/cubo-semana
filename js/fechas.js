/* Calendario de fechas comerciales de México + fechas locales editables */
(function (G) {
function pad(n) { return (n < 10 ? "0" : "") + n; }
function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
function parse(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
function addDays(d, n) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; }
function nthWeekday(y, m, wd, n) { var d = new Date(y, m, 1), c = 0; while (true) { if (d.getDay() === wd && ++c === n) return d; d.setDate(d.getDate() + 1); } }
function lastWeekday(y, m, wd) { var d = new Date(y, m + 1, 0); while (d.getDay() !== wd) d.setDate(d.getDate() - 1); return d; }
function easter(y) { var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1; return new Date(y, mo - 1, da); }
function fixed(y, m, d) { return new Date(y, m - 1, d); }
function baseEvents(y) {
  var E = [];
  function add(d, nombre, emoji, idea, extra) { var o = { fecha: iso(d), nombre: nombre, emoji: emoji, idea: idea, tipo: "nacional" }; if (extra) for (var k in extra) o[k] = extra[k]; E.push(o); }
  add(fixed(y, 1, 1), "Año Nuevo", "🎆", "Agradece a tus clientes por el año y presenta tu primera promo del año.");
  add(fixed(y, 1, 6), "Día de Reyes", "👑", "Rosca, regalos y 'lo que te trajeron los Reyes': promo para niños y familias.");
  add(nthWeekday(y, 1, 1, 1), "Constitución (puente)", "📜", "Aprovecha el fin de semana largo: horario especial o promo de puente.");
  add(fixed(y, 2, 2), "Día de la Candelaria", "🫔", "Tamales y antojos; a quien le salió el muñeco, ¡que invite!");
  add(fixed(y, 2, 14), "Día del Amor y la Amistad", "💘", "Paquetes para pareja o amigos, dinámicas de etiquetar a alguien.");
  add(fixed(y, 3, 8), "Día Internacional de la Mujer", "💜", "Reconoce a las mujeres de tu equipo o clientas; evita promos que trivialicen la fecha.");
  var e = easter(y);
  add(addDays(e, -3), "Jueves Santo", "✝️", "Semana Santa: horarios especiales, opciones de vigilia o vacaciones.");
  add(addDays(e, -2), "Viernes Santo", "🐟", "Platillos de vigilia, horario de vacaciones, visitantes que llegan a la ciudad.");
  add(fixed(y, 4, 30), "Día del Niño", "🧸", "Promo para niños, concurso de dibujo o foto, regalos.");
  add(fixed(y, 5, 10), "Día de las Madres", "💐", "La fecha más fuerte de la primavera: paquetes, apartados anticipados y testimonios de mamás.");
  add(fixed(y, 5, 15), "Día del Maestro", "🍎", "Detalles para maestros, descuentos al personal docente.");
  add(fixed(y, 5, 23), "Día del Estudiante", "🎒", "Promo con credencial de estudiante.");
  add(nthWeekday(y, 5, 0, 3), "Día del Padre", "👔", "Paquetes para papá, 'mi papá siempre pide…', dinámicas con fotos.");
  add(lastWeekday(y, 7, 1), "Regreso a clases (aprox.)", "🏫", "Confirma la fecha en el calendario SEP. Útiles, uniformes, cortes, horarios escolares.", { aprox: true });
  add(fixed(y, 9, 15), "Noche Mexicana / Grito", "🇲🇽", "Antojitos, decoración tricolor, horario de la noche del Grito.");
  add(fixed(y, 9, 16), "Día de la Independencia", "🎉", "Fiestas patrias: promo tricolor, desfile, orgullo local.");
  add(fixed(y, 10, 31), "Halloween", "🎃", "Disfraces, dinámica de fotos, promo para niños.");
  add(fixed(y, 11, 1), "Día de Muertos (Todos Santos)", "💀", "Ofrenda en tu negocio, pan de muerto, tradición local. Muy compartible.");
  add(fixed(y, 11, 2), "Día de Muertos (Fieles Difuntos)", "🕯️", "Muestra tu ofrenda y cuenta su historia; invita a compartir la suya.");
  var rev = nthWeekday(y, 10, 1, 3), bf = addDays(rev, -3);
  add(bf, "Inicia El Buen Fin (aprox.)", "🛍️", "Confirma fechas oficiales. Ofertas reales y claras, con vigencia y existencias.", { aprox: true });
  add(rev, "Revolución (puente) / cierra Buen Fin", "🏇", "Último día de ofertas: urgencia con fecha límite real.");
  add(fixed(y, 12, 12), "Día de la Virgen de Guadalupe", "🌹", "Felicita a las Lupitas y Lupes; detalle o descuento para quien se llame Guadalupe.");
  add(fixed(y, 12, 16), "Inician las posadas", "🪅", "Paquetes para posadas, piñatas, aguinaldo, pedidos grandes.");
  add(fixed(y, 12, 24), "Nochebuena", "🎄", "Encargos con anticipación, horario especial, regalos de último minuto.");
  add(fixed(y, 12, 25), "Navidad", "🎁", "Agradece a tus clientes; muestra a tu equipo deseando felices fiestas.");
  add(fixed(y, 12, 31), "Fin de año", "🥂", "Resumen del año, agradecimiento y adelanto de lo que viene.");
  return E;
}
function customEvents(y, custom) {
  var out = [];
  (custom || []).forEach(function (c) {
    if (!c || !c.fecha) return;
    var f = c.fecha;
    if (f.length === 5) f = y + "-" + f; else if (c.anual) f = y + f.slice(4); else if (+f.slice(0, 4) !== y) return;
    out.push({ fecha: f, nombre: c.nombre, emoji: c.emoji || "📍", idea: c.idea || "Fecha local: súmate con una publicación, promo o felicitación.", tipo: "local", id: c.id });
  });
  return out;
}
function eventsForYear(y, custom) { return baseEvents(y).concat(customEvents(y, custom)).sort(function (a, b) { return a.fecha < b.fecha ? -1 : a.fecha > b.fecha ? 1 : 0; }); }
function eventsBetween(start, end, custom) {
  var s = typeof start === "string" ? start : iso(start), e = typeof end === "string" ? end : iso(end);
  var ys = +s.slice(0, 4), ye = +e.slice(0, 4), all = [];
  for (var y = ys; y <= ye; y++) all = all.concat(eventsForYear(y, custom));
  return all.filter(function (x) { return x.fecha >= s && x.fecha <= e; });
}
G.Fechas = { iso: iso, parse: parse, addDays: addDays, eventsForYear: eventsForYear, eventsBetween: eventsBetween, easter: easter };
})(typeof window !== "undefined" ? window : globalThis);
