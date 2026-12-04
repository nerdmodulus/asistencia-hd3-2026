/* ===========================================================
   Feedback Regular 3 — Herramientas Digitales 3
   Lógica del sitio
   =========================================================== */
(function () {
  "use strict";

  /* -----------------------------------------------------------
     AJUSTES MANUALES DE PARTICIPACIÓN
     Nombre exacto del estudiante y la nota que debe quedar.
     Para quitar un ajuste, borra la línea.
     ----------------------------------------------------------- */
  var AJUSTES_PARTICIPACION = {
    "Rocío Sforzini": 6.5   // justificó sus ausencias
  };

  var PESO_TRABAJO = 0.6;
  var PESO_PARTICIPACION = 0.4;

  var CRITERIOS = [
    "Sitio publicado en GitHub",
    "Video de 30 segundos o más",
    "Animación con archivos SVG",
    "Seis textos escritos o más",
    "Una imagen por cada texto",
    "Comparador antes y después",
    "Exposición en clases"
  ];

  /* -----------------------------------------------------------
     GRUPOS
     notas: las siete del orden de CRITERIOS.
     obs: comentario breve de cada criterio, mismo orden.
     integrantes: p = clases asistidas, t = clases de su sección.
     ----------------------------------------------------------- */
  var GRUPOS = [
    {
      nombre: "Open Mic",
      tema: "Medio digital de cultura y espectáculos",
      seccion: "martes",
      notas: [6.8, 1.0, 7.0, 7.0, 6.8, 6.8, 6.5],
      obs: [
        "Sitio publicado y funcionando como one page, con navegación clara y mucha información bien ordenada.",
        "El sitio no incluye el video. Según la rúbrica, este criterio queda en 1,0.",
        "La animación SVG es increíble. Instala desde la portada la idea de un espacio digital que cobra vida y es de lo mejor logrado del curso.",
        "Los seis reportajes están completos: Easykid en el Bicentenario de La Florida, Eladio Carrión, Ariana Grande, Primavera Fauna 2026, Dominga López en Miss Universo y la cartelera de cine de fines de 2026.",
        "Cada reportaje viene acompañado de sus imágenes, pertinentes al contenido.",
        "El antes y después de Dominga López está bien logrado.",
        "Exposición dentro del tiempo, que cubrió el sitio completo."
      ],
      general: [
        "Un medio de cultura bien resuelto. La portada deja claro de inmediato qué es el sitio y los seis reportajes sostienen la propuesta con harta información.",
        "La decisión de hacerlo en one page funciona: se recorre fluido y la cantidad de contenido no se siente apelmazada.",
        "Lo que baja la nota es la ausencia del video, que era uno de los siete criterios obligatorios y pesa una séptima parte del trabajo. Con seis reportajes ya levantados, grabar treinta segundos era el paso más corto que quedaba por dar."
      ],
      integrantes: [
        { n: "Catalina Muñoz", p: 11, t: 14 },
        { n: "Millaray Muñoz", p: 11, t: 14 },
        { n: "Tomás Valenzuela", p: 11, t: 14 },
        { n: "Nayeli Salazar", p: 11, t: 14 }
      ]
    },
    {
      nombre: "Pookie Store",
      tema: "Tienda de álbumes de K-pop",
      seccion: "martes",
      notas: [7.0, 7.0, 6.9, 6.8, 7.0, 7.0, 6.8],
      obs: [
        "Sitio muy completo y con una identidad clara. La sección Nosotros, con misión, visión y valores, le da consistencia de marca.",
        "El video tutorial de cómo agregar al carrito está muy bien realizado, con todo el paso a paso.",
        "El sitio tiene varias animaciones SVG y se ven geniales. Suman al tono de tienda sin entorpecer la navegación.",
        "El contenido cubre las novedades, el detalle de cada álbum con sus pistas, fotos y tarjetas, el envío gratis y la sección Nosotros.",
        "Las imágenes de productos acompañan bien cada texto y ayudan a entender qué trae cada álbum.",
        "Tiene la imagen con el antes y después correctamente integrada.",
        "Exposición ordenada, dentro del tiempo y cubriendo todo el sitio."
      ],
      general: [
        "Un rincón para encontrar álbumes de K-pop que funciona de verdad como tienda: se entiende qué se compra, qué trae y cómo comprarlo.",
        "El nivel de detalle en la ficha de producto y el tutorial en video son lo más sólido del trabajo."
      ],
      integrantes: [
        { n: "Nataly Ancapán", p: 12, t: 14 },
        { n: "Maximiliano González", p: 12, t: 14 },
        { n: "Sebastián González", p: 12, t: 14 },
        { n: "Carola Matus", p: 14, t: 14 },
        { n: "María José Ojeda", p: 10, t: 14 }
      ]
    },
    {
      nombre: "Misceláneo Entretención",
      tema: "Películas, videojuegos y recitales",
      seccion: "martes",
      notas: [6.8, 6.8, 6.8, 7.0, 6.8, 6.8, 6.5],
      obs: [
        "El inicio con las portadas cuadradas arma un collage muy al estilo del New York Times. Cada sección tiene su propio tratamiento visual.",
        "El video está incorporado y cumple lo pedido.",
        "La animación SVG está presente, bien resuelta y coherente con el tratamiento visual del sitio.",
        "Los seis textos están completos y actualizados: Lollapalooza, Respira, Colo Colo, GTA, James Bond con Robert Pattinson y Los Juegos del Hambre.",
        "Cada tema tiene sus propios datos, información e imágenes.",
        "El comparador antes y después está presente y funciona.",
        "Exposición dentro del tiempo, con el sitio cubierto."
      ],
      general: [
        "Que cada parte tenga su propio estilo le da riqueza visual al sitio, aunque exige al lector cambiar de registro en cada sección.",
        "El mayor mérito es la actualización: abordar lo de Robert Pattinson como James Bond demuestra que el contenido se trabajó con la agenda al día."
      ],
      integrantes: [
        { n: "Bryan Sepúlveda", p: 8, t: 14 },
        { n: "Nayadeth Reyes", p: 13, t: 14 },
        { n: "Consuelo Canihuante", p: 12, t: 14 },
        { n: "Freddy Vera", p: 10, t: 14 },
        { n: "Fabián Gómez", p: 13, t: 14 },
        { n: "Maitte Ferrada", p: 11, t: 14 },
        { n: "Lucía Pacheco", p: 10, t: 14 },
        { n: "Alondra González", p: 11, t: 14 }
      ]
    },
    {
      nombre: "Libros para tu Kindle",
      tema: "Biblioteca de novelas en formato EPUB",
      seccion: "martes",
      notas: [6.8, 7.0, 6.8, 7.0, 6.8, 1.0, 6.5],
      obs: [
        "El sitio está publicado en GitHub y los archivos EPUB se descargan de verdad, que es lo más difícil de resolver.",
        "El video tutorial con el paso a paso para pasar un archivo al Kindle está muy bien logrado y cumple una función real.",
        "La animación SVG está presente y bien integrada al sitio.",
        "Los seis textos están completos, cada uno con su descripción, autor y año de publicación.",
        "Cada novela viene con su imagen de portada.",
        "El sitio no incluye el segmento antes y después. Según la rúbrica, este criterio queda en 1,0.",
        "Exposición dentro del tiempo, con el sitio cubierto."
      ],
      general: [
        "La idea está muy bien ejecutada: no es una maqueta, el archivo se descarga y se puede usar. El tutorial en video cierra bien el ciclo.",
        "Lo que baja la nota es la ausencia del comparador antes y después, que era uno de los siete criterios obligatorios y pesa una séptima parte del trabajo."
      ],
      integrantes: [
        { n: "Ailin González", p: 14, t: 14 },
        { n: "Millaray Boza", p: 12, t: 14 }
      ]
    },
    {
      nombre: "Vuela Alto",
      tema: "Venta y limpieza de bongs",
      seccion: "martes",
      notas: [6.5, 7.0, 6.8, 6.8, 6.0, 6.8, 6.5],
      obs: [
        "El sitio está publicado y funciona. El giro desde el grow shop a la compraventa de bongs quedó resuelto con coherencia.",
        "Son dos videos, y el segundo está muy bien logrado y entretenido. Supera con holgura lo pedido.",
        "La animación SVG está presente y bien integrada al sitio.",
        "Los seis bongs tienen cada uno su propio texto.",
        "Todas las imágenes salieron de Freepik. Cumplen la función, pero no hay material propio ni intervenido, que es lo que distingue un sitio con identidad.",
        "El antes y después está incluido y funciona.",
        "Exposición dentro del tiempo, con el sitio cubierto."
      ],
      general: [
        "El segundo video es lo mejor del trabajo: está bien pensado, bien editado y entretenido de ver.",
        "El punto a mejorar es el banco de imágenes. Usar solo stock de Freepik resuelve el requisito, pero deja el sitio sin un sello visual propio."
      ],
      integrantes: [
        { n: "Flavio Améstica", p: 11, t: 14 },
        { n: "Tomás Doggenweiler", p: 12, t: 14 },
        { n: "Luciano Olguín", p: 7, t: 14 }
      ]
    },
    {
      nombre: "Tini Stoessel",
      tema: "Sitio dedicado a la cantante",
      seccion: "viernes",
      notas: [6.8, 6.8, 6.8, 6.8, 6.8, 7.0, 5.5],
      obs: [
        "El sitio está publicado y funciona correctamente.",
        "El video solicitado está incorporado al sitio.",
        "El cupido en movimiento hecho en SVG está bien resuelto y aporta al tono del sitio.",
        "Los textos solicitados están completos.",
        "Las imágenes cargan adecuadamente y acompañan cada texto.",
        "Muy bien logrado el comparador antes y después.",
        "Hubo una falta de coordinación durante la presentación y en la parte de Benjamín se perdió el ritmo. El sitio se alcanzó a cubrir, pero el reparto entre integrantes no quedó parejo."
      ],
      general: [
        "El sitio cumple con todo lo pedido y el cupido en SVG le da personalidad a la portada.",
        "Lo que hay que trabajar es la exposición. Ensayar los traspasos entre integrantes, con quién sigue y en qué punto exacto, evita que se pierda el ritmo y es lo que separa una presentación correcta de una buena."
      ],
      integrantes: [
        { n: "Krishna Alegría", p: 11, t: 15 },
        { n: "Benjamín Lizana", p: 12, t: 15 },
        { n: "Rocío Sforzini", p: 15, t: 15 }
      ]
    },
    {
      nombre: "Adaptación al cine",
      tema: "Película y sus actores frente a los originales",
      seccion: "viernes",
      notas: [7.0, 7.0, 7.0, 7.0, 7.0, 7.0, 6.8],
      obs: [
        "Sitio publicado, funcionando y con una ejecución muy cuidada. El segmento interactivo con conceptos va más allá de lo pedido.",
        "El video se ve muy bien y está bien integrado al sitio.",
        "La animación SVG del fondo tipo campo es excelente, de lo mejor del curso.",
        "Los textos están completos y bien trabajados.",
        "Cada texto e imagen aparece con una breve animación de transición, un detalle que eleva la lectura. La comparación entre los actores de esta versión y los originales está bien resuelta.",
        "El antes y después está bien logrado.",
        "Exposición clara, dentro del tiempo y con el sitio cubierto."
      ],
      general: [
        "Es una propuesta ambiciosa y la ejecutaron completa. La animación SVG del fondo y las transiciones de entrada de cada bloque muestran un trabajo de diseño que no se detuvo en cumplir el requisito.",
        "El segmento interactivo con conceptos es un extra que no estaba en la rúbrica y que suma. Es el tipo de decisión que distingue un sitio hecho por encargo de uno hecho con ganas."
      ],
      integrantes: [
        { n: "Ammy Cáceres", p: 15, t: 15 },
        { n: "Daniela Pardo", p: 11, t: 15 },
        { n: "Dafne Pailahueque", p: 11, t: 15 },
        { n: "Sergio Romero", p: 13, t: 15 },
        { n: "Noelia Peña", p: 13, t: 15 }
      ]
    },
    {
      nombre: "CR7",
      tema: "Línea de tiempo de Cristiano Ronaldo",
      seccion: "viernes",
      notas: [7.0, 6.8, 7.0, 7.0, 7.0, 7.0, 6.8],
      obs: [
        "Sitio publicado y muy completo. La línea de tiempo es un acierto estructural: ordena el contenido y le da una lógica de lectura clara.",
        "El video solicitado está incorporado al sitio.",
        "La animación SVG de CR7 con el balón está bien resuelta y es coherente con el tema.",
        "Todos los textos solicitados están presentes, con sus respectivas descripciones.",
        "Cada hito de la línea de tiempo tiene su fotografía correspondiente.",
        "El antes y después de CR7 quedó bien integrado dentro de la línea de tiempo, no como un bloque aparte.",
        "Exposición clara, dentro del tiempo y con el sitio cubierto."
      ],
      general: [
        "Un trabajo que tiene todo lo solicitado y lo tiene bien hecho. La decisión de montar el contenido sobre una línea de tiempo le da unidad al sitio.",
        "Integrar el comparador antes y después dentro de la línea de tiempo, en vez de dejarlo como una sección suelta, es exactamente lo que se pedía: que los recursos sirvan al relato."
      ],
      integrantes: [
        { n: "Camila Acosta", p: 13, t: 15 },
        { n: "Florencia Osorio", p: 14, t: 15 },
        { n: "Benjamín Martínez", p: 12, t: 15 },
        { n: "Evian Pavez", p: 13, t: 15 }
      ]
    },
    {
      nombre: "Festival de Viña",
      tema: "Historia y presente del Festival",
      seccion: "mixta",
      notas: [7.0, 6.8, 7.0, 7.0, 6.8, 7.0, 6.8],
      obs: [
        "Sitio publicado con una portada atractiva y una estructura que cubre bien el tema.",
        "El video solicitado está incorporado al sitio.",
        "La animación SVG que emula al público frente al escenario está muy bien resuelta y conecta de inmediato con el tema.",
        "Los textos están completos: la competencia, el Monstruo, el humor, los animadores y la evolución del premio desde la Lira de Oro hasta la Gaviota.",
        "Las imágenes acompañan cada texto y sostienen el relato histórico.",
        "El antes y después muestra la diferencia entre los escenarios antiguos y el actual, una elección muy pertinente al tema.",
        "Exposición clara, dentro del tiempo y con el sitio cubierto."
      ],
      general: [
        "El sitio aprovecha bien un tema que todos creen conocer y le encuentra ángulos: el humor, los animadores, la evolución del premio.",
        "La animación SVG del público frente al escenario y el comparador de escenarios antiguo y nuevo son las dos decisiones más acertadas, porque usan los recursos técnicos para contar algo del tema y no solo para cumplir."
      ],
      integrantes: [
        { n: "Macarena Guajardo", p: 11, t: 15 },
        { n: "Herser Muñoz", p: 13, t: 15 },
        { n: "Sebastián Flores", p: 10, t: 15 },
        { n: "María Ignacia Águila", p: 9, t: 14 },
        { n: "Nicolás Olave", p: 15, t: 15 },
        { n: "Renato Carrizo", p: 15, t: 15 },
        { n: "Catalina Cares", p: 9, t: 14 }
      ]
    },
    {
      nombre: "Panda Rojo",
      tema: "Hábitat y peligro de extinción",
      seccion: "viernes",
      notas: [6.8, 3.5, 6.8, 6.5, 6.8, 6.8, 6.5],
      obs: [
        "El sitio está publicado y bien estructurado, con header y footer resueltos.",
        "El video dura 28 segundos y no alcanza el mínimo de 30 que pedía la rúbrica. Por eso este criterio queda en el rango inferior.",
        "El SVG con la ilustración vectorial del panda rojo está bien trabajado.",
        "Los textos cubren el pelaje, la esperanza de vida, el hábitat y la alimentación. El contenido es correcto, aunque algunos bloques quedaron breves.",
        "Varias imágenes acompañan los textos y ayudan a entender al animal.",
        "El antes y después de los bosques, con y sin cobertura, está bien elegido para el tema de la extinción.",
        "Exposición dentro del tiempo, con el sitio cubierto."
      ],
      general: [
        "El tema está bien elegido y bien tratado: la relación entre hábitat y extinción se entiende, y el comparador de bosques la refuerza visualmente.",
        "Lo que cuesta caro son los 28 segundos de video. Faltaron dos segundos para cumplir un criterio que valía una séptima parte del trabajo, y la rúbrica no deja margen ahí. Es el tipo de detalle que conviene revisar con cronómetro antes de entregar."
      ],
      integrantes: [
        { n: "Ignacia Chacón", p: 15, t: 15 },
        { n: "Sofía Silva", p: 15, t: 15 }
      ]
    }
  ];

  /* ---------------- Cálculos ---------------- */
  function r1(x) { return Math.round(x * 10) / 10; }
  function fmt(x) { return (x === null || x === undefined || isNaN(x)) ? "—" : r1(x).toFixed(1).replace(".", ","); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function notaTrabajo(g) {
    var suma = g.notas.reduce(function (a, b) { return a + b; }, 0);
    return r1(suma / g.notas.length);
  }

  function participacion(alumno) {
    if (Object.prototype.hasOwnProperty.call(AJUSTES_PARTICIPACION, alumno.n)) {
      return { nota: AJUSTES_PARTICIPACION[alumno.n], ajustada: true };
    }
    return { nota: r1(1 + 6 * (alumno.p / alumno.t)), ajustada: false };
  }

  /* Lista plana de estudiantes */
  var LISTA = [];
  GRUPOS.forEach(function (g, gi) {
    var trabajo = notaTrabajo(g);
    g.integrantes.forEach(function (a) {
      var part = participacion(a);
      LISTA.push({
        nombre: a.n,
        grupo: g,
        grupoIndex: gi,
        asistencia: a,
        trabajo: trabajo,
        participacion: part.nota,
        ajustada: part.ajustada,
        final: r1(trabajo * PESO_TRABAJO + part.nota * PESO_PARTICIPACION)
      });
    });
  });
  LISTA.sort(function (a, b) { return a.nombre.localeCompare(b.nombre, "es"); });

  /* ---------------- Selector y ficha ---------------- */
  var sel = document.getElementById("alumno");
  LISTA.forEach(function (al, i) {
    var o = document.createElement("option");
    o.value = i;
    o.textContent = al.nombre;
    sel.appendChild(o);
  });

  function claseNota(n) {
    if (n >= 6.5) return "alta";
    if (n >= 5.5) return "media";
    if (n >= 4.0) return "baja";
    return "muybaja";
  }

  function pintarFicha(al) {
    var g = al.grupo;
    var aprobada = al.final >= 4;
    var pct = Math.round((al.asistencia.p / al.asistencia.t) * 100);

    var h = '<div class="reveal">';

    h += '<div class="card">';
    h += '<p class="quien">Grupo <b>' + esc(g.nombre) + '</b> · ' + esc(g.tema) + "</p>";
    h += '<div class="final-wrap">';
    h += '<span class="final-num ' + (aprobada ? "ok" : "no") + '">' + fmt(al.final) + "</span>";
    h += '<div class="final-lado"><span class="estado ' + (aprobada ? "ok" : "no") + '">' +
      (aprobada ? "Aprobada" : "Bajo el 4,0") + "</span><br>Tu nota final de la Regular 3</div>";
    h += "</div>";

    h += '<div class="desglose">';
    h += '<div class="dato"><span class="v">' + fmt(al.trabajo) + '</span><span class="k">Trabajo grupal, 60% · igual para todo el grupo</span></div>';
    h += '<div class="dato"><span class="v">' + fmt(al.participacion) + '</span><span class="k">Participación, 40%' +
      (al.ajustada ? " · ajustada por el profesor" : "") + "</span></div>";
    h += '<div class="dato"><span class="v">' + al.asistencia.p + " / " + al.asistencia.t +
      '</span><span class="k">Clases asistidas · ' + pct + "% de asistencia</span></div>";
    h += "</div>";

    if (al.ajustada) {
      h += '<p class="aviso">Tu nota de participación fue ajustada manualmente por el profesor y no corresponde al cálculo automático de tu asistencia.</p>';
    }
    h += "</div>";

    h += '<div class="card">';
    h += '<h2 class="sec">Evaluación del sitio</h2>';
    h += '<p class="sub">Los siete criterios valen lo mismo. Su promedio es la nota del trabajo grupal.</p>';
    h += '<div class="criterios">';
    CRITERIOS.forEach(function (c, i) {
      var n = g.notas[i];
      h += '<div class="cr">';
      h += '<span class="cr-nombre">' + esc(c) + "</span>";
      h += '<span class="cr-nota ' + claseNota(n) + '">' + fmt(n) + "</span>";
      h += '<div class="barra"><i style="width:' + Math.round((n / 7) * 100) + '%"></i></div>';
      h += '<p class="cr-coment">' + esc(g.obs[i]) + "</p>";
      h += "</div>";
    });
    h += "</div></div>";

    h += '<div class="card">';
    h += '<h2 class="sec">Comentario general</h2>';
    h += '<p class="sub">Sobre el trabajo del grupo.</p>';
    g.general.forEach(function (p) {
      h += '<p class="comentario-general">' + esc(p) + "</p>";
    });
    h += '<p class="integrantes">Integrantes: <b>' +
      g.integrantes.map(function (x) { return esc(x.n); }).join(", ") + "</b></p>";
    h += "</div>";

    h += "</div>";
    document.getElementById("ficha").className = "";
    document.getElementById("ficha").innerHTML = h;
  }

  sel.addEventListener("change", function () {
    if (sel.value === "") {
      var f = document.getElementById("ficha");
      f.className = "ficha-vacia";
      f.innerHTML = "<p>Selecciona tu nombre en la lista para ver tu evaluación completa.</p>";
      return;
    }
    pintarFicha(LISTA[parseInt(sel.value, 10)]);
  });

  /* ---------------- Todos los grupos ---------------- */
  (function renderGrupos() {
    var h = "";
    GRUPOS.forEach(function (g) {
      var t = notaTrabajo(g);
      h += '<div class="grupo-card">';
      h += '<div class="grupo-top"><h2 class="grupo-nombre">' + esc(g.nombre) + "</h2>";
      h += '<span class="grupo-nota">' + fmt(t) + "</span></div>";
      h += '<p class="grupo-meta">' + esc(g.tema) + " · " + g.integrantes.length + " integrantes · nota del trabajo grupal</p>";
      h += '<div class="mini">';
      CRITERIOS.forEach(function (c, i) {
        h += "<span>" + esc(c.split(" ")[0]) + " " + fmt(g.notas[i]) + "</span>";
      });
      h += "</div></div>";
    });
    document.getElementById("panel-grupos").innerHTML = h;
  })();

  /* ---------------- Tema claro y oscuro ---------------- */
  var KEY_T = "hd3-feedback-tema";
  var btnTema = document.getElementById("theme");
  function aplicarTema(t) {
    if (t) document.documentElement.setAttribute("data-theme", t);
    else document.documentElement.removeAttribute("data-theme");
    var oscuro = t === "dark" || (!t && window.matchMedia("(prefers-color-scheme: dark)").matches);
    btnTema.textContent = oscuro ? "Modo claro" : "Modo oscuro";
  }
  var guardado = null;
  try { guardado = localStorage.getItem(KEY_T); } catch (e) {}
  aplicarTema(guardado);
  btnTema.addEventListener("click", function () {
    var oscuro = document.documentElement.getAttribute("data-theme") === "dark" ||
      (!document.documentElement.getAttribute("data-theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
    var nuevo = oscuro ? "light" : "dark";
    try { localStorage.setItem(KEY_T, nuevo); } catch (e) {}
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
  }
  tabs.forEach(function (b) { b.addEventListener("click", function () { abrir(b.id); }); });
})();
