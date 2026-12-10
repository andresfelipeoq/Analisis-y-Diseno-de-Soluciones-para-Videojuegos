"use strict";
const $ = (s, r = document) => r.querySelector(s);
const h = (tag, props = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const k in props) {
    if (k === "class") e.className = props[k];
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), props[k]);
    else e.setAttribute(k, props[k]);
  }
  kids.flat().forEach(c => e.append(c instanceof Node ? c : document.createTextNode(c)));
  return e;
};
const chips = (opts, cb) => {
  const row = h("div", { class: "row" });
  opts.forEach((o, i) => {
    const b = h("button", { class: "chip", type: "button", onclick: () => {
      row.querySelectorAll(".chip").forEach(x => x.classList.remove("on"));
      b.classList.add("on"); cb(o, i);
    } }, o);
    row.append(b);
  });
  return row;
};

/* ---------- XP / gamificación ---------- */
let xp = 0;
const addXP = n => {
  xp += n;
  $("#xpfill").style.width = Math.min(100, xp % 100) + "%";
  $("#xptext").textContent = "Nivel " + (Math.floor(xp / 100) + 1) + " - " + xp + " XP";
};

/* ---------- Widgets interactivos ---------- */
const W = {};

W.genre = () => {
  const G = {
    "Acción": ["Combate, esquiva, reflejos", "Tensión y ritmo rápido", "Desafío y maestría"],
    "RPG": ["Progreso de nivel, inventario, misiones", "Construcción de personaje y decisiones", "Fantasía y narrativa"],
    "Estrategia": ["Gestión de recursos y turnos", "Planeación a largo plazo", "Descubrimiento y dominio"],
    "Puzzle": ["Reglas simples con combinaciones", "Experimentación y aha", "Claridad visual y calma"],
    "Roguelike": ["Muerte permanente y generación procedural", "Riesgo, mejora y rejugabilidad", "Sorpresa y desafío"]
  };
  const P = {
    "PC": "Teclado y mouse, pantallas amplias, sesiones largas y mods.",
    "Consola": "Gamepad, sala de estar, certificaciones de plataforma y rendimiento estable.",
    "Móvil": "Pantalla táctil, sesiones cortas, una mano, batería y conexión variable."
  };
  let g = "Acción", p = "PC";
  const out = h("div", { class: "out" });
  const draw = () => { const d = G[g]; out.replaceChildren(h("b", {}, g + " en " + p), h("br"), "Mecánicas: " + d[0] + ".", h("br"), "Dinámicas: " + d[1] + ".", h("br"), "Estética: " + d[2] + ".", h("br"), "Plataforma: " + P[p]); };
  draw();
  return h("div", {}, h("h4", {}, "Combina género y plataforma"), chips(Object.keys(G), v => { g = v; draw(); }), chips(Object.keys(P), v => { p = v; draw(); }), out);
};

W.life = () => {
  const F = {
    "Concepto": "Análisis: investigar mercado y jugador. Diseño: definir fantasía y pilares.",
    "Preproducción": "Análisis: requisitos y riesgos. Diseño: prototipo, GDD y arquitectura base.",
    "Producción": "Análisis: seguimiento de métricas. Diseño: contenido, niveles e interfaz.",
    "Pruebas": "Análisis: datos de playtest y errores. Diseño: balance y ajustes.",
    "Lanzamiento": "Análisis: expectativas y reseñas. Diseño: tutorial, onboarding y pulido.",
    "Operación en vivo": "Análisis: telemetría y retención. Diseño: eventos, temporadas y mejoras."
  };
  const out = h("div", { class: "out" }, "Selecciona una fase.");
  return h("div", {}, h("h4", {}, "Recorre el ciclo de vida"), chips(Object.keys(F), v => out.textContent = F[v]), out);
};

W.req = () => {
  const age = h("select", {}, ["8 a 12", "13 a 17", "18 a 30", "31 o más"].map(x => h("option", {}, x)));
  const ctx = h("select", {}, ["Trayecto en bus", "Casa con amigos", "Descanso corto", "Torneo competitivo"].map(x => h("option", {}, x)));
  const pref = h("select", {}, ["Historia", "Competencia", "Creatividad", "Relajación"].map(x => h("option", {}, x)));
  const out = h("div", { class: "out" });
  const R = { "Historia": "Escenas saltables y guardado automático", "Competencia": "Emparejamiento justo y tablas de clasificación", "Creatividad": "Herramientas de edición y compartir creaciones", "Relajación": "Sin límite de tiempo y música ajustable" };
  const C = { "Trayecto en bus": "partidas de menos de 5 minutos y modo sin conexión", "Casa con amigos": "multijugador local y chat de voz", "Descanso corto": "pausa inmediata y reanudación rápida", "Torneo competitivo": "latencia baja y modo espectador" };
  const draw = () => out.replaceChildren(h("b", {}, "Requisitos derivados:"), h("br"), "1. " + R[pref.value], h("br"), "2. Debe incluir " + C[ctx.value], h("br"), "3. Contenido y lenguaje adecuados para " + age.value + " años", h("br"), "4. Opciones de accesibilidad: subtítulos, daltonismo y controles remapeables");
  [age, ctx, pref].forEach(s => s.addEventListener("change", draw)); draw();
  return h("div", {}, h("h4", {}, "Perfil del jugador"), h("label", {}, "Edad"), age, h("label", {}, "Contexto de uso"), ctx, h("label", {}, "Preferencia"), pref, out);
};

W.story = () => {
  const a = h("input", { placeholder: "saltar sobre enemigos", value: "guardar mi progreso" });
  const b = h("input", { placeholder: "no perder mi avance", value: "no perder mi avance" });
  const list = h("div", { class: "out" }, "Tus historias aparecerán aquí.");
  let n = 0;
  const add = h("button", { class: "wb", type: "button", onclick: () => {
    if (!a.value.trim()) return;
    if (n++ === 0) list.replaceChildren();
    list.append(h("p", {}, "HU-" + n + ": Como jugador quiero " + a.value.trim() + " para " + (b.value.trim() || "disfrutar más") + ". Criterio: se verifica en una prueba de jugador."));
  } }, "Agregar historia");
  return h("div", {}, h("h4", {}, "Generador de historias de jugador"), h("label", {}, "Quiero"), a, h("label", {}, "Para"), b, h("div", { class: "row" }, add), list);
};

W.system = () => {
  const S = {
    "Personajes": "Protagonista con salto doble, enemigos patrulleros y un jefe final con tres fases.",
    "Reglas": "Tres vidas, el daño por contacto quita un corazón, la meta requiere la llave.",
    "Escenarios": "Bosque, cueva y ciudad flotante con dificultad creciente.",
    "Interfaz": "HUD con corazones, monedas, mapa mínimo y menú de pausa.",
    "Recursos": "Monedas, llaves, pociones y mejoras que se gastan en la tienda."
  };
  const out = h("div", { class: "out" }, "Elige un elemento de un juego de plataformas.");
  return h("div", {}, h("h4", {}, "Anatomía de un sistema de juego"), chips(Object.keys(S), v => out.textContent = S[v]), out);
};

W.flow = () => {
  const hp = h("input", { type: "range", min: 0, max: 100, value: 60 });
  const key = h("input", { type: "checkbox" });
  const en = h("input", { type: "checkbox", checked: "" });
  const out = h("div", { class: "out" });
  const draw = () => {
    const v = +hp.value; let r;
    if (v <= 0) r = "Vida 0, Derrota";
    else if (en.checked && v < 30) r = "Enemigo cerca, vida baja, Huir y buscar botiquín";
    else if (en.checked) r = "Enemigo cerca, vida suficiente, Atacar";
    else if (key.checked) r = "Sin enemigos, tiene llave, Abrir puerta y Victoria";
    else r = "Sin enemigos, sin llave, Explorar";
    out.textContent = "Vida " + v + ": " + r;
  };
  [hp, key, en].forEach(x => x.addEventListener("input", draw)); draw();
  return h("div", {}, h("h4", {}, "Diagrama de decisiones de una IA enemiga"), h("label", {}, "Vida del jugador"), hp, h("label", {}, "Hay enemigo cerca"), en, h("label", {}, "Tiene llave"), key, out);
};

W.level = () => {
  const names = ["", "M", "E", "F", "I"], desc = ["vacío", "muro", "enemigo", "meta", "inicio"];
  const t = Array(60).fill(0), g = h("div", { class: "grid" }), info = h("div", { class: "out" });
  const upd = () => info.textContent = "Muros: " + t.filter(x => x == 1).length + " | Enemigos: " + t.filter(x => x == 2).length + " | Meta: " + t.filter(x => x == 3).length + " | Inicio: " + t.filter(x => x == 4).length + (t.includes(3) && t.includes(4) ? " | Nivel jugable" : " | Falta inicio o meta");
  t.forEach((_, i) => {
    const b = h("button", { class: "tile", type: "button", "data-t": 0, "aria-label": "casilla " + i, onclick: () => { t[i] = (t[i] + 1) % 5; b.dataset.t = t[i]; b.textContent = names[t[i]]; upd(); } });
    g.append(b);
  });
  upd();
  return h("div", {}, h("h4", {}, "Boceto de nivel en baja fidelidad"), h("p", {}, "Toca cada casilla para alternar: " + desc.join(", ") + "."), g, info);
};

W.states = () => {
  const T = { "Inicio": ["Jugando"], "Jugando": ["Pausa", "Victoria", "Derrota"], "Pausa": ["Jugando", "Inicio"], "Victoria": ["Inicio", "Jugando"], "Derrota": ["Jugando", "Inicio"] };
  let cur = "Inicio";
  const map = h("div", { class: "row" }), btns = h("div", { class: "row" }), log = h("div", { class: "log" }, "Estado: Inicio");
  const draw = () => {
    map.replaceChildren(...Object.keys(T).map(s => h("span", { class: "node" + (s === cur ? " cur" : "") }, s)));
    btns.replaceChildren(...T[cur].map(s => h("button", { class: "wb", type: "button", onclick: () => { log.textContent += "\n" + cur + " -> " + s; cur = s; draw(); } }, "Ir a " + s)));
  };
  draw();
  return h("div", {}, h("h4", {}, "Máquina de estados del juego"), map, h("p", {}, "Transiciones permitidas desde el estado actual:"), btns, log);
};

W.ux = () => {
  const d = h("input", { type: "range", min: 0, max: 100, value: 50 }), s = h("input", { type: "range", min: 0, max: 100, value: 50 });
  const out = h("div", { class: "out" });
  const draw = () => {
    const x = d.value - s.value;
    out.textContent = Math.abs(x) <= 15 ? "Zona de flow: reto y habilidad en equilibrio. Mantén feedback claro." : x > 15 ? "Ansiedad: el reto supera la habilidad. Añade tutorial, ayudas o reduce la dificultad." : "Aburrimiento: la habilidad supera el reto. Sube la dificultad o introduce mecánicas nuevas.";
  };
  [d, s].forEach(x => x.addEventListener("input", draw)); draw();
  return h("div", {}, h("h4", {}, "Curva de dificultad y flow"), h("label", {}, "Dificultad del juego"), d, h("label", {}, "Habilidad del jugador"), s, out);
};

W.hud = () => {
  let hp = 100, sc = 0;
  const bar = h("div", { class: "bar hp" }, h("div")), txt = h("div", { class: "out" }), box = h("div");
  const draw = () => { bar.firstChild.style.width = hp + "%"; txt.textContent = hp > 0 ? "Vida " + hp + " | Puntos " + sc : "Fin de partida con " + sc + " puntos. Pulsa Reiniciar."; };
  const act = (fn, shake) => () => { fn(); if (shake) { box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake"); } draw(); };
  draw();
  box.append(bar, txt);
  return h("div", {}, h("h4", {}, "HUD con feedback inmediato"), box, h("div", { class: "row" },
    h("button", { class: "wb", type: "button", onclick: act(() => { if (hp > 0) hp = Math.max(0, hp - 25); }, true) }, "Recibir daño"),
    h("button", { class: "wb", type: "button", onclick: act(() => { if (hp > 0) hp = Math.min(100, hp + 20); }) }, "Curar"),
    h("button", { class: "wb", type: "button", onclick: act(() => { if (hp > 0) sc += 100; }) }, "Moneda"),
    h("button", { class: "wb", type: "button", onclick: act(() => { hp = 100; sc = 0; }) }, "Reiniciar")));
};

W.controls = () => {
  const M = { w: "Mover arriba", a: "Mover izquierda", s: "Mover abajo", d: "Mover derecha", arrowup: "Mover arriba", arrowleft: "Mover izquierda", arrowdown: "Mover abajo", arrowright: "Mover derecha", " ": "Saltar", escape: "Pausa", enter: "Confirmar" };
  const out = h("div", { class: "out" }, "Haz clic en la zona y presiona teclas.");
  const zone = h("div", { class: "out", tabindex: "0", style: "text-align:center;cursor:pointer;border:2px solid var(--sky)" }, "Zona de teclado: WASD, flechas, espacio, Esc");
  zone.addEventListener("keydown", e => { e.preventDefault(); out.textContent = "Teclado: " + (M[e.key.toLowerCase()] || "Sin acción asignada para " + e.key); });
  const touch = h("div", { class: "row" }, ["Izquierda", "Derecha", "Saltar"].map(n => h("button", { class: "wb", type: "button", onclick: () => out.textContent = "Pantalla táctil: " + n }, n)));
  window.addEventListener("gamepadconnected", e => out.textContent = "Gamepad conectado: " + e.gamepad.id);
  return h("div", {}, h("h4", {}, "Probador de controles"), zone, touch, out);
};

W.proto = () => {
  const S = { "Inicio": ["Jugar", "Opciones"], "Opciones": ["Volver"], "Juego": ["Pausa"], "Pausa": ["Continuar", "Salir"] };
  const go = { "Jugar": "Juego", "Opciones": "Opciones", "Volver": "Inicio", "Pausa": "Pausa", "Continuar": "Juego", "Salir": "Inicio" };
  let cur = "Inicio", path = ["Inicio"];
  const phone = h("div", { class: "phone" }), crumb = h("div", { class: "out" });
  const draw = () => {
    phone.replaceChildren(h("b", {}, cur), ...S[cur].map(b => h("button", { class: "wb", type: "button", onclick: () => { cur = go[b]; path.push(cur); draw(); } }, b)));
    crumb.textContent = "Flujo: " + path.slice(-6).join(" > ");
  };
  draw();
  return h("div", {}, h("h4", {}, "Prototipo navegable de pantallas"), phone, crumb);
};

W.gdd = () => {
  const secs = { "Concepto": "Idea central y pilares", "Público": "Perfil y plataforma", "Mecánicas": "Reglas y bucle de juego", "Narrativa": "Mundo y personajes", "Arte": "Estilo visual", "Audio": "Música y efectos", "Niveles": "Progresión", "Monetización": "Modelo de negocio", "Técnica": "Motor y requisitos", "Cronograma": "Hitos" };
  const done = new Set(), pb = h("div", { class: "bar" }, h("div")), msg = h("div", { class: "out" });
  const draw = () => { const p = Math.round(done.size * 10); pb.firstChild.style.width = p + "%"; msg.textContent = "GDD completado: " + p + "%" + (p === 100 ? ". Documento listo para revisión del equipo." : ""); };
  draw();
  return h("div", {}, h("h4", {}, "Constructor de GDD"), h("div", { class: "row" }, Object.keys(secs).map(k => {
    const b = h("button", { class: "chip", type: "button", title: secs[k], onclick: () => { done.has(k) ? done.delete(k) : done.add(k); b.classList.toggle("on"); draw(); } }, k); return b;
  })), pb, msg);
};

W.kanban = () => {
  const N = ["Por hacer", "En curso", "Hecho"];
  const cards = [["Diseño", "Mapa del nivel 1"], ["Programación", "Movimiento del jugador"], ["Arte", "Sprites del héroe"], ["Sonido", "Música del menú"], ["Pruebas", "Playtest con 5 usuarios"]].map(c => ({ tag: c[0], t: c[1], c: 0 }));
  const wrap = h("div", { class: "cols" });
  const draw = () => wrap.replaceChildren(...N.map((n, i) => h("div", { class: "col" }, h("h5", {}, n + " (" + cards.filter(x => x.c === i).length + ")"),
    ...cards.filter(x => x.c === i).map(x => h("button", { class: "card", type: "button", onclick: () => { x.c = (x.c + 1) % 3; draw(); } }, h("span", { class: "tag" }, x.tag), x.t)))));
  draw();
  return h("div", {}, h("h4", {}, "Tablero de tareas"), h("p", {}, "Toca una tarjeta para moverla a la siguiente columna."), wrap);
};

W.scrum = () => {
  let day = 0, left = 20; const hist = [20];
  const burn = h("div", { class: "burn" }), out = h("div", { class: "out" });
  const draw = () => {
    burn.replaceChildren(...Array.from({ length: 11 }, (_, i) => h("i", { style: "height:" + (hist[i] !== undefined ? hist[i] * 5 : 0) + "%;" + (hist[i] === undefined ? "background:var(--pale)" : "") })));
    out.textContent = "Día " + day + " de 10 | Puntos pendientes: " + left + (day === 10 ? (left === 0 ? " | Meta del sprint cumplida" : " | Sobró trabajo: revisar alcance en la retrospectiva") : "");
  };
  draw();
  return h("div", {}, h("h4", {}, "Simulador de sprint (burndown)"), burn, out, h("div", { class: "row" },
    h("button", { class: "wb", type: "button", onclick: () => { if (day >= 10) return; day++; left = Math.max(0, left - (1 + Math.floor(Math.random() * 3))); hist.push(left); draw(); } }, "Avanzar un día"),
    h("button", { class: "wb", type: "button", onclick: () => { day = 0; left = 20; hist.length = 0; hist.push(20); draw(); } }, "Nuevo sprint")));
};

W.git = () => {
  let id = 0, cur = "main"; const B = { main: [] };
  const log = h("div", { class: "log" });
  const draw = () => log.textContent = "Rama actual: " + cur + "\n" + Object.keys(B).map(b => b + ": " + (B[b].map(c => "#" + c).join(" - ") || "sin commits")).join("\n");
  const bt = (l, f) => h("button", { class: "wb", type: "button", onclick: () => { f(); draw(); } }, l);
  draw();
  return h("div", {}, h("h4", {}, "Simulador de control de versiones"), h("div", { class: "row" },
    bt("Commit", () => B[cur].push(++id)),
    bt("Crear rama feature", () => { if (!B.feature) B.feature = [...B[cur]]; cur = "feature"; }),
    bt("Cambiar de rama", () => { const k = Object.keys(B); cur = k[(k.indexOf(cur) + 1) % k.length]; }),
    bt("Merge feature a main", () => { if (B.feature) { B.feature.forEach(c => { if (!B.main.includes(c)) B.main.push(c); }); B.main.sort((a, b) => a - b); cur = "main"; } })), log);
};

/* ---------- Contenido ---------- */
const MODULES = [
  { title: "Introducción al análisis y diseño de soluciones para videojuegos", desc: "Género, ciclo de vida, requisitos e historias de jugador.",
    topics: [
      { t: "Conceptos básicos de videojuegos", w: "genre", p: ["Todo videojuego se describe desde cinco ángulos: el género define las expectativas del jugador, las mecánicas son las reglas con las que actúa, las dinámicas son los comportamientos que aparecen al jugar, la estética es la emoción buscada y la plataforma condiciona controles, pantalla y duración de sesión. El marco MDA ayuda a conectar esas capas.", "Desde 2027 la frontera entre géneros se difumina: los juegos híbridos, los mundos con contenido generado por jugadores y los títulos que viajan entre PC, consola, móvil y la nube exigen pensar en varias plataformas desde el primer día. Entender estas bases permite decidir con criterio y no por moda."] },
      { t: "Rol del análisis y del diseño en el ciclo de vida", w: "life", p: ["El análisis reduce la incertidumbre: investiga quién jugará, qué problema resuelve el juego, qué riesgos técnicos existen y cuánto cuesta. El diseño transforma esas respuestas en decisiones concretas: reglas, sistemas, interfaz y estructura técnica. Ambos se repiten en cada fase, no solo al inicio.", "Hoy los equipos combinan prototipos rápidos, herramientas de IA generativa para explorar ideas y telemetría para validar. El valor del profesional está en formular buenas preguntas, descartar ideas a tiempo y conservar la visión mientras el juego evoluciona incluso después del lanzamiento."] },
      { t: "Identificación y documentación de requisitos", w: "req", p: ["Los requisitos nacen de dos fuentes: el cliente, que fija objetivos, presupuesto y plazos, y el jugador, que aporta edad, preferencias y contexto de uso. Se recogen con encuestas, entrevistas, observación y pruebas, y se documentan de forma verificable, priorizada y trazable.", "El futuro pide incluir desde el inicio accesibilidad, privacidad de datos, protección de menores, rendimiento en equipos modestos y sostenibilidad energética. Un requisito bien escrito evita sobrecostos, discusiones y rediseños tardíos."] },
      { t: "Casos de uso e historias de jugador", w: "story", p: ["Una historia de jugador se escribe con la forma Como jugador quiero algo para obtener un beneficio. Es breve, centrada en valor y se acompaña de criterios de aceptación. Los casos de uso, por su parte, describen la interacción paso a paso entre jugador y sistema, incluidos escenarios alternos y de error.", "Con herramientas asistidas por IA es fácil generar decenas de historias, pero el criterio humano decide cuáles aportan experiencia real. Escribir historias claras alinea a diseño, programación y arte, y facilita pruebas automáticas y de jugadores."] }
    ],
    tools: [["Google Forms", "Encuestas para conocer al público objetivo y recoger requisitos."], ["Miro", "Pizarra colaborativa para mapas de empatía, flujos y lluvia de ideas."], ["Trello", "Tableros para organizar historias y prioridades del equipo."]] },
  { title: "Modelado del juego y lógica de funcionamiento", desc: "Sistemas, diagramas, niveles y estados del juego.",
    topics: [
      { t: "Representación básica del sistema de juego", w: "system", p: ["Un sistema de juego se resume en personajes, reglas, escenarios, interfaz y recursos principales. Representarlos en un esquema o ficha permite ver qué existe, cómo se relaciona y qué falta antes de escribir una sola línea de código.", "Los juegos actuales incorporan personajes no jugables con comportamientos adaptativos y economías persistentes. Modelar bien el sistema permite incorporar esas piezas sin romper el equilibrio del juego."] },
      { t: "Modelado de mecánicas y lógica con diagramas", w: "flow", p: ["Los diagramas de flujo, de estados y de decisiones traducen una mecánica a un lenguaje que todo el equipo entiende. Un buen diagrama muestra entradas, condiciones, acciones y resultados, y deja evidentes los casos límite como vida en cero o inventario lleno.", "Estos esquemas son la base de árboles de comportamiento, scripts visuales y pruebas automatizadas. Dibujar antes de programar ahorra horas de depuración y facilita explicar la lógica a quien no programa."] },
      { t: "Bocetos y esquemas de niveles", w: "level", p: ["El diseño de niveles en baja fidelidad usa cuadrículas, formas simples y anotaciones para probar ritmo, dificultad, recorridos y puntos de interés. Se trabaja con papel, pizarra o herramientas gráficas y se descarta sin dolor.", "El blockout es hoy práctica estándar, y la generación procedural y las herramientas asistidas proponen variantes en segundos. El diseñador decide qué se queda, cuida la curva de aprendizaje y comprueba que la meta sea alcanzable."] },
      { t: "Estados del juego y sus transiciones", w: "states", p: ["Un juego siempre está en un estado: inicio, jugando, pausa, victoria o derrota. Cada estado define qué se muestra, qué entradas se aceptan y a qué estados se puede pasar. Las transiciones se activan por eventos del jugador o del sistema.", "Con partidas que se suspenden por llamadas, cambian de dispositivo o continúan en la nube, la gestión de estados es crítica. Una máquina de estados bien diseñada evita errores como pausar dos veces o ganar y perder al mismo tiempo."] }
    ],
    tools: [["Draw.io / Diagrams.net", "Diagramas de flujo y estados gratuitos, con exportación a imagen."], ["Figma", "Bocetos de interfaz y esquemas de niveles colaborativos."], ["Godot", "Motor de código abierto; su vista de escena sirve para visualizar el sistema."], ["Unity", "Referencia de la industria para entender escenas, objetos y componentes."]] },
  { title: "Diseño de interfaces y experiencia del jugador", desc: "Usabilidad, HUD, controles y prototipos navegables.",
    topics: [
      { t: "Usabilidad y experiencia del jugador", w: "ux", p: ["Un juego usable comunica objetivos con claridad, responde a cada acción con feedback visible y sonoro, aumenta la dificultad de forma progresiva y mantiene la motivación con recompensas significativas. El equilibrio entre reto y habilidad produce el estado de flow.", "La experiencia del jugador ya se mide con telemetría, mapas de calor y pruebas con voluntarios. Diseñar con accesibilidad, niveles de dificultad ajustables y mensajes claros amplía la audiencia y mejora la retención."] },
      { t: "Diseño de menús, HUD y pantallas", w: "hud", p: ["El HUD muestra la información vital sin tapar la acción: vida, puntuación, munición, mapa y objetivos. Los menús de inicio, opciones y pausa deben ser rápidos, coherentes y navegables con cualquier dispositivo.", "Las tendencias actuales incluyen HUD diegéticos integrados en el mundo, interfaces adaptables a pantalla y escalas de texto configurables. Una regla práctica: si el jugador debe pensar para entender la interfaz, hay que simplificarla."] },
      { t: "Patrones de interacción y controles", w: "controls", p: ["Cada dispositivo tiene su lenguaje: teclado y mouse ofrecen precisión, el gamepad comodidad y la pantalla táctil inmediatez pero sin botones físicos. Un buen diseño asigna acciones frecuentes a controles accesibles y permite remapear teclas.", "Con juego multiplataforma, realidad extendida, seguimiento de manos y mandos adaptativos, los controles deben pensarse como capas intercambiables. Probar con jugadores reales revela fricciones que el equipo ya no ve."] },
      { t: "Prototipado visual y flujo de navegación", w: "proto", p: ["Un prototipo visual muestra pantallas y conexiones entre ellas sin necesidad de lógica completa. Sirve para validar el flujo inicio, opciones, juego y pausa, y detectar callejones sin salida antes de invertir en arte final.", "Los prototipos se prueban con usuarios en minutos y se comparten con un enlace. Pasar de papel a Figma y luego a un prototipo de interfaz en el motor es una ruta eficiente y económica."] }
    ],
    tools: [["Figma", "Diseño y prototipado interactivo en equipo."], ["Adobe XD", "Prototipos de pantallas y flujos de navegación."], ["Godot / Unity", "Prototipos solo de interfaz y flujo, sin lógica final."]] },
  { title: "Planificación y gestión de proyectos de videojuegos", desc: "Visión, GDD, tareas, metodologías ágiles y control de versiones.",
    topics: [
      { t: "Visión, alcance, Game Concept y GDD", w: "gdd", p: ["El documento de concepto resume en una o dos páginas la idea, el público, el género y lo que hace único al juego. El GDD desarrolla ese concepto en secciones útiles y vivas: mecánicas, narrativa, arte, audio, niveles, técnica y cronograma.", "Hoy se prefieren GDD ligeros, enlazados y actualizados en la nube, con alcance claro y mínimo producto viable. Recortar alcance a tiempo es la habilidad que más proyectos pequeños salva."] },
      { t: "Organización del proyecto en tareas", w: "kanban", p: ["Un juego se divide en áreas: diseño, programación, arte, sonido y pruebas. Cada una se descompone en tareas pequeñas, con responsable, estimación y criterio de terminado, y se visualiza en un tablero.", "Para equipos pequeños, limitar el trabajo en curso evita cuellos de botella. Las integraciones con IA ya ayudan a estimar y resumir, pero la priorización sigue siendo una decisión de equipo."] },
      { t: "Metodologías ágiles: Scrum y Kanban", w: "scrum", p: ["Scrum organiza el trabajo en sprints cortos con planificación, reuniones diarias, revisión y retrospectiva. Kanban visualiza el flujo y limita el trabajo simultáneo. En videojuegos suelen combinarse: sprints para producción y tablero continuo para errores.", "La agilidad permite jugar el producto pronto, corregir rumbo y entregar valor sin esperar al final. El gráfico de burndown ayuda a ver si el equipo llegará a la meta del sprint."] },
      { t: "Trabajo colaborativo y control de versiones", w: "git", p: ["El control de versiones guarda la historia del proyecto, permite trabajar en ramas paralelas y fusionar cambios con seguridad. Commits pequeños con mensajes claros, ramas por funcionalidad y revisiones antes de integrar son las bases del trabajo en equipo.", "Los recursos pesados como arte y audio requieren estrategias específicas, como almacenamiento de archivos grandes o motores con archivos de escena legibles. Un repositorio ordenado vale tanto como un buen código."] }
    ],
    tools: [["Trello", "Tableros Kanban simples para equipos pequeños."], ["Jira", "Gestión de sprints, historias y errores a mayor escala."], ["GitHub / GitLab", "Repositorios, ramas, solicitudes de integración y automatización."], ["Google Drive / Docs", "Documentación compartida y GDD colaborativo."]] }
];

/* ---------- Renderizado ---------- */
const root = $("#modules");
MODULES.forEach((m, mi) => {
  const inner = h("div", { class: "inner" });
  m.topics.forEach(tp => {
    const wrap = h("div", { class: "widget" }, W[tp.w]());
    let used = false;
    wrap.addEventListener("click", () => { if (!used) { used = true; addXP(10); } });
    inner.append(h("article", { class: "topic" }, h("h3", {}, tp.t), tp.p.map(x => h("p", {}, x)), wrap));
  });
  const info = h("div", { class: "out" }, "Toca una herramienta para ver su uso.");
  inner.append(h("div", { class: "tools" }, h("h3", {}, "Herramientas sugeridas"), h("div", { class: "row" }, m.tools.map(t => h("button", { class: "chip", type: "button", onclick: () => info.textContent = t[0] + ": " + t[1] }, t[0]))), info));
  const btn = h("button", { class: "mod-btn", type: "button", "aria-expanded": "false" }, h("span", { class: "num" }, String(mi + 1)), h("span", {}, h("b", {}, m.title), h("small", {}, m.desc)), h("span", { class: "chev" }, "\u25BE"));
  const sec = h("section", { class: "module" }, btn, h("div", { class: "panel" }, inner));
  let seen = false;
  btn.addEventListener("click", () => {
    const o = sec.classList.toggle("open");
    btn.setAttribute("aria-expanded", o);
    if (o && !seen) { seen = true; addXP(40); }
  });
  root.append(sec);
});

/* ---------- Animación de aparición ---------- */
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } }), { threshold: .1 }) : null;
document.querySelectorAll(".module").forEach(el => io ? io.observe(el) : el.classList.add("show"));

/* ---------- Título tipo máquina de escribir ---------- */
(() => {
  const el = $("#title"), full = el.textContent; let i = 0;
  el.textContent = "";
  const tick = () => { el.textContent = full.slice(0, ++i); if (i < full.length) setTimeout(tick, 35); };
  tick();
})();

/* ---------- Fondo: píxeles flotantes ---------- */
(() => {
  const c = $("#bg"), x = c.getContext("2d"); let w, hgt, ps = [];
  const size = () => { w = c.width = innerWidth; hgt = c.height = innerHeight; ps = Array.from({ length: Math.min(60, Math.floor(w / 25)) }, () => ({ x: Math.random() * w, y: Math.random() * hgt, s: 6 + Math.random() * 14, v: .2 + Math.random() * .6, a: .1 + Math.random() * .25 })); };
  size(); addEventListener("resize", size);
  const loop = () => {
    x.clearRect(0, 0, w, hgt);
    ps.forEach(p => { p.y -= p.v; if (p.y < -20) { p.y = hgt + 20; p.x = Math.random() * w; } x.fillStyle = "rgba(14,165,233," + p.a + ")"; x.fillRect(p.x, p.y, p.s, p.s); });
    requestAnimationFrame(loop);
  };
  loop();
})();
