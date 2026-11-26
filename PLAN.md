# Plan — Landing GrupAP

## 1. Objetivo
Pasar de una landing genérica de "oportunidades estudiantiles" a la **carta de presentación de GrupAP**: quiénes somos, qué hemos logrado juntos y por qué somos fuertes como equipo. Tono: épico, pero con datos reales.

**Mensaje central:** *"No somos un grupo de estudiantes. Somos un equipo que compite, construye y gana."* (ajústenlo a su voz)

## 2. Concepto visual: "Expediente de campaña"
Para que no se vea hecho con IA, hay que salir del molde típico (degradados, tarjetas redondeadas con íconos, glassmorphism, "✨"). Propuesta: **estética de bitácora de misiones / tablero de operaciones**, de tipo editorial:

- **Fondo oscuro protagonista** (`#020617` / `#0f172a`) y **esmeralda como luz de señal**, no como relleno.
- **Tipografía con carácter**:
  - Titulares: *Space Grotesk* o *Clash Display* (condensada, grande, en mayúsculas cuando corresponda).
  - Datos y etiquetas: *JetBrains Mono* (fechas, códigos tipo `MISIÓN 03 // HACKATÓN`).
  - Texto: *Inter*.
- **Rejilla visible y líneas finas de 1 px**, numeración grande (`01`, `02`…), esquinas rectas o con biselado en ángulo (no `rounded-2xl` en todo).
- **Detalle distintivo:** cada participación es una "misión" con sello (GANADORES, FINALISTAS, PARTICIPANTES), al estilo de una estampa de tinta en esmeralda.
- **Textura:** ruido o grano sutil sobre el fondo y fotos reales del equipo en duotono esmeralda/negro.
- **Movimiento con intención:** las palabras del titular aparecen de una en una, los contadores se animan al hacer scroll y la línea del timeline se dibuja. Nada de rebotes ni partículas.

### Paleta (se mantiene, solo cambia cómo se usa)
| Rol | Color |
|---|---|
| Fondo base | `#020617` |
| Superficie | `#0f172a` |
| Bordes / líneas | `#334155` |
| Texto secundario | `#94a3b8` |
| Texto principal | `#f8fafc` |
| Acento principal | `#34d399` |
| Acento hover / sellos | `#059669` / `#047857` |
| Brillo puntual | `#6ee7b7` (solo en 1–2 lugares) |

Regla: el esmeralda debe ocupar menos del 10 % de la pantalla. Así impacta.

Antes se usaba fondo blanco; ahora la base es oscura, y se puede dejar un modo claro opcional (ya existe el toggle).

## 3. Estructura de secciones
| # | Sección | Contenido | Elemento épico |
|---|---|---|---|
| 0 | **Nav** | Logo GrupAP + anclas + botón "Contáctanos" | Barra delgada que se vuelve sólida al hacer scroll |
| 1 | **Hero** | Nombre enorme "GRUPAP", lema y foto del equipo en duotono | Titular revelado palabra por palabra y debajo una fila de contadores: `X hackatones · Y premios · Z proyectos` |
| 2 | **Manifiesto** | 3–4 frases cortas sobre cómo trabajan | Texto grande que se ilumina línea a línea con el scroll |
| 3 | **Historial de misiones** (núcleo) | Timeline de **todas** las participaciones: evento, fecha, rol, resultado y foto | Línea vertical que se dibuja, tarjetas con sello de resultado y filtro por tipo (hackatón / concurso / evento) |
| 4 | **Logros destacados** | 2–3 casos grandes: problema → solución → resultado | Layout editorial a pantalla completa con números gigantes |
| 5 | **Fortalezas** | 4–6 fortalezas del equipo (ej. velocidad de prototipado, full-stack, pitch, diseño) | Formato "ficha de habilidades" con barras o radar, no íconos genéricos |
| 6 | **El escuadrón** | Integrantes: foto, rol y especialidad | Tarjetas tipo credencial; al hacer hover se gira y muestra stats y links |
| 7 | **Stack / herramientas** | Tecnologías que dominan | Marquee monocromo que corre lento |
| 8 | **Galería** | Fotos reales de los eventos | Mosaico irregular en duotono que pasa a color en hover |
| 9 | **CTA / Contacto** | "¿Tienes un reto? Llámanos." + redes y correo | Bloque full-bleed esmeralda, el único fondo de color sólido |
| 10 | **Footer** | Créditos, año, ESPOL | Mínimo |

**Se eliminan:** "¿Qué oportunidades hay?", "¿Por qué deberías dar el paso?", "Cartelera de eventos", "Comparte tu experiencia" y "Muro de comunidad", porque presentan la plataforma y no al equipo. Si quieren conservar algo, "Muro" puede convertirse en **testimonios de mentores y jueces**.

## 4. Datos: separar contenido del HTML
Crear `js/data.js` (o `data/grupap.json`) y renderizar desde JS, así agregar una participación es editar una línea:

```js
export const participaciones = [
  { evento: "Nombre del hackatón", fecha: "2025-10", tipo: "hackaton",
    resultado: "ganadores", rol: "Desarrollo full-stack",
    resumen: "Qué construimos en 1 línea", img: "img/eventos/x.jpg", link: "" },
];
export const integrantes = [
  { nombre: "", rol: "", especialidad: "", foto: "img/team/x.jpg", github: "", linkedin: "" },
];
export const fortalezas = [{ titulo: "", nivel: 90, descripcion: "" }];
```
Los contadores del hero se **calculan** a partir de `participaciones` (no se escriben a mano).

## 5. Arquitectura técnica
- Se mantiene HTML + Tailwind (CDN) + JS vanilla. No hace falta framework.
- `css/styles.css`: variables de la paleta, fuentes, grano, sellos y utilidades del timeline.
- `js/main.js` se divide en módulos: `render.js` (pinta los datos), `animations.js` (IntersectionObserver para reveals y contadores), `theme.js` (modo oscuro).
- Animaciones con IntersectionObserver + CSS. GSAP/ScrollTrigger solo si el manifiesto lo necesita.
- Respetar `prefers-reduced-motion`.
- Imágenes en `.webp` y con `loading="lazy"`.

## 6. Fases de desarrollo
1. **Contenido primero (lo más importante):** reunir la lista real de participaciones, resultados, fotos e integrantes. Sin esto, lo épico se ve vacío.
2. **Base visual:** paleta, tipografías, grano, rejilla y componentes (sello, credencial, botón).
3. **Hero + historial de misiones:** las dos secciones que venden al equipo.
4. **Fortalezas, escuadrón y logros.**
5. **Galería, stack, CTA y footer.**
6. **Animaciones y pulido:** reveals, contadores, hover y reduced-motion.
7. **QA:** responsive (360 px → 1440 px), Lighthouse ≥ 90 y contraste AA.

## 7. Checklist "que no parezca IA"
- [ ] Nada de degradados morado/azul ni texto con degradado.
- [ ] Nada de emojis como íconos ni íconos genéricos en círculos.
- [ ] Textos con su propia voz, específicos y con nombres y números reales, no "Impulsamos la innovación".
- [ ] Fotos reales del equipo, no ilustraciones de stock.
- [ ] Al menos un layout asimétrico o "roto" (logros y galería).
- [ ] Un elemento firma reconocible: el **sello de misión**.

## 8. Lo que necesito de ustedes
1. Lista de participaciones (evento, fecha, resultado y qué hicieron).
2. Integrantes con su rol y fotos.
3. Las 4–6 fortalezas con las que se identifican.
4. Fotos de eventos.
5. Lema o frase del equipo, si tienen.
