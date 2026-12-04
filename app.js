/* ===========================================================
   Acta de evaluación — Regular 3, Herramientas Digitales 3
   =========================================================== */
(function () {
  "use strict";

  var CRITERIOS = [
    "Sitio en GitHub", "Video", "Animación SVG", "Seis textos",
    "Imágenes", "Antes/después", "Exposición"
  ];

  var GRUPOS = {
    "Open Mic": {
      tema: "Medio digital de cultura y espectáculos",
      notas: [6.8, 1.0, 7.0, 7.0, 6.8, 6.8, 6.5],
      fund: [
        "Publicado y funcionando como one page, navegación clara y contenido bien ordenado.",
        "El sitio no incluye video. Criterio no cumplido.",
        "Animación de portada de nivel destacado, instala la idea de un espacio digital que cobra vida.",
        "Seis reportajes completos: Easykid, Eladio Carrión, Ariana Grande, Primavera Fauna 2026, Dominga López y cartelera de cine.",
        "Cada reportaje con imágenes pertinentes.",
        "Comparador de Dominga López bien logrado.",
        "Dentro del tiempo, cubrió el sitio completo."
      ]
    },
    "Pookie Store": {
      tema: "Tienda de álbumes de K-pop",
      notas: [7.0, 7.0, 6.9, 6.8, 7.0, 7.0, 6.8],
      fund: [
        "Muy completo, identidad de marca clara, sección Nosotros con misión, visión y valores.",
        "Tutorial de cómo agregar al carrito, bien realizado y con el paso a paso completo.",
        "Varias animaciones, bien resueltas y coherentes con el tono de tienda.",
        "Novedades, fichas de álbum con pistas, fotos y tarjetas, envío gratis y Nosotros.",
        "Imágenes de producto que explican qué trae cada álbum.",
        "Presente y correctamente integrado.",
        "Ordenada, dentro del tiempo y cubriendo todo el sitio."
      ]
    },
    "Misceláneo Entretención": {
      tema: "Películas, videojuegos y recitales",
      notas: [6.8, 6.8, 6.8, 7.0, 6.8, 6.8, 6.5],
      fund: [
        "Portada en collage de portadas cuadradas, cada sección con tratamiento visual propio.",
        "Incorporado al sitio y cumple lo pedido.",
        "Presente, bien resuelta y coherente con el diseño.",
        "Lollapalooza, Respira, Colo Colo, GTA, James Bond y Los Juegos del Hambre, con contenido actualizado.",
        "Cada tema con sus propios datos e imágenes.",
        "Presente y funcionando.",
        "Dentro del tiempo, con el sitio cubierto."
      ]
    },
    "Libros para tu Kindle": {
      tema: "Biblioteca de novelas en EPUB",
      notas: [6.8, 7.0, 6.8, 7.0, 6.8, 1.0, 6.5],
      fund: [
        "Publicado y con descarga real de los archivos EPUB.",
        "Tutorial paso a paso para pasar un archivo al Kindle, con función práctica real.",
        "Presente y bien integrada al sitio.",
        "Seis novelas, cada una con descripción, autor y año de publicación.",
        "Portada por cada novela.",
        "El sitio no incluye el comparador. Criterio no cumplido.",
        "Dentro del tiempo, con el sitio cubierto."
      ]
    },
    "Vuela Alto": {
      tema: "Venta y limpieza de bongs",
      notas: [6.5, 7.0, 6.8, 6.8, 6.0, 6.8, 6.5],
      fund: [
        "Publicado y funcionando, con el giro de grow shop a compraventa resuelto con coherencia.",
        "Dos videos. El segundo está muy bien logrado y supera lo pedido.",
        "Presente y bien integrada al sitio.",
        "Los seis bongs, cada uno con su texto.",
        "Todas tomadas de Freepik. Cumplen, pero sin material propio ni intervenido.",
        "Incluido y funcionando.",
        "Dentro del tiempo, con el sitio cubierto."
      ]
    },
    "Tini Stoessel": {
      tema: "Sitio dedicado a la cantante",
      notas: [6.8, 6.8, 6.8, 6.8, 6.8, 7.0, 5.5],
      fund: [
        "Publicado y funcionando correctamente.",
        "Incorporado al sitio.",
        "Cupido en movimiento, bien resuelto y acorde al tono del sitio.",
        "Los textos solicitados están completos.",
        "Cargan adecuadamente y acompañan cada texto.",
        "Muy bien logrado.",
        "Falta de coordinación durante la presentación y pérdida de ritmo en una de las partes. Reparto desparejo entre integrantes."
      ]
    },
    "Adaptación al cine": {
      tema: "Película y sus actores frente a los originales",
      notas: [7.0, 7.0, 7.0, 7.0, 7.0, 7.0, 6.8],
      fund: [
        "Ejecución muy cuidada. Incluye un segmento interactivo con conceptos que excede lo pedido.",
        "Se ve muy bien y está bien integrado.",
        "Fondo tipo campo, de lo mejor logrado del curso.",
        "Completos y bien trabajados.",
        "Comparación entre actores de esta versión y los originales, con animación de transición por bloque.",
        "Bien logrado.",
        "Clara, dentro del tiempo y con el sitio cubierto."
      ]
    },
    "CR7": {
      tema: "Línea de tiempo de Cristiano Ronaldo",
      notas: [7.0, 6.8, 7.0, 7.0, 7.0, 7.0, 6.8],
      fund: [
        "La línea de tiempo ordena el contenido y da una lógica de lectura clara.",
        "Incorporado al sitio.",
        "CR7 con el balón, bien resuelta y coherente con el tema.",
        "Todos presentes, con sus descripciones.",
        "Cada hito de la línea de tiempo con su fotografía.",
        "Integrado dentro de la línea de tiempo, no como bloque aparte.",
        "Clara, dentro del tiempo y con el sitio cubierto."
      ]
    },
    "Festival de Viña": {
      tema: "Historia y presente del Festival",
      notas: [7.0, 6.8, 7.0, 7.0, 6.8, 7.0, 6.8],
      fund: [
        "Portada atractiva y estructura que cubre bien el tema.",
        "Incorporado al sitio.",
        "Público frente al escenario, conecta de inmediato con el tema.",
        "La competencia, el Monstruo, el humor, los animadores y la evolución del premio desde la Lira de Oro hasta la Gaviota.",
        "Acompañan cada texto y sostienen el relato histórico.",
        "Escenarios antiguos frente al actual, elección muy pertinente al tema.",
        "Clara, dentro del tiempo y con el sitio cubierto."
      ]
    },
    "Panda Rojo": {
      tema: "Hábitat y peligro de extinción",
      notas: [6.8, 3.5, 6.8, 6.5, 6.8, 6.8, 6.5],
      fund: [
        "Publicado y bien estructurado, con header y footer resueltos.",
        "Dura 28 segundos y no alcanza el mínimo de 30 que fija la rúbrica.",
        "Ilustración vectorial del panda rojo, bien trabajada.",
        "Pelaje, esperanza de vida, hábitat y alimentación. Correctos, aunque algunos bloques quedaron breves.",
        "Varias imágenes que ayudan a entender al animal.",
        "Bosques con y sin cobertura, bien elegido para el tema de la extinción.",
        "Dentro del tiempo, con el sitio cubierto."
      ]
    }
  };

  /* Estudiantes: nombre, grupo, clases asistidas, total, ajuste de participación */
  var ALUMNOS = {
    martes: [
      ["Águila Vidal, María Ignacia", "Festival de Viña", 9, 14],
      ["Améstica Bravo, Flavio Alejandro", "Vuela Alto", 11, 14],
      ["Ancapán Maripán, Nataly Valentina", "Pookie Store", 12, 14],
      ["Boza Navarro, Millaray Antonia", "Libros para tu Kindle", 12, 14],
      ["Canihuante Díaz, Consuelo María Victoria", "Misceláneo Entretención", 12, 14],
      ["Cares Domange, Catalina Isidora", "Festival de Viña", 9, 14],
      ["Doggenweiler Miranda, Tomás Eduardo", "Vuela Alto", 12, 14],
      ["Ferrada Cifuentes, Maitte Vaitiare", "Misceláneo Entretención", 11, 14],
      ["Gómez Cruces, Fabián Alejandro", "Misceláneo Entretención", 13, 14],
      ["González Aguilera, Ailin Millaray", "Libros para tu Kindle", 14, 14],
      ["González Fernández, Sebastián Matías", "Pookie Store", 12, 14],
      ["González Pavez, Maximiliano Alonso", "Pookie Store", 12, 14],
      ["González Villar, Alondra Antonia", "Misceláneo Entretención", 11, 14],
      ["Matus Solís, Carola Francisca", "Pookie Store", 14, 14],
      ["Muñoz Rojas, Catalina Antonia", "Open Mic", 11, 14],
      ["Muñoz Salgado, Millaray Anaquena", "Open Mic", 11, 14],
      ["Ojeda Miranda, María José Belén", "Pookie Store", 10, 14],
      ["Olguín Lagos, Luciano André", "Vuela Alto", 7, 14],
      ["Pacheco Díaz, Lucía Viktoria", "Misceláneo Entretención", 10, 14],
      ["Reyes Sánchez, Nayadeth Andrea", "Misceláneo Entretención", 13, 14],
      ["Salazar Cabrera, Nayeli Alejandra", "Open Mic", 11, 14],
      ["Sepúlveda Gómez, Bryan Tomás", "Misceláneo Entretención", 8, 14],
      ["Valenzuela Ibarra, Tomás Vicente", "Open Mic", 11, 14],
      ["Vera Frías, Freddy Emanuelle", "Misceláneo Entretención", 10, 14]
    ],
    viernes: [
      ["Acosta Chacoff, Camila Anaís", "CR7", 13, 15],
      ["Alegría Hormazábal, Krishna Carolan", "Tini Stoessel", 11, 15],
      ["Cáceres Lagos, Ammy Deianeira", "Adaptación al cine", 15, 15],
      ["Carrizo Silva, Renato Agustín", "Festival de Viña", 15, 15],
      ["Chacón Rojas, Ignacia Antonia", "Panda Rojo", 15, 15],
      ["Flores Rodríguez, Sebastián Jesús", "Festival de Viña", 10, 15],
      ["Guajardo Garrido, Macarena Giglia", "Festival de Viña", 11, 15],
      ["Lizana Pirquilaf, Benjamín Nicolás", "Tini Stoessel", 12, 15],
      ["Martínez Gómez, Benjamín Octavio", "CR7", 12, 15],
      ["Muñoz Ibáñez, Herser Alfredo", "Festival de Viña", 13, 15],
      ["Olave Mora, Nicolás Alfonso", "Festival de Viña", 15, 15],
      ["Osorio Jofré, Florencia Ignacia", "CR7", 14, 15],
      ["Pailahueque Torres, Dafne Noemí", "Adaptación al cine", 11, 15],
      ["Pardo Bruna, Daniela Fernanda", "Adaptación al cine", 11, 15],
      ["Pavez Silva, Evian Jesús", "CR7", 13, 15],
      ["Peña Sánchez, Noelia Anastasia", "Adaptación al cine", 13, 15],
      ["Romero Muñoz, Sergio Nicolás", "Adaptación al cine", 13, 15],
      ["Sforzini Vera, Rocío Antonella", "Tini Stoessel", 15, 15, 6.5],
      ["Silva Pontigo, Sofía Antonia", "Panda Rojo", 15, 15]
    ]
  };

  var PESO_T = 0.6, PESO_P = 0.4;

  function r1(x) { return Math.round(x * 10) / 10; }
  function fmt(x) { return r1(x).toFixed(1).replace(".", ","); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function sinTildes(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }

  function notaTrabajo(nombreGrupo) {
    var n = GRUPOS[nombreGrupo].notas;
    return r1(n.reduce(function (a, b) { return a + b; }, 0) / n.length);
  }

  function fila(a) {
    var part = a.length > 4 ? a[4] : r1(1 + 6 * (a[2] / a[3]));
    var trabajo = notaTrabajo(a[1]);
    return {
      nombre: a[0], grupo: a[1], pres: a[2], total: a[3],
      part: part, ajustada: a.length > 4, trabajo: trabajo,
      final: r1(trabajo * PESO_T + part * PESO_P)
    };
  }

  var DATOS = {
    martes: ALUMNOS.martes.map(fila),
    viernes: ALUMNOS.viernes.map(fila)
  };

  /* ---------------- Planillas ---------------- */
  var estado = {
    martes: { q: "", col: 0, asc: true },
    viernes: { q: "", col: 0, asc: true }
  };

  var COLS = [
    { k: "nombre", t: "Estudiante" },
    { k: "grupo", t: "Grupo" },
    { k: "asist", t: "Asist.", num: true },
    { k: "part", t: "Particip. 40%", num: true },
    { k: "trabajo", t: "Trabajo 60%", num: true },
    { k: "calc", t: "Cálculo", nosort: true },
    { k: "final", t: "Nota final", num: true }
  ];

  function filasVisibles(sec) {
    var e = estado[sec];
    var rows = DATOS[sec].slice();
    var q = sinTildes(e.q.trim());
    if (q) rows = rows.filter(function (r) {
      return sinTildes(r.nombre).indexOf(q) !== -1 || sinTildes(r.grupo).indexOf(q) !== -1;
    });
    var k = COLS[e.col].k;
    rows.sort(function (a, b) {
      var va, vb;
      if (k === "asist") { va = a.pres / a.total; vb = b.pres / b.total; }
      else if (k === "nombre" || k === "grupo") { return e.asc ? a[k].localeCompare(b[k], "es") : b[k].localeCompare(a[k], "es"); }
      else { va = a[k]; vb = b[k]; }
      return e.asc ? va - vb : vb - va;
    });
    return rows;
  }

  function renderSeccion(sec) {
    var e = estado[sec];
    var rows = filasVisibles(sec);
    var totalSec = DATOS[sec].length;

    var h = '<div class="toolbar">';
    h += '<input type="search" id="q-' + sec + '" placeholder="Buscar apellido o grupo" value="' + esc(e.q) + '" aria-label="Buscar">';
    h += '<button class="btn btn-primary" id="copy-' + sec + '" type="button">Copiar nombre y nota</button>';
    h += '<button class="btn" id="copyfull-' + sec + '" type="button">Copiar tabla completa</button>';
    h += '<button class="btn" id="print-' + sec + '" type="button">Imprimir</button>';
    h += '<span class="conteo">' + rows.length + " de " + totalSec + " estudiantes</span>";
    h += "</div>";

    h += '<div class="scroller"><table><thead><tr>';
    COLS.forEach(function (c, i) {
      var cls = (c.num ? "num " : "") + (c.nosort ? "nosort" : "");
      var dir = (!c.nosort && e.col === i) ? '<span class="dir">' + (e.asc ? "↑" : "↓") + "</span>" : "";
      h += '<th class="' + cls + '"' + (c.nosort ? "" : ' data-col="' + i + '"') + ">" + esc(c.t) + dir + "</th>";
    });
    h += "</tr></thead><tbody>";

    if (!rows.length) {
      h += '<tr><td colspan="' + COLS.length + '">Ningún resultado para esa búsqueda.</td></tr>';
    }
    rows.forEach(function (r) {
      h += "<tr>";
      h += "<td>" + esc(r.nombre) + "</td>";
      h += "<td>" + esc(r.grupo) + "</td>";
      h += '<td class="num">' + r.pres + "/" + r.total + "</td>";
      h += '<td class="num">' + fmt(r.part) + (r.ajustada ? '<span class="ajuste">ajustada</span>' : "") + "</td>";
      h += '<td class="num">' + fmt(r.trabajo) + "</td>";
      h += '<td class="calc">' + fmt(r.trabajo) + " × 0,6 + " + fmt(r.part) + " × 0,4 = " +
        (r.trabajo * PESO_T + r.part * PESO_P).toFixed(2).replace(".", ",") + "</td>";
      h += '<td class="final' + (r.final < 6 ? " baja" : "") + '">' + fmt(r.final) + "</td>";
      h += "</tr>";
    });
    h += "</tbody></table></div>";

    var orden = DATOS[sec].slice().sort(function (a, b) { return a.final - b.final; });
    h += '<p class="pie">Sección ' + sec + ", sobre " + DATOS[sec][0].total + " clases. Nota más alta: " +
      fmt(orden[orden.length - 1].final) + " (" + esc(orden[orden.length - 1].nombre.split(",")[0]) +
      "). Nota más baja: " + fmt(orden[0].final) + " (" + esc(orden[0].nombre.split(",")[0]) + "). Ninguna reprobada.</p>";

    document.getElementById("panel-" + sec).innerHTML = h;
    conectar(sec);
  }

  function copiar(texto, boton, etiqueta) {
    function ok() {
      var antes = boton.textContent;
      boton.textContent = etiqueta;
      setTimeout(function () { boton.textContent = antes; }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto).then(ok, function () { respaldo(texto, ok); });
    } else {
      respaldo(texto, ok);
    }
  }
  function respaldo(texto, ok) {
    var ta = document.createElement("textarea");
    ta.value = texto;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); ok(); } catch (err) {}
    document.body.removeChild(ta);
  }

  function conectar(sec) {
    var e = estado[sec];
    var inp = document.getElementById("q-" + sec);
    var t;
    inp.addEventListener("input", function () {
      clearTimeout(t);
      t = setTimeout(function () {
        e.q = inp.value;
        renderSeccion(sec);
        var nuevo = document.getElementById("q-" + sec);
        nuevo.focus();
        nuevo.setSelectionRange(nuevo.value.length, nuevo.value.length);
      }, 180);
    });

    Array.prototype.forEach.call(document.querySelectorAll("#panel-" + sec + " th[data-col]"), function (th) {
      th.addEventListener("click", function () {
        var c = parseInt(th.getAttribute("data-col"), 10);
        if (e.col === c) e.asc = !e.asc; else { e.col = c; e.asc = true; }
        renderSeccion(sec);
      });
    });

    document.getElementById("copy-" + sec).addEventListener("click", function () {
      var txt = filasVisibles(sec).map(function (r) {
        return r.nombre + "\t" + fmt(r.final);
      }).join("\n");
      copiar(txt, this, "Copiado");
    });

    document.getElementById("copyfull-" + sec).addEventListener("click", function () {
      var txt = ["Estudiante", "Grupo", "Asistencia", "Participacion", "Trabajo", "Nota final"].join("\t") + "\n";
      txt += filasVisibles(sec).map(function (r) {
        return [r.nombre, r.grupo, r.pres + "/" + r.total, fmt(r.part), fmt(r.trabajo), fmt(r.final)].join("\t");
      }).join("\n");
      copiar(txt, this, "Copiado");
    });

    document.getElementById("print-" + sec).addEventListener("click", function () { window.print(); });
  }

  /* ---------------- Panel por grupo ---------------- */
  (function renderGrupos() {
    var nombres = Object.keys(GRUPOS).sort(function (a, b) { return notaTrabajo(b) - notaTrabajo(a); });
    var m = '<div class="block resumen"><h2>Nota del trabajo, criterio por criterio</h2>';
    m += '<p class="prosa">Cada columna es un criterio de la rúbrica y vale 1/7 de la nota del trabajo. La última columna es el promedio de las siete anteriores, aproximado a un decimal.</p></div>';
    m += '<div class="scroller"><table><thead><tr><th class="nosort">Grupo</th>';
    CRITERIOS.forEach(function (c) { m += '<th class="num nosort">' + esc(c) + "</th>"; });
    m += '<th class="num nosort">Trabajo 60%</th></tr></thead><tbody>';
    nombres.forEach(function (n) {
      m += "<tr><td>" + esc(n) + "</td>";
      GRUPOS[n].notas.forEach(function (v) {
        m += '<td class="num"' + (v < 4 ? ' style="color:var(--risk);font-weight:600"' : "") + ">" + fmt(v) + "</td>";
      });
      m += '<td class="final">' + fmt(notaTrabajo(n)) + "</td></tr>";
    });
    m += "</tbody></table></div>";
    document.getElementById("panel-criterios").innerHTML = m;

    var h = '<p class="intro">La nota asignada a cada criterio y la observación de la revisión que la sostiene.</p>';
    nombres.forEach(function (n) {
      var g = GRUPOS[n];
      var ints = [];
      ["martes", "viernes"].forEach(function (sec) {
        DATOS[sec].forEach(function (r) { if (r.grupo === n) ints.push(r.nombre.split(",")[0]); });
      });
      h += '<div class="grupo">';
      h += '<div class="grupo-top"><div><h3 class="grupo-nombre">' + esc(n) + "</h3>";
      h += '<p class="grupo-tema">' + esc(g.tema) + "</p></div>";
      h += '<span class="grupo-nota">' + fmt(notaTrabajo(n)) + "</span></div>";
      h += '<p class="grupo-int">' + ints.length + " integrantes: " + esc(ints.join(", ")) + "</p>";
      CRITERIOS.forEach(function (c, i) {
        h += '<div class="cr"><span class="cr-n">' + esc(c) + "</span>";
        h += '<span class="cr-v' + (g.notas[i] < 4 ? " alerta" : "") + '">' + fmt(g.notas[i]) + "</span>";
        h += '<span class="cr-f">' + esc(g.fund[i]) + "</span></div>";
      });
      h += "</div>";
    });
    document.getElementById("panel-grupos").innerHTML = h;
  })();

  /* ---------------- Tema ---------------- */
  var KEY_T = "hd3-acta-tema";
  var btn = document.getElementById("theme");
  function aplicarTema(t) {
    if (t) document.documentElement.setAttribute("data-theme", t);
    else document.documentElement.removeAttribute("data-theme");
    var oscuro = t === "dark" || (!t && window.matchMedia("(prefers-color-scheme: dark)").matches);
    btn.textContent = oscuro ? "Modo claro" : "Modo oscuro";
  }
  var guardado = null;
  try { guardado = localStorage.getItem(KEY_T); } catch (err) {}
  aplicarTema(guardado);
  btn.addEventListener("click", function () {
    var oscuro = document.documentElement.getAttribute("data-theme") === "dark" ||
      (!document.documentElement.getAttribute("data-theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
    var nuevo = oscuro ? "light" : "dark";
    try { localStorage.setItem(KEY_T, nuevo); } catch (err) {}
    aplicarTema(nuevo);
  });

  /* ---------------- Pestañas ---------------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs button[role="tab"]'));
  function abrir(id) {
    tabs.forEach(function (b) {
      var s = b.id === id;
      b.setAttribute("aria-selected", s ? "true" : "false");
      document.getElementById(b.getAttribute("aria-controls")).hidden = !s;
    });
    if (location.hash.slice(1) !== id.replace("tab-", "")) {
      history.replaceState(null, "", "#" + id.replace("tab-", ""));
    }
  }
  tabs.forEach(function (b) { b.addEventListener("click", function () { abrir(b.id); }); });
  window.addEventListener("hashchange", function () {
    var h = location.hash.slice(1);
    if (h && document.getElementById("tab-" + h)) abrir("tab-" + h);
  });

  renderSeccion("martes");
  renderSeccion("viernes");
  var h0 = location.hash.slice(1);
  if (h0 && document.getElementById("tab-" + h0)) abrir("tab-" + h0);
})();
