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
  // resultado: "ganadores" | "finalistas" | "participantes"
  participaciones: [
    {
      evento: "Hackatón EJEMPLO 2025",
      fecha: "2025-10",
      tipo: "hackaton",
      resultado: "ganadores",
      rol: "Full-stack + pitch",
      resumen: "App que conecta comedores comunitarios con donantes en tiempo real.",
      destacado: true,
      metrica: "1.er lugar",
      metricaTexto: "entre 32 equipos",
    },
    {
      evento: "Concurso de Innovación EJEMPLO",
      fecha: "2025-06",
      tipo: "concurso",
      resultado: "finalistas",
      rol: "Producto y diseño",
      resumen: "Plataforma de reportes ciudadanos con mapas de calor por barrio.",
      destacado: true,
      metrica: "Top 5",
      metricaTexto: "a nivel nacional",
    },
    {
      evento: "Datathon EJEMPLO",
      fecha: "2025-03",
      tipo: "hackaton",
      resultado: "ganadores",
      rol: "Ciencia de datos",
      resumen: "Modelo predictivo de deserción estudiantil con 87 % de precisión.",
      destacado: true,
      metrica: "87 %",
      metricaTexto: "de precisión del modelo",
    },
    {
      evento: "Feria Tech EJEMPLO",
      fecha: "2024-11",
      tipo: "evento",
      resultado: "participantes",
      rol: "Expositores",
      resumen: "Demo en vivo de nuestro prototipo de domótica con IoT.",
    },
    {
      evento: "Game Jam EJEMPLO",
      fecha: "2024-08",
      tipo: "hackaton",
      resultado: "finalistas",
      rol: "Desarrollo y arte",
      resumen: "Juego cooperativo construido en 72 horas.",
    },
  ],

  fortalezas: [
    { titulo: "Prototipado veloz", nivel: 95, texto: "De idea a demo funcional en menos de 24 horas." },
    { titulo: "Full-stack real", nivel: 90, texto: "Frontend, backend y despliegue sin depender de nadie." },
    { titulo: "Pitch que convence", nivel: 88, texto: "Contamos el problema antes que la tecnología." },
    { titulo: "Diseño con criterio", nivel: 82, texto: "Interfaces que se entienden sin explicarlas." },
    { titulo: "Datos e IA", nivel: 78, texto: "Modelos útiles, no solo demostraciones." },
  ],

  integrantes: [
    { nombre: "Integrante 1", rol: "Líder técnico", especialidad: "Backend · Arquitectura", foto: "", github: "#", linkedin: "#" },
    { nombre: "Integrante 2", rol: "Frontend", especialidad: "UI · Animación", foto: "", github: "#", linkedin: "#" },
    { nombre: "Integrante 3", rol: "Producto", especialidad: "Pitch · UX", foto: "", github: "#", linkedin: "#" },
    { nombre: "Integrante 4", rol: "Datos", especialidad: "ML · Python", foto: "", github: "#", linkedin: "#" },
  ],

  stack: ["JavaScript", "TypeScript", "React", "Node.js", "Python", "Firebase", "PostgreSQL", "Figma", "Docker", "Git"],

  galeria: [
    { src: "img/grupAP.jpeg", alt: "El equipo GrupAP" },
  ],

  contacto: {
    correo: "grupap@ejemplo.com",
    instagram: "#",
    github: "#",
    linkedin: "#",
  },
};
