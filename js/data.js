/* =========================================================
   DATOS DEL PORTAFOLIO — Luiyi David Brito Palmezano
   ---------------------------------------------------------
   Este archivo concentra TODO el contenido editable del sitio.
   Para actualizar textos, proyectos, certificaciones o enlaces,
   edita aquí. No necesitas tocar el diseño ni el código de render.
   ========================================================= */

window.SITE_DATA = {
  /* ---------- Identidad ---------- */
  identity: {
    name: "Luiyi David Brito Palmezano",
    shortName: "Luiyi",
    initials: "LB",
    title: "Estudiante de Ingeniería Mecatrónica",
    location: "Valledupar, Cesar, Colombia",
    tagline:
      "Estudiante de sexto semestre de Ingeniería Mecatrónica en la Universidad Nacional de Colombia – Sede de La Paz.",
    icon: "sombrero",
  },

  /* ---------- Enlaces (configurable) ----------
     githubUrl: pega aquí la URL de tu perfil de GitHub cuando la tengas.
     Si queda vacío (""), el sitio oculta los botones de GitHub
     y muestra un espacio pendiente en la sección de contacto. */
  links: {
    email: "lbritop@unal.edu.co",
    linkedin: "https://www.linkedin.com/in/luiyi-david-brito-palmezano-2311653b2/",
    githubUrl: "https://github.com/luiyi444",
  },

  /* ---------- Hero / Inicio ---------- */
  hero: {
    greeting: "¡Hola! Soy Luiyi.",
    paragraphs: [
      "Estudiante de Ingeniería Mecatrónica, interesado en entender cómo funciona el mundo y en transformar ideas en soluciones mediante la ciencia, la programación, el diseño y la fabricación.",
      "Soy una persona curiosa, disfruto aprender cosas nuevas y explorar los límites de lo que puedo construir.",
    ],
    quote:
      "Soy Luiyi, un muchacho que ha aprendido a no ponerse límites. Me gusta el Vallenato, reunirme con los mismos 5 amigos y conocer cada vez más sobre el mundo, en especial la física, matemática e informática.",
    ctaProjects: "Explorar proyectos",
    ctaContact: "Contactar",
  },

  /* ---------- Sobre mí ---------- */
  about: {
    academic: {
      heading: "Perfil académico y profesional",
      body: [
        "Soy estudiante de sexto semestre de Ingeniería Mecatrónica de la Universidad Nacional de Colombia, Sede de La Paz, con formación en matemáticas, física, electrónica y ciencias de la ingeniería.",
        "Me interesa el modelamiento de sistemas físicos, la simulación computacional, el diseño mecánico, la automatización y la fabricación digital. Disfruto conectar conocimientos de distintas áreas para comprender problemas y desarrollar soluciones.",
      ],
      recognition:
        "Durante los seis semestres cursados en Ingeniería Mecatrónica, he formado parte de los 15 mejores promedios académicos de la carrera.",
    },
    teaching: {
      heading: "Mi experiencia enseñando",
      body: [
        "Cuento con dos años de experiencia impartiendo clases particulares de matemáticas, física y química a niños y adolescentes.",
        "Disfruto enseñar y compartir mis conocimientos, procurando que los estudiantes no solo comprendan los conceptos, sino que logren apropiarse de ellos y aplicarlos de manera autónoma.",
        "Mi principal fortaleza es la comunicación oral. Me gusta encontrar diferentes maneras de explicar una idea, adaptarme al ritmo de aprendizaje de cada persona y promover espacios de confianza y participación.",
      ],
    },
    interests: {
      heading: "Lo que me interesa",
      items: [
        "Física y matemáticas aplicadas",
        "Programación y desarrollo de software",
        "Modelamiento y simulación de sistemas físicos",
        "Diseño mecánico y mecatrónico",
        "Electrónica y automatización",
        "Fabricación digital",
        "Inteligencia artificial y visión por computador",
        "Aprendizaje continuo y divulgación del conocimiento",
      ],
    },
  },

  /* ---------- Habilidades ----------
     featured: true => categoría destacada (fabricación digital).
     tools: tabla con niveles SOLO donde hay nivel confirmado. */
  skills: [
    {
      name: "Programación y computación científica",
      items: [
        "Python",
        "MATLAB",
        "Simulink",
        "Métodos numéricos",
        "Modelamiento matemático",
        "Simulación computacional",
        "Análisis y procesamiento de datos",
        "MediaPipe",
        "Detección y seguimiento de manos mediante visión por computador",
      ],
    },
    {
      name: "Métodos numéricos",
      items: [
        "MCL",
        "MCNL",
        "Método de Runge-Kutta de cuarto orden (RK4)",
        "Solución numérica de ecuaciones diferenciales ordinarias",
        "Estimación de parámetros",
        "Modelamiento de sistemas físicos",
        "Validación de resultados numéricos frente a datos experimentales",
      ],
    },
    {
      name: "Electrónica y automatización",
      items: [
        "Diseño y simulación de circuitos con Proteus",
        "Arduino",
        "Electrónica analógica y digital",
        "Fundamentos de instrumentación",
        "Señales y sistemas",
        "Automatización de procesos",
        "Sistemas de control",
      ],
    },
    {
      name: "Diseño mecánico y CAD",
      items: [
        "Autodesk Inventor",
        "Onshape",
        "Diseño de mecanismos",
        "Diseño de sistemas de transmisión",
        "Modelado tridimensional",
        "Dimensionamiento de componentes mecánicos",
      ],
    },
    {
      name: "Fabricación digital",
      featured: true,
      intro:
        "Conocimientos de diseño, preparación y fabricación: puedo diseñar piezas y prepararlas para su fabricación mediante estas tres tecnologías.",
      items: [
        "Impresión 3D por deposición de filamento (FDM)",
        "Impresión 3D en resina",
        "Corte láser",
      ],
    },
  ],

  /* Tabla de herramientas con nivel/experiencia confirmada. */
  tools: [
    { tool: "MATLAB / Simulink", level: "Intermedio" },
    { tool: "Proteus", level: "Intermedio" },
    { tool: "Autodesk Inventor", level: "Intermedio" },
    { tool: "Arduino", level: "Intermedio" },
    { tool: "LaTeX", level: "Avanzado" },
    { tool: "Python", level: "Certificación freeCodeCamp" },
  ],

  /* ---------- Proyectos ----------
     status: estado real del proyecto (no afirmar que están terminados).
     media: deja [] y el sitio muestra un espacio reservado para
            agregar fotografías, renders, diagramas o videos reales.
     link: opcional, URL con más detalles (repo, informe, etc.). */
  projects: [
    {
      name: "Modelado y simulación de una cámara de vacío",
      status: "En desarrollo",
      area: "Modelamiento matemático, métodos numéricos y Python",
      description:
        "Modelamiento del comportamiento dinámico de la presión en una cámara de vacío mediante ecuaciones diferenciales ordinarias. El proyecto contempla la implementación de métodos numéricos en Python para simular la evolución de la presión, estimar parámetros físicos y analizar el comportamiento del sistema.",
      aspects: [
        "Modelamiento de sistemas físicos",
        "Ecuaciones diferenciales ordinarias",
        "Implementación de RK4",
        "Estimación de parámetros mediante mínimos cuadrados no lineales",
        "Análisis de datos experimentales",
        "Validación de simulaciones frente a mediciones",
      ],
      media: [],
      link: "",
    },
    {
      name: "Automatización del flujo de entrada de argón para una cámara de vacío de Sputtering",
      status: "En desarrollo",
      area: "Automatización, instrumentación y control",
      description:
        "Diseño de una propuesta de automatización para controlar el flujo de entrada de argón en una cámara de vacío utilizada en procesos de Sputtering. El proyecto aplica conocimientos de instrumentación, control y sistemas mecatrónicos en procesos de vacío.",
      aspects: [
        "Instrumentación",
        "Sistemas de control",
        "Automatización de procesos",
        "Sistemas mecatrónicos en procesos de vacío",
      ],
      media: [],
      link: "",
    },
    {
      name: "Diseño de una bomba peristáltica",
      status: "Diseño y simulación",
      area: "Diseño mecánico y mecatrónica",
      description:
        "Diseño mecánico de un sistema de bombeo peristáltico mediante el dimensionamiento de rotor y rodillos. Se estudia la geometría del mecanismo y la interacción entre los rodillos y la manguera para producir el desplazamiento del fluido.",
      aspects: [
        "Diseño de mecanismos",
        "Dimensionamiento geométrico",
        "Sistemas de transmisión",
        "Modelado y simulación",
      ],
      media: [],
      link: "",
    },
    {
      name: "Diseño y fabricación de sistemas de engranajes planetarios mediante impresión 3D",
      status: "Proyecto técnico",
      area: "Diseño mecánico y fabricación digital",
      description:
        "Diseño y modelado de mecanismos de transmisión de movimiento mediante engranajes planetarios, con fabricación de componentes mediante impresión 3D.",
      aspects: [
        "Diseño CAD",
        "Sistemas de transmisión de movimiento",
        "Engranajes planetarios",
        "Fabricación aditiva",
      ],
      media: [],
      link: "",
    },
    {
      name: "Detección de manos con MediaPipe",
      status: "Proyecto de programación",
      area: "Python, visión por computador e inteligencia artificial",
      description:
        "Desarrollo de proyectos de detección de manos utilizando MediaPipe. El proyecto explora el reconocimiento de manos y la identificación de puntos de referencia para interpretar información visual.",
      aspects: [
        "Python",
        "MediaPipe",
        "Visión por computador",
        "Detección de manos",
        "Seguimiento de puntos de referencia",
      ],
      media: [],
      link: "",
    },
  ],

  /* ---------- Formación académica ---------- */
  education: {
    institution: "Universidad Nacional de Colombia – Sede de La Paz",
    degree: "Ingeniería Mecatrónica",
    semester: "Sexto semestre",
    areas: [
      "Matemáticas aplicadas",
      "Física",
      "Cálculo diferencial e integral",
      "Cálculo en varias variables",
      "Ecuaciones diferenciales",
      "Álgebra lineal",
      "Fundamentos de mecánica",
      "Fundamentos de electricidad y magnetismo",
      "Ciencia de los materiales",
      "Electrónica",
      "Programación",
      "Señales y sistemas",
      "Estática y dinámica",
    ],
    recognition:
      "Durante los seis semestres cursados en Ingeniería Mecatrónica, he formado parte de los 15 mejores promedios académicos de la carrera.",
  },

  /* ---------- Experiencia docente ---------- */
  teaching: {
    role: "Profesor particular independiente",
    time: "Dos años de experiencia",
    subjects: ["Matemáticas", "Física", "Química"],
    body: [
      "Acompañamiento educativo a niños y adolescentes, adaptando las explicaciones y estrategias de enseñanza a sus necesidades y ritmos de aprendizaje.",
      "Orientación en la comprensión de conceptos, resolución de ejercicios y fortalecimiento de habilidades para el aprendizaje autónomo.",
    ],
    strengths: [
      "Comunicación oral",
      "Transmisión de conocimientos",
      "Adaptabilidad",
      "Paciencia",
      "Acompañamiento académico",
    ],
  },

  /* ---------- Certificaciones ----------
     link: URL del certificado. */
  certifications: [
    {
      name: "Python Developer Certification",
      issuer: "freeCodeCamp",
      link: "https://freecodecamp.org/certification/luiyibrito/python-v9",
    },
    {
      name: "Onshape Hands-On Test Drive Completion",
      issuer: "Onshape (PTC)",
      link:
        "https://ti-user-certificates.s3.amazonaws.com/6e557ed6-d03d-4c48-9492-4d18d145d7a1/0e2f6e0f-e79c-4929-819c-b02faf411815-luiyi-brito-palmezano-781226ea-0785-424a-8a57-3bdd87bd2d8d-certificate.pdf",
    },
    {
      name: "Simulink Onramp",
      issuer: "MathWorks",
      link:
        "https://matlabacademy.mathworks.com/progress/share/certificate.html?id=9dc9f0f1-f5e7-4103-a95d-626f54dd4fea",
    },
    {
      name: "Simscape Onramp",
      issuer: "MathWorks",
      link:
        "https://matlabacademy.mathworks.com/progress/share/certificate.html?id=49866936-d578-4a00-800c-90615cf97c20",
    },
  ],

  /* ---------- Publicaciones ---------- */
  publications: [
    {
      title:
        "Quantum and Artificial Intelligence: Exploring Their Convergence Through Scientometrics",
      venue: "Revista Interfaces · Vol. 8, Núm. 1 (2025) · Universidad Libre",
      note:
        "Publicación académica (artículo de revisión cienciométrica sobre IA y ciencia cuántica, período 2004–2024, con datos de Scopus y Web of Science).",
      doi: "https://doi.org/10.18041/2619-4465/interfaces.1.13396",
      url: "https://revistas.unilibre.edu.co/index.php/interfaces/article/view/13396",
    },
  ],

  /* ---------- Contacto ---------- */
  contact: {
    heading: "Contacto",
    lead: "¿Tienes una idea, un proyecto o simplemente quieres conversar sobre ciencia, tecnología e ingeniería?",
    body:
      "Me interesa conocer personas, aprender de nuevas experiencias y participar en proyectos donde pueda aportar y seguir creciendo.",
    githubPending: "Perfil de GitHub: por agregar (espacio configurable).",
  },

  /* ---------- Pie de página ---------- */
  footer: {
    line: "Hecho con curiosidad, desde Valledupar, Colombia.",
  },

  /* ---------- SEO / Open Graph ----------
     siteUrl: la URL pública final del sitio en GitHub Pages
     (p. ej. "https://<usuario>.github.io/<repo>/"). Se usa en las
     etiquetas og:url y og:image. Déjalo vacío si aún no la conoces. */
  seo: {
    title: "Luiyi Brito · Ingeniería Mecatrónica",
    description:
      "Portafolio de Luiyi David Brito Palmezano, estudiante de Ingeniería Mecatrónica de la Universidad Nacional de Colombia. Proyectos de modelamiento, simulación, diseño mecánico y fabricación digital.",
    siteUrl: "https://luiyi444.github.io/Portafolio/",
    ogImage: "assets/og-image.png", // reemplaza por una imagen 1200x630 propia
  },
};
