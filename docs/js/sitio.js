// Dibuja el sitio a partir de DATOS (datos.js). No hace falta editar este archivo.

// Crea un elemento. Usa textContent: los textos nunca se interpretan como HTML.
function crear(etiqueta, texto, clase) {
  const el = document.createElement(etiqueta);
  if (texto) el.textContent = texto;
  if (clase) el.className = clase;
  return el;
}

function enlace(texto, url) {
  const a = crear("a", texto);
  a.href = url;
  if (url.startsWith("http") || url.endsWith(".pdf")) {
    a.target = "_blank";
    a.rel = "noopener";
  }
  return a;
}

function llenar(id, items, dibujar) {
  document.getElementById(id).append(...items.map(dibujar));
}

// Los textos entre [corchetes] son ejemplos sin completar: no se muestran.
function real(texto) {
  return texto && !texto.startsWith("[") ? texto : "";
}

// Muestra solo los elementos completos; si no hay ninguno, "Próximamente".
function publicar(id, items, dibujar) {
  const completos = items.filter((x) => real(x.titulo) && (x.texto === undefined || real(x.texto)));
  if (completos.length) llenar(id, completos, dibujar);
  else {
    const lista = document.getElementById(id);
    lista.append(crear("li", "Próximamente", "proximamente"));
    lista.closest("section").classList.add("vacia");
  }
}

function iniciales(nombre) {
  const letras = nombre.replace(/[\[\]]/g, "").split(/\s+/).filter((p) => p.length > 2);
  return letras.slice(0, 2).map((p) => p[0].toUpperCase()).join("");
}

document.querySelectorAll("[data-texto]").forEach((el) => {
  el.textContent = el.dataset.texto.split(".").reduce((obj, clave) => obj[clave], DATOS);
});

llenar("lista-quienes", DATOS.quienesSomos, (t) => crear("p", t));

llenar("lista-pilares", DATOS.pilares, (p) => {
  const li = crear("li");
  li.append(crear("h3", p.titulo), crear("p", p.texto));
  return li;
});

function persona(m) {
  const li = crear("li", "", "persona");
  let retrato;
  if (m.foto) {
    retrato = crear("img", "", "retrato");
    retrato.src = m.foto;
    retrato.alt = m.nombre;
  } else {
    retrato = crear("div", iniciales(m.nombre), "retrato");
    retrato.setAttribute("aria-hidden", "true");
  }
  const info = crear("div");
  info.append(crear("h4", m.nombre));
  if (real(m.resumen)) info.append(crear("p", m.resumen));
  if (m.cv) info.append(enlace("Ver CV", m.cv));
  li.append(retrato, info);
  return li;
}

llenar("lista-equipo", DATOS.equipo, (a) => {
  const li = crear("li", "", "area");
  const lista = crear("ul", "", "personas");
  lista.append(...a.integrantes.map(persona));
  li.append(crear("h3", a.area), lista);
  return li;
});

function tarjeta(titulo, detalle, texto, url, accion) {
  const li = crear("li", "", "tarjeta");
  li.append(crear("h3", titulo));
  if (real(detalle)) li.append(crear("p", detalle, "etiqueta"));
  li.append(crear("p", texto));
  if (url) li.append(enlace(accion, url));
  return li;
}

// Una imagen: al tocarla se abre en grande
function imagenSola(src, descripcion) {
  const img = crear("img");
  img.src = src;
  img.alt = descripcion;
  const ampliar = enlace("", src);
  ampliar.target = "_blank";
  ampliar.className = "captura";
  ampliar.append(img);
  return ampliar;
}

// Varias imágenes: pasan solas cada 4 segundos, con botones para pausar y avanzar
function carrusel(imagenes, descripcion) {
  const marco = crear("div", "", "carrusel");
  const visor = crear("a", "", "carrusel-visor");
  visor.target = "_blank";
  const fotos = imagenes.map((src, i) => {
    const img = crear("img");
    img.src = src;
    img.alt = `${descripcion} (${i + 1} de ${imagenes.length})`;
    return img;
  });
  visor.append(...fotos);

  const numero = crear("span");
  let actual = 0;
  let reloj = null;
  let enMarcha = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  let encima = false;  // mouse o teclado sobre la imagen
  let aLaVista = false;

  function mostrar(i) {
    actual = (i + fotos.length) % fotos.length;
    fotos.forEach((foto, n) => {
      foto.classList.toggle("activa", n === actual);
      foto.setAttribute("aria-hidden", n !== actual);
    });
    visor.href = imagenes[actual];
    numero.textContent = `${actual + 1} / ${fotos.length}`;
  }

  function programar() {
    clearInterval(reloj);
    if (enMarcha && aLaVista && !encima) reloj = setInterval(() => mostrar(actual + 1), 4000);
    pausa.textContent = enMarcha ? "Pausar" : "Reproducir";
  }

  function control(texto, accion) {
    const b = crear("button", texto);
    b.type = "button";
    b.addEventListener("click", () => { accion(); programar(); });
    return b;
  }

  const anterior = control("Anterior", () => mostrar(actual - 1));
  const pausa = control("", () => { enMarcha = !enMarcha; });
  const siguiente = control("Siguiente", () => mostrar(actual + 1));
  const controles = crear("div", "", "controles");
  controles.append(anterior, pausa, siguiente, numero);

  const detener = (valor) => { encima = valor; programar(); };
  visor.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") detener(true); });
  visor.addEventListener("pointerleave", () => detener(false));
  visor.addEventListener("focus", () => { if (visor.matches(":focus-visible")) detener(true); });
  visor.addEventListener("blur", () => detener(false));

  // Empieza recién cuando se ve en pantalla, desde la primera imagen
  new IntersectionObserver(([e]) => { aLaVista = e.isIntersecting; programar(); }, { threshold: 0.4 })
    .observe(marco);

  mostrar(0);
  programar();
  marco.append(visor, controles);
  return marco;
}

// Un curso con varias presentaciones: cada una con sus imágenes, título y texto
function conPresentaciones(li, presentaciones) {
  const lista = crear("ul", "", "presentaciones");
  lista.append(...presentaciones.map((p) => {
    const item = crear("li");
    item.append(carrusel(p.imagenes, "Diapositiva de " + p.titulo), crear("h4", p.titulo), crear("p", p.texto));
    return item;
  }));
  li.classList.add("curso-amplio");
  li.append(lista);
  return li;
}

// Con imágenes: la ficha ocupa todo el ancho, imagen a la izquierda y texto a la derecha
function conImagen(li, imagenes, descripcion) {
  const lista = [].concat(imagenes || []).filter(Boolean);
  if (!lista.length) return li;

  const info = crear("div");
  info.append(...li.childNodes);
  li.classList.add("con-captura");
  li.append(lista.length > 1 ? carrusel(lista, descripcion) : imagenSola(lista[0], descripcion), info);
  return li;
}

publicar("lista-desarrollos", DATOS.desarrollos, (d) =>
  conImagen(tarjeta(d.titulo, d.estado, d.texto, d.enlace, "Más información"),
    d.imagen, "Captura de pantalla: " + d.titulo));
publicar("lista-cursos", DATOS.cursos, (c) => {
  const li = tarjeta(c.titulo, c.detalle, c.texto, c.inscripcion || c.classroom,
    c.inscripcion ? "Información e inscripción" : "Ir a Classroom");
  if (c.presentaciones) return conPresentaciones(li, c.presentaciones);
  return conImagen(li, c.imagenes, "Imagen de " + c.titulo);
});
publicar("lista-charlas", DATOS.charlas, (c) =>
  tarjeta(c.titulo, c.detalle, c.texto, c.youtube, "Ver en YouTube"));

publicar("lista-investigacion", DATOS.investigacion, (t) => {
  const li = crear("li");
  li.append(t.enlace ? enlace(t.titulo, t.enlace) : crear("strong", t.titulo), crear("span", real(t.detalle)));
  return li;
});

llenar("lista-logos", DATOS.logos, (l) => {
  const li = crear("li");
  const img = crear("img");
  img.src = l.imagen;
  img.alt = l.nombre;
  if (l.enlace) {
    const a = enlace("", l.enlace);
    a.append(img);
    li.append(a);
  } else {
    li.append(img);
  }
  return li;
});
document.getElementById("logos").hidden = DATOS.logos.length === 0;

llenar("lista-campanas", DATOS.campanas, (x) => {
  const li = crear("li", "", "campana");
  const img = crear("img");
  img.src = x.imagen;
  img.alt = x.titulo;
  const conLogo = enlace("", x.enlace);
  conLogo.append(img);
  const info = crear("div");
  const boton = enlace(x.boton, x.enlace);
  boton.className = "boton";
  info.append(crear("h2", x.titulo), crear("p", x.texto), boton);
  li.append(conLogo, info);
  return li;
});
document.getElementById("campanas").hidden = DATOS.campanas.length === 0;

const c = DATOS.contacto;
const medios = [
  c.email && ["Correo", c.email, "mailto:" + c.email],
  c.whatsapp && ["WhatsApp", "+" + c.whatsapp, "https://wa.me/" + c.whatsapp],
  c.linkedin && ["LinkedIn", "Ver perfil", c.linkedin],
  c.instagram && ["Instagram", "Ver perfil", c.instagram],
  c.youtube && ["YouTube", "Ver canal", c.youtube],
  c.ciudad && ["Ubicación", c.ciudad, ""],
].filter(Boolean);

llenar("lista-contacto", medios, ([medio, texto, url]) => {
  const li = crear("li");
  li.append(crear("span", medio), url ? enlace(texto, url) : crear("strong", texto));
  return li;
});

// Menú en pantallas chicas
const boton = document.querySelector(".menu-boton");
const menu = document.getElementById("menu");

function abrirMenu(abrir) {
  menu.classList.toggle("abierto", abrir);
  boton.setAttribute("aria-expanded", abrir);
}

boton.addEventListener("click", () => abrirMenu(!menu.classList.contains("abierto")));
menu.addEventListener("click", (e) => { if (e.target.tagName === "A") abrirMenu(false); });

// Los datos se dibujan después de cargar la página: reubicar si la dirección trae #sección
if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
