/* Trattoria Pane e Basilico · Interacciones */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var WHATSAPP = "573000000000";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Datos de la carta ---------- */
  var MENU = {
    antipasti: {
      intro: "Para abrir el apetito y compartir al centro de la mesa.",
      items: [
        { name: "Bruschetta al pomodoro", desc: "Pan del horno tostado con tomate picado, ajo, albahaca y aceite de oliva.", price: 18000 },
        { name: "Burrata con tomates", desc: "Burrata cremosa con tomates de temporada, pesto y pan caliente.", price: 32000 },
        { name: "Carpaccio di manzo", desc: "Láminas finas de res con rúgula, parmesano y limón.", price: 34000 }
      ]
    },
    pasta: {
      intro: "Pasta fresca amasada en casa cada mañana.",
      items: [
        { name: "Spaghetti alla carbonara", desc: "Yema de huevo, pecorino, panceta crocante y pimienta negra. Sin crema.", price: 38000 },
        { name: "Fettuccine al pesto di basilico", desc: "Pesto de albahaca fresca, piñones y parmesano, hecho en mortero.", price: 36000 },
        { name: "Lasagna della casa", desc: "Capas de pasta fresca, ragú cocido por horas y bechamel gratinada.", price: 42000, chef: true },
        { name: "Ravioli di ricotta e spinaci", desc: "Rellenos de ricotta y espinaca, con mantequilla y salvia.", price: 40000 }
      ]
    },
    pizza: {
      intro: "Masa de fermentación lenta, horneada en leña en menos de dos minutos.",
      items: [
        { name: "Margherita", desc: "Salsa de tomate, mozzarella fresca, albahaca y aceite de oliva.", price: 34000, chef: true },
        { name: "Diavola", desc: "Tomate, mozzarella y salami picante con un toque de ají.", price: 39000 },
        { name: "Quattro formaggi", desc: "Mozzarella, gorgonzola, parmesano y provolone, sin salsa de tomate.", price: 42000 }
      ]
    },
    dolci: {
      intro: "Para cerrar con algo dulce, como manda la tradición.",
      items: [
        { name: "Tiramisú", desc: "Bizcocho mojado en espresso, crema de mascarpone y cacao.", price: 16000 },
        { name: "Panna cotta", desc: "Crema de vainilla con salsa de frutos rojos.", price: 14000 }
      ]
    },
    bebidas: {
      intro: "Para acompañar la comida o terminar la sobremesa.",
      items: [
        { name: "Limonata della casa", desc: "Limonada natural con hierbabuena y un toque de albahaca.", price: 9000 },
        { name: "Café espresso", desc: "Corto, intenso y servido en taza caliente.", price: 6000 }
      ]
    }
  };

  var formatCOP = function (n) {
    return "$" + n.toLocaleString("es-CO", { maximumFractionDigits: 0 });
  };

  var CHEF_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/></svg>';

  var escapeHTML = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  var list = document.getElementById("menu-list");
  var intro = document.getElementById("menu-intro");
  var panel = document.getElementById("menu-panel");
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".menu-tab"));

  function renderMenu(cat) {
    var data = MENU[cat];
    intro.textContent = data.intro;
    list.innerHTML = data.items.map(function (d) {
      return (
        '<li class="dish' + (d.chef ? " is-chef" : "") + '">' +
          '<div class="dish-top">' +
            '<h3 class="dish-name">' + escapeHTML(d.name) + "</h3>" +
            '<span class="dish-dots" aria-hidden="true"></span>' +
            '<span class="dish-price">' + formatCOP(d.price) + "</span>" +
          "</div>" +
          '<p class="dish-desc">' + escapeHTML(d.desc) + "</p>" +
          (d.chef ? '<span class="chef-badge">' + CHEF_ICON + "Recomendado del chef</span>" : "") +
        "</li>"
      );
    }).join("");
  }

  function selectTab(tab, focus) {
    if (tab.getAttribute("aria-selected") === "true") return;
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", tab.id);
    if (focus) tab.focus();
    tab.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduceMotion ? "auto" : "smooth" });

    if (reduceMotion) { renderMenu(tab.dataset.cat); return; }
    panel.classList.add("is-leaving");
    window.setTimeout(function () {
      renderMenu(tab.dataset.cat);
      panel.classList.remove("is-leaving");
    }, 200);
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { selectTab(tab, false); });
    tab.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === "Home") next = tabs[0];
      if (e.key === "End") next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); selectTab(next, true); }
    });
  });
  renderMenu("antipasti");

  /* ---------- Encabezado y menú en celular ---------- */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu-principal");
  var toggleLabel = toggle.querySelector(".visually-hidden");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggleLabel.textContent = open ? "Cerrar menú" : "Abrir menú";
    nav.classList.toggle("is-open", open);
  }
  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia("(min-width: 900px)").addEventListener("change", function () { setMenu(false); });

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Enlace activo del menú según la sección visible */
  var navLinks = Array.prototype.slice.call(nav.querySelectorAll("ul a"));
  if ("IntersectionObserver" in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.setAttribute("aria-current", a.getAttribute("href") === "#" + entry.target.id ? "true" : "false");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach(function (a) {
      var s = document.querySelector(a.getAttribute("href"));
      if (s) sectionObserver.observe(s);
    });
  }

  /* ---------- Aparición al hacer scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || reduceMotion) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el, i) {
      /* Pequeño escalonado dentro de la galería */
      if (el.parentElement.classList.contains("gallery-grid")) {
        el.style.transitionDelay = (Array.prototype.indexOf.call(el.parentElement.children, el) % 3) * 80 + "ms";
      }
      revealObserver.observe(el);
    });
  }

  /* ---------- Galería (lightbox) ---------- */
  var lightbox = document.getElementById("lightbox");
  var lbImg = lightbox.querySelector("img");
  var lastTrigger = null;

  document.querySelectorAll(".gallery-item").forEach(function (btn) {
    btn.setAttribute("aria-label", "Ampliar foto: " + btn.querySelector("img").alt);
    btn.addEventListener("click", function () {
      var thumb = btn.querySelector("img");
      lastTrigger = btn;
      lbImg.src = btn.dataset.full;
      lbImg.alt = thumb.alt;
      if (typeof lightbox.showModal === "function") {
        lightbox.showModal();
      } else {
        window.open(btn.dataset.full, "_blank", "noopener");
      }
    });
  });
  lightbox.querySelector(".lightbox-close").addEventListener("click", function () { lightbox.close(); });
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) lightbox.close(); /* clic fuera de la foto */
  });
  lightbox.addEventListener("close", function () {
    lbImg.removeAttribute("src");
    if (lastTrigger) lastTrigger.focus();
  });

  /* ---------- Horario: resaltar el día de hoy ---------- */
  var now = new Date();
  var today = now.getDay();
  var row = document.querySelector('.hours tr[data-day="' + today + '"]');
  if (row) row.classList.add("is-today");
  var status = document.getElementById("today-status");
  if (today === 1) {
    status.textContent = "Hoy lunes estamos cerrados. Te esperamos desde mañana a las 12:00 m.";
  } else {
    var h = now.getHours();
    status.textContent = h >= 12 && h < 22
      ? "Hoy estamos abiertos hasta las 10:00 p. m."
      : "Hoy abrimos de 12:00 m. a 10:00 p. m.";
  }

  /* ---------- Formulario de reservas ---------- */
  var form = document.getElementById("reserva-form");
  var fecha = document.getElementById("f-fecha");
  var formStatus = document.getElementById("form-status");

  var pad = function (n) { return String(n).padStart(2, "0"); };
  var isoDate = function (d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
  fecha.min = isoDate(now);

  var validators = {
    nombre: function (v) {
      v = v.trim();
      if (!v) return "Escribe tu nombre.";
      if (v.length < 2) return "El nombre debe tener al menos 2 letras.";
      return "";
    },
    telefono: function (v) {
      var digits = v.replace(/\D/g, "");
      if (!digits) return "Escribe un teléfono para confirmarte la reserva.";
      if (digits.length < 7 || digits.length > 13) return "Revisa el teléfono: debe tener entre 7 y 13 dígitos.";
      return "";
    },
    fecha: function (v) {
      if (!v) return "Elige la fecha de tu visita.";
      var parts = v.split("-").map(Number);
      var d = new Date(parts[0], parts[1] - 1, parts[2]);
      var start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      if (d < start) return "La fecha ya pasó. Elige hoy o un día próximo.";
      if (d.getDay() === 1) return "Los lunes estamos cerrados. Elige de martes a domingo.";
      return "";
    },
    hora: function (v) {
      if (!v) return "Elige la hora de llegada.";
      var p = v.split(":").map(Number);
      var mins = p[0] * 60 + p[1];
      if (mins < 12 * 60 || mins > 21 * 60) return "Recibimos reservas entre las 12:00 m. y las 9:00 p. m.";
      return "";
    },
    personas: function (v) {
      return v ? "" : "Elige cuántas personas vienen.";
    }
  };

  function validateField(name) {
    var input = form.elements[name];
    var msg = validators[name](input.value);
    var field = input.closest(".field");
    document.getElementById("e-" + name).textContent = msg;
    field.classList.toggle("has-error", !!msg);
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }

  Object.keys(validators).forEach(function (name) {
    var input = form.elements[name];
    input.addEventListener("blur", function () { if (input.value) validateField(name); });
    input.addEventListener("input", function () {
      if (input.closest(".field").classList.contains("has-error")) validateField(name);
    });
  });

  function formatDateLong(v) {
    var p = v.split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]).toLocaleDateString("es-CO", {
      weekday: "long", day: "numeric", month: "long", year: "numeric"
    });
  }
  function formatHour(v) {
    var p = v.split(":").map(Number);
    if (p[0] === 12 && p[1] === 0) return "12:00 m.";
    var suffix = p[0] >= 12 ? "p. m." : "a. m.";
    var h12 = p[0] % 12 || 12;
    return h12 + ":" + pad(p[1]) + " " + suffix;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    formStatus.textContent = "";
    var firstInvalid = null;
    Object.keys(validators).forEach(function (name) {
      if (!validateField(name) && !firstInvalid) firstInvalid = form.elements[name];
    });
    if (firstInvalid) { firstInvalid.focus(); return; }

    var el = form.elements;
    var lines = [
      "Hola, quiero reservar una mesa en Trattoria Pane e Basilico.",
      "",
      "Nombre: " + el.nombre.value.trim(),
      "Teléfono: " + el.telefono.value.trim(),
      "Fecha: " + formatDateLong(el.fecha.value),
      "Hora: " + formatHour(el.hora.value),
      "Personas: " + el.personas.value
    ];
    var comment = el.comentario.value.trim();
    if (comment) lines.push("Comentario: " + comment);

    var url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n"));
    var win = window.open(url, "_blank");
    if (win) { win.opener = null; } else { window.location.href = url; }
    formStatus.textContent = "Abrimos WhatsApp con tu reserva. Solo falta que envíes el mensaje.";
  });

  /* ---------- Año actual en el pie ---------- */
  document.getElementById("year").textContent = now.getFullYear();
})();
