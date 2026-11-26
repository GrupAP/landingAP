/* Interacciones: tema, menú, nav, reveals, contadores, manifiesto. */
(function () {
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Tema
  document.getElementById("themeToggle").addEventListener("click", () => {
    const light = root.dataset.theme !== "light";
    if (light) root.dataset.theme = "light";
    else delete root.dataset.theme;
    localStorage.setItem("theme", light ? "light" : "dark");
  });

  // Menú móvil
  const menuBtn = document.getElementById("menuBtn");
  const links = document.getElementById("navLinks");
  menuBtn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") links.classList.remove("open");
  });

  // Nav sólida al hacer scroll
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("nav--solid", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Título del hero letra por letra
  const title = document.getElementById("heroTitle");
  let idx = 0;
  title.querySelectorAll("*").length; // asegura render
  const wrap = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        [...n.textContent].forEach((ch) => {
          const s = document.createElement("span");
          s.className = "char";
          s.style.setProperty("--i", idx++);
          s.textContent = ch;
          frag.appendChild(s);
        });
        n.replaceWith(frag);
      } else wrap(n);
    });
  };
  wrap(title);
  requestAnimationFrame(() => title.classList.add("in"));

  // Contadores
  const count = (el) => {
    const target = +el.dataset.count;
    if (reduce) return (el.textContent = target);
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min((t - t0) / 1200, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // Reveals
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        e.target.querySelectorAll("[data-count]").forEach(count);
        io.unobserve(e.target);
      }),
    { threshold: 0.15 }
  );
  window.GRUPAP_observe = () =>
    document.querySelectorAll(".reveal:not(.in), .stats:not(.in)").forEach((el) => io.observe(el));
  window.GRUPAP_observe();

  // Manifiesto: se ilumina la línea al centro de la pantalla
  const lines = document.querySelectorAll(".mline");
  const lightLines = () => {
    const mid = window.innerHeight * 0.55;
    lines.forEach((l) => {
      const r = l.getBoundingClientRect();
      l.classList.toggle("lit", r.top < mid);
    });
  };
  window.addEventListener("scroll", lightLines, { passive: true });
  lightLines();
})();
