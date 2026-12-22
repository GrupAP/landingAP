/* ============================================================
   CONTENIDO DE GRUPAP — edita solo este archivo.
   Todo lo marcado como EJEMPLO es contenido de relleno:
   reemplázalo con datos reales del equipo.
   ============================================================ */
window.GRUPAP = {
  lema: "Competimos. Construimos. Ganamos.",
  bajada:
    "Somos GrupAP, un equipo de estudiantes de ESPOL que convierte retos de 48 horas en productos funcionales.",

  manifiesto: [
    "No llegamos a un hackatón a participar.",
    "Llegamos con roles claros y un plan.",
    "Prototipamos rápido, fallamos temprano.",
    "Y presentamos como si ya fuera un producto.",
  ],

  // tipo: "hackaton" | "concurso" | "evento"
  // resultado: "primero" | "segundo" | "tercero" | "top3" | "destacada" | "finalistas" | "participantes"
  // repo: link al repositorio de la solución · noticia: link a LinkedIn o nota de prensa
  // fecha: "AAAA" o "AAAA-MM"
  // destacado: 1, 2, 3 = aparece en "Los que nos definen" (1 = cuadro grande)
  // portada: foto principal del reto · portadaPos: encuadre, ej. "center 25%" (sube) o "center 75%" (baja) · fotos: el resto (van a la galería) · nombres de archivo dentro de img/eventos/<carpeta>/, ej. ["1.webp", "2.webp"]
  participaciones: [
    {
      "evento": "NASA Space Apps Challenge Guayaquil",
      "fecha": "2026",
      "tipo": "hackaton",
      "resultado": "segundo",
      "rol": "Agente de voz, vista 3D del terreno y despliegue",
      "resumen": "Segundo puesto consecutivo en el podio del hackatón internacional de la NASA, desarrollando una solución tecnológica de alto impacto en tiempo récord.",
      "metrica": "2.º lugar",
      "metricaTexto": "Podio consecutivo en la NASA",
      "repo": "https://github.com/AngelPila/rooti",
      "noticia": "https://www.instagram.com/p/Df-jbYwI-Di/?img_index=1",
      "carpeta": "nasa-space-apps-2026",
      "portada": "portada.webp",
      "fotos": ["1.webp", "2.webp"]
    },
    {
      "evento": "ICPC Ecuador / Maratón Regional",
      "fecha": "2026",
      "tipo": "concurso",
      "resultado": "top3",
      "rol": "Análisis de algoritmos",
      "resumen": "Representación de la ESPOL en la competencia de programación competitiva más importante a nivel universitario, destacados en medios nacionales como El Comercio por su rendimiento bajo presión.",
      "metrica": "Top 3",
      "metricaTexto": "Programación competitiva",
      "repo": "",
      "noticia": "https://www.elcomercio.com/tecnologia/competencia-programacion-icpc-ecuador-espol-inteligencia-artificial/#:~:text=Bronce%3A%20sin%20material%20impreso%20y%20con%20ocho%20intentos",
      "carpeta": "icpc-2026",
      "portada": "portada.webp",
      "fotos": ["1.webp"]
    },
    {
      "evento": "HackIAthon Guayaquil",
      "destacado": 3,
      "fecha": "2026",
      "tipo": "hackaton",
      "resultado": "segundo",
      "rol": "Reglas, ML y grafos + agente LLM",
      "resumen": "Segundo puesto en la tercera edición del hackatón enfocado en inteligencia artificial, diseñando y prototipando una solución aplicada en menos de 48 horas.",
      "metrica": "2.º lugar",
      "metricaTexto": "3.ª edición · IA",
      "repo": "https://github.com/SebasB76/Argly",
      "noticia": "https://www.instagram.com/p/DZur7twFli9/?img_index=1",
      "carpeta": "hackiathon-2026",
      "portadaPos": "center 78%",
      "portada": "portada.webp",
      "fotos": ["1.webp"]
    },
    {
      "evento": "InnovAILab",
      "fecha": "2026",
      "tipo": "hackaton",
      "resultado": "primero",
      "rol": "Plataforma web y móvil",
      "resumen": "Ganadores del track Gobierno Digital con Govly, una plataforma web y móvil que reúne la información de los trámites públicos de Ecuador.",
      "metrica": "1.er lugar",
      "metricaTexto": "Track Gobierno Digital",
      "repo": "https://github.com/AngelPila/innovailab",
      "noticia": "https://www.linkedin.com/feed/update/urn:li:activity:7471729045429440512/",
      "carpeta": "innovailab-2026",
      "portada": "portada.webp",
      "fotos": []
    },
    {
      "evento": "Hackatón AgroFuturo",
      "destacado": 2,
      "fecha": "2025",
      "tipo": "hackaton",
      "resultado": "primero",
      "rol": "App móvil en React Native",
      "resumen": "Ganadores (compitiendo bajo el nombre Waqi) con una aplicación móvil para conectar agricultores, compradores e inversionistas, evaluando riesgos crediticios y tendencias del mercado agrícola.",
      "metrica": "1.er lugar",
      "metricaTexto": "Como equipo Waqi",
      "repo": "https://github.com/AngelPila/WAQI",
      "noticia": "https://www.espol.edu.ec/es/noticias/estudiantes-espol-sector-cacaotero-hackaton-agro-futuro",
      "carpeta": "agrofuturo-2025",
      "portadaPos": "center 25%",
      "portada": "portada.webp",
      "fotos": ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp"]
    },
    {
      "evento": "NASA Space Apps Challenge Guayaquil",
      "destacado": 1,
      "fecha": "2025",
      "tipo": "hackaton",
      "resultado": "primero",
      "rol": "Modelo de ML + plataforma web en React",
      "resumen": "Primer lugar en la sede Guayaquil con una plataforma de visualización de calidad del aire integrada con APIs ambientales en tiempo real.",
      "metrica": "1.er lugar",
      "metricaTexto": "Sede Guayaquil",
      "repo": "https://github.com/AngelPila/terra-watch-live",
      "noticia": "https://www.instagram.com/p/DPnKl9KjG8y/?img_index=1",
      "carpeta": "nasa-space-apps-2025",
      "portada": "portada.webp",
      "fotos": ["1.webp", "2.webp", "3.webp", "4.webp"]
    },
    {
      "evento": "SpaceHACK for Sustainability",
      "fecha": "2025",
      "tipo": "hackaton",
      "resultado": "segundo",
      "rol": "Análisis de datos geoespaciales y mapas",
      "resumen": "Reto Culture at the heart of sustainable cities: analizamos la relación entre sitios culturales y turismo en Toronto, Nueva York y París, identificando con mapas y datos las zonas culturales y los \"desiertos culturales\".",
      "metrica": "2.º lugar",
      "metricaTexto": "Ciudades sostenibles",
      "repo": "",
      "noticia": "https://www.i3lab.org/noticias/2025/3/26/space-hack-2025-innovacin-y-tecnologa-para-un-futuro-sostenible#:~:text=Team%2030%20%2D%20Culture%20at%20the%20heart%20of%20sustainable%20cities%3A",
      "carpeta": "spacehack-2025",
      "portada": "portada.webp",
      "fotos": []
    },
  ],

  proyectos: [
    { nombre: "JamAP", frase: "Bolsas de comida sobrante de panaderías y cafés a un tercio del precio.", estado: "Piloto, aún sin locales", enlace: "https://jamap.grupap.ec" },
    { nombre: "PeleAP", frase: "Pelea 1v1 con tu cuerpo como una de las 12 leyendas del Ecuador.", estado: "Jugable", enlace: "https://grupap.github.io/pelea/" },
    { nombre: "Rooti", frase: "De cero a 2.º lugar en NASA Space Apps en 18 horas.", estado: "Demo", enlace: "https://rooti.taws.espol.edu.ec/?lang=es" },
    { nombre: "BombTaws", frase: "Duelo por desactivar una bomba resolviendo Python, SQL y POO.", estado: "Modo práctica", enlace: "https://bombtaws.vercel.app" },
  ],

  fortalezas: [
    { titulo: "Agentes de IA y LLMs", nivel: 95, texto: "Agentes con tool calling, MCP y memoria, corriendo en producción." },
    { titulo: "Prototipado veloz", nivel: 92, texto: "Rooti: agente de voz, vista 3D y despliegue en 18 horas." },
    { titulo: "Ciencia de datos y ML", nivel: 88, texto: "Modelos predictivos servidos por API, como AirMap." },
    { titulo: "Full-stack web y móvil", nivel: 88, texto: "React, React Native, Node.js y Python de punta a punta." },
    { titulo: "Automatización y operación", nivel: 80, texto: "Scripts, pipelines y diagnóstico de sistemas en producción." },
  ],

  // foto: ruta local (ej. "img/team/angel.jpg") · posicion: encuadre, ej. "center 30%" (más arriba) o "center 85%" (más abajo) · zoom: acercar, ej. 1.5
  integrantes: [
    { nombre: "Angel Pilataxi", rol: "Líder · Datos e IA", especialidad: "Ciencia de datos · Machine Learning · IA aplicada", foto: "img/team/angel.webp", github: "https://github.com/AngelPila", linkedin: "https://www.linkedin.com/in/angel-pilataxi-96343630b/" },
    { nombre: "Sebastian Barco", rol: "Ingeniero de IA", especialidad: "Agentes LLM · Full-stack · Despliegue", foto: "img/team/sebastian.webp", posicion: "center 100%", zoom: 1.8, github: "https://github.com/SebasB76", linkedin: "https://www.linkedin.com/in/sebastianbarco/" },
    { nombre: "Carlos López", rol: "Desarrollo Web", especialidad: "React · Apps Android · Visualización de datos", foto: "img/team/carlos.webp", github: "https://github.com/Caluloper", linkedin: "https://www.linkedin.com/in/carlos-l%C3%B3pez-p%C3%A9rez-3286b8333/" },
    { nombre: "Benjamin Cedeño", rol: "Frontend y Automatización", especialidad: "React Native · Python/PowerShell · Sistemas", foto: "img/team/benjamin.webp", github: "https://github.com/ibcg04", linkedin: "https://www.linkedin.com/in/ivancedenog/" },
  ],

  stack: ["Python", "TypeScript", "React", "React Native", "Node.js", "FastAPI", "Flask", "PostgreSQL", "Supabase", "MongoDB", "Pandas", "Scikit-learn", "Claude API", "MCP", "Docker", "Git"],

  galeria: [
    { src: "img/grupAP.jpeg", alt: "El equipo GrupAP" },
    ...Array.from({ length: 14 }, (_, i) => ({ src: `img/eventos/evidencia/${i + 1}.webp`, alt: "GrupAP en competencia" })),
  ],

  contacto: {
    correo: "grupap2024@gmail.com",
    instagram: "https://www.instagram.com/grupap.ec/",
    github: "https://github.com/GrupAP",
    linkedin: "",
  },
};
