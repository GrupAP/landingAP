/* Pinta el contenido de window.GRUPAP en la página. */
(function () {
  const D = window.GRUPAP;
  const $ = (id) => document.getElementById(id);
  const esc = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const MESES = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];
  const fecha = (f) => {
    const [y, m] = String(f).split("-");
    return m ? `${MESES[+m - 1]} ${y}` : y;
  };
  const TIPOS = { todos: "Todas", hackaton: "Hackatones", concurso: "Concursos", evento: "Eventos" };
  const RESULTADOS = { primero: "1.er lugar", segundo: "2.º lugar", tercero: "3.er lugar", top3: "Top 3", destacada: "Destacados", finalistas: "Finalistas", participantes: "Participantes" };
  const sello = (r) => `<span class="stamp stamp--${esc(r)}">${esc(RESULTADOS[r] || r)}</span>`;
  const ICON_REPO = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.42c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>`;
  const ICON_NEWS = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" d="M4 5h13v14H6a2 2 0 0 1-2-2V5Zm13 4h3v8a2 2 0 0 1-2 2M7 9h7M7 13h7M7 16h4"/></svg>`;
  const enlace = (url, icon, label) =>
    url
      ? `<a class="link-icon" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${label}" title="${label}">${icon}</a>`
      : `<span class="link-icon link-icon--empty" title="${label}: pendiente">${icon}</span>`;
  const enlaces = (x) =>
    `<div class="links">${enlace(x.repo, ICON_REPO, "Repositorio de la solución")}${enlace(x.noticia, ICON_NEWS, "Noticia o publicación")}</div>`;

  // Hero
  $("heroLema").textContent = D.lema;
  $("heroBajada").textContent = D.bajada;

  // Stats calculadas
  const p = D.participaciones;
  const stats = [
    [p.length, "Misiones"],
    [p.filter((x) => x.resultado === "primero").length, "Primeros lugares"],
    [p.filter((x) => ["primero", "segundo", "tercero", "top3"].includes(x.resultado)).length, "Podios"],
    [D.integrantes.length, "Integrantes"],
  ];
  $("stats").innerHTML = stats
    .map(([n, l]) => `<div class="stat"><dt class="mono">${esc(l)}</dt><dd data-count="${n}">0</dd></div>`)
    .join("");

  // Manifiesto
  $("manifiesto").innerHTML = D.manifiesto.map((l) => `<p class="mline">${esc(l)}</p>`).join("");

  // Timeline + filtros
  const ordenadas = [...p].sort((a, b) => b.fecha.localeCompare(a.fecha));
  const tiposPresentes = ["todos", ...new Set(p.map((x) => x.tipo))];
  $("filters").innerHTML = tiposPresentes
    .map((t, i) => `<button role="tab" data-tipo="${t}" aria-selected="${i === 0}">${TIPOS[t] || t}</button>`)
    .join("");

  function pintarTimeline(tipo) {
    const lista = tipo === "todos" ? ordenadas : ordenadas.filter((x) => x.tipo === tipo);
    $("timeline").innerHTML = lista
      .map(
        (x, i) => `
      <li class="mission reveal${x.portada ? " mission--foto" : ""}">
        <div class="mission__meta mono">
          <span>MISIÓN ${String(lista.length - i).padStart(2, "0")}</span>
          <span>${fecha(x.fecha)}</span>
        </div>
        ${x.portada ? `<img class="mission__img" src="img/eventos/${esc(x.carpeta)}/${esc(x.portada)}" style="object-position:${esc(x.portadaPos || "center")}" alt="${esc(x.evento)} ${esc(x.fecha)}" loading="lazy" />` : ""}
        <div class="mission__body">
          <p class="mono mission__type">// ${esc(x.tipo)}</p>
          <h3>${esc(x.evento)}</h3>
          <p>${esc(x.resumen)}</p>
          <p class="mono mission__rol">ROL: ${esc(x.rol)}</p>
          ${enlaces(x)}
        </div>
        ${sello(x.resultado)}
      </li>`
      )
      .join("");
    window.GRUPAP_observe && window.GRUPAP_observe();
  }
  pintarTimeline("todos");
  $("filters").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    $("filters").querySelectorAll("button").forEach((x) => x.setAttribute("aria-selected", x === b));
    pintarTimeline(b.dataset.tipo);
  });

  // Logros destacados
  $("logros").innerHTML = p
    .filter((x) => x.destacado)
    .sort((a, b) => a.destacado - b.destacado)
    .map(
      (x, i) => `
    <article class="logro reveal${x.portada ? " logro--foto" : ""}">
      ${x.portada ? `<img class="logro__bg" src="img/eventos/${esc(x.carpeta)}/${esc(x.portada)}" style="object-position:${esc(x.portadaPos || "center")}" alt="" loading="lazy" />` : ""}
      <span class="logro__num mono">${String(i + 1).padStart(2, "0")}</span>
      <p class="logro__metric">${esc(x.metrica)}</p>
      <p class="mono logro__mtext">${esc(x.metricaTexto)}</p>
      <h3>${esc(x.evento)}</h3>
      <p>${esc(x.resumen)}</p>
      ${enlaces(x)}
      ${sello(x.resultado)}
    </article>`
    )
    .join("");

  $("projects").innerHTML = D.proyectos
    .map(
      (x) => `
    <article class="project reveal">
      <p class="mono project__status">${esc(x.estado)}</p>
      <h3>${esc(x.nombre)}</h3>
      <p class="project__pitch">${esc(x.frase)}</p>
      <a class="btn" href="${esc(x.enlace)}" target="_blank" rel="noopener" aria-label="Abrir ${esc(x.nombre)}">Abrir ↗</a>
    </article>`
    )
    .join("");

  // Fortalezas
  $("skills").innerHTML = D.fortalezas
    .map(
      (f, i) => `
    <li class="skill reveal">
      <div class="skill__head">
        <span class="mono">${String(i + 1).padStart(2, "0")}</span>
        <h3>${esc(f.titulo)}</h3>
        <span class="mono accent">${f.nivel}</span>
      </div>
      <div class="bar"><span style="--w:${f.nivel}%"></span></div>
      <p>${esc(f.texto)}</p>
    </li>`
    )
    .join("");

  // Escuadrón
  const iniciales = (n) => n.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  $("team").innerHTML = D.integrantes
    .map(
      (m, i) => `
    <article class="badge reveal" tabindex="0">
      <div class="badge__inner">
        <div class="badge__front">
          <p class="mono badge__id">ID-${String(i + 1).padStart(3, "0")}</p>
          <div class="badge__photo">${
            m.foto ? `<img src="${esc(m.foto)}" alt="${esc(m.nombre)}" loading="lazy" style="object-position:${esc(m.posicion || "center")};transform:scale(${+m.zoom || 1});transform-origin:${esc(m.posicion || "center")}" />` : `<span>${esc(iniciales(m.nombre))}</span>`
          }</div>
          <h3>${esc(m.nombre)}</h3>
          <p class="mono accent">${esc(m.rol)}</p>
        </div>
        <div class="badge__back">
          <p class="mono">ESPECIALIDAD</p>
          <p class="badge__spec">${m.especialidad.split("·").map((x) => `<span>${esc(x.trim())}</span>`).join("")}</p>
          <div class="mono badge__links">
            ${m.github ? `<a href="${esc(m.github)}" target="_blank" rel="noopener">GitHub ↗</a>` : ""}
            ${m.linkedin ? `<a href="${esc(m.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>` : ""}
          </div>
        </div>
      </div>
    </article>`
    )
    .join("");

  // Stack (duplicado para loop infinito)
  const items = D.stack.map((s) => `<span>${esc(s)}</span><span class="accent">/</span>`).join("");
  $("stack").innerHTML = items + items;

  // Galería
  const fotosEventos = p.flatMap((x) =>
    (x.fotos || []).map((f) => ({ src: `img/eventos/${x.carpeta}/${f}`, alt: `${x.evento} ${x.fecha}` }))
  );
  $("gallery").innerHTML = [...D.galeria, ...fotosEventos]
    .map((g, i) => `<figure class="reveal g${i % 5}"><img src="${esc(g.src)}" alt="${esc(g.alt)}" loading="lazy" /></figure>`)
    .join("");

  // Contacto
  const c = D.contacto;
  $("ctaMail").textContent = c.correo;
  $("ctaMail").href = `mailto:${c.correo}`;
  $("ctaLinks").innerHTML = ["instagram", "github", "linkedin"].filter((k) => c[k] && c[k] !== "#")
    .map((k) => `<a href="${esc(c[k])}" target="_blank" rel="noopener">${k.toUpperCase()} ↗</a>`)
    .join("");
  $("year").textContent = new Date().getFullYear();
})();
