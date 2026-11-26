/* Pinta el contenido de window.GRUPAP en la página. */
(function () {
  const D = window.GRUPAP;
  const $ = (id) => document.getElementById(id);
  const esc = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const MESES = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];
  const fecha = (f) => {
    const [y, m] = f.split("-");
    return `${MESES[+m - 1]} ${y}`;
  };
  const TIPOS = { todos: "Todas", hackaton: "Hackatones", concurso: "Concursos", evento: "Eventos" };
  const sello = (r) => `<span class="stamp stamp--${esc(r)}">${esc(r)}</span>`;

  // Hero
  $("heroLema").textContent = D.lema;
  $("heroBajada").textContent = D.bajada;

  // Stats calculadas
  const p = D.participaciones;
  const stats = [
    [p.length, "Misiones"],
    [p.filter((x) => x.resultado === "ganadores").length, "Victorias"],
    [p.filter((x) => x.resultado !== "participantes").length, "Podios y finales"],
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
      <li class="mission reveal">
        <div class="mission__meta mono">
          <span>MISIÓN ${String(lista.length - i).padStart(2, "0")}</span>
          <span>${fecha(x.fecha)}</span>
        </div>
        <div class="mission__body">
          <p class="mono mission__type">// ${esc(x.tipo)}</p>
          <h3>${esc(x.evento)}</h3>
          <p>${esc(x.resumen)}</p>
          <p class="mono mission__rol">ROL: ${esc(x.rol)}</p>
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
    .map(
      (x, i) => `
    <article class="logro reveal">
      <span class="logro__num mono">${String(i + 1).padStart(2, "0")}</span>
      <p class="logro__metric">${esc(x.metrica)}</p>
      <p class="mono logro__mtext">${esc(x.metricaTexto)}</p>
      <h3>${esc(x.evento)}</h3>
      <p>${esc(x.resumen)}</p>
      ${sello(x.resultado)}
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
            m.foto ? `<img src="${esc(m.foto)}" alt="${esc(m.nombre)}" loading="lazy" />` : `<span>${esc(iniciales(m.nombre))}</span>`
          }</div>
          <h3>${esc(m.nombre)}</h3>
          <p class="mono accent">${esc(m.rol)}</p>
        </div>
        <div class="badge__back">
          <p class="mono">ESPECIALIDAD</p>
          <p class="badge__spec">${esc(m.especialidad)}</p>
          <div class="mono badge__links">
            <a href="${esc(m.github)}" target="_blank" rel="noopener">GitHub ↗</a>
            <a href="${esc(m.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>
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
  $("gallery").innerHTML = D.galeria
    .map((g, i) => `<figure class="reveal g${i % 5}"><img src="${esc(g.src)}" alt="${esc(g.alt)}" loading="lazy" /></figure>`)
    .join("");

  // Contacto
  const c = D.contacto;
  $("ctaMail").textContent = c.correo;
  $("ctaMail").href = `mailto:${c.correo}`;
  $("ctaLinks").innerHTML = ["instagram", "github", "linkedin"]
    .map((k) => `<a href="${esc(c[k])}" target="_blank" rel="noopener">${k.toUpperCase()} ↗</a>`)
    .join("");
  $("year").textContent = new Date().getFullYear();
})();
