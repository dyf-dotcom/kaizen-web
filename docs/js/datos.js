// =====================================================================
//  CONTENIDO DEL SITIO: este es el único archivo que hay que editar.
//  Los textos entre [corchetes] son ejemplos y NO se muestran en el sitio.
//  Para que aparezca un curso, charla o desarrollo, completar título y texto.
//  Para agregar un elemento, copiar un bloque { ... }, y separar con coma.
//  Los campos de enlace que queden en "" no se muestran.
// =====================================================================
const DATOS = {
  // Texto principal
  lema: "Mejora continua e inteligencia artificial, desde la mirada de distintas disciplinas.",
  presentacion:
    "Somos un grupo multidisciplinario de profesores que investiga, desarrolla y enseña " +
    "aplicaciones de inteligencia artificial e informática a problemas concretos.",

  quienesSomos: [
    "KAIZEN es la idea de mejorar un poco cada día. Aplicamos ese principio a la investigación, " +
    "al desarrollo de herramientas y a la formación en inteligencia artificial.",
    "Reunimos docentes de distintas áreas para que cada proyecto se piense desde lo técnico " +
    "y también desde quien lo va a usar.",
  ],

  pilares: [
    { titulo: "Investigar", texto: "Estudiar cómo la inteligencia artificial puede resolver problemas reales." },
    { titulo: "Desarrollar", texto: "Convertir esos estudios en herramientas que se puedan usar." },
    { titulo: "Enseñar", texto: "Compartir lo aprendido en cursos, capacitaciones y charlas." },
  ],

  // Equipo por áreas.
  //   foto: "" muestra las iniciales; para una foto, ej. "img/ariel.jpg"
  //   cv:   "" muestra "CV próximamente"; para publicarlo, ej. "cv/ariel.pdf"
  equipo: [
    {
      area: "Derecho",
      integrantes: [
        { nombre: "Ariel Simone", resumen: "[Breve reseña]", foto: "", cv: "" },
      ],
    },
    {
      area: "Psicología y Sociología",
      integrantes: [
        { nombre: "Jeremías Barrena", resumen: "[Breve reseña]", foto: "", cv: "" },
      ],
    },
    {
      area: "Criminología",
      integrantes: [
        { nombre: "Javier Pachamé", resumen: "[Breve reseña]", foto: "", cv: "" },
      ],
    },
    {
      area: "Informática",
      integrantes: [
        { nombre: "Hernán Ghirardi", resumen: "[Breve reseña]", foto: "", cv: "" },
        {
          nombre: "Diego Unchalo",
          resumen:
            "Técnico informático, con más de 30 años de experiencia en desarrollo de sistemas, redes y soporte. " +
            "Desarrolló sistemas de gestión para empresas, instituciones y el ámbito judicial. " +
            "Es docente invitado en el curso de posgrado en Informática Forense de la U.N.L.P. " +
            "y asesora en la aplicación de inteligencia artificial en distintos rubros.",
          foto: "",
          cv: "cv/diego-unchalo.pdf",
        },
        { nombre: "Felipe Unchalo", resumen: "[Breve reseña]", foto: "", cv: "" },
        { nombre: "Daniel Ghirardi", resumen: "[Breve reseña]", foto: "", cv: "" },
      ],
    },
  ],

  // Desarrollos de inteligencia artificial
  desarrollos: [
    {
      titulo: "Agentes de IA",
      estado: "[Estado: en uso / en desarrollo]",
      texto: "[Qué agentes desarrolla el grupo y para qué sirven.]",
      enlace: "",
    },
    {
      titulo: "Consulta de causas penales",
      estado: "[Estado: en uso / en desarrollo]",
      texto:
        "Buscador local de documentos sobre una base de datos SQLite. Permite buscar por texto, " +
        "número de causa o tipo de delito, y filtrar por organismo.",
      imagen: "img/causas-penales.jpg",
      enlace: "",
    },
    {
      titulo: "Juicio por Jurado Argentina",
      estado: "[Estado: en uso / en desarrollo]",
      texto:
        "Desarrollo de inteligencia artificial sobre el juicio por jurado en Argentina. Corre en una " +
        "computadora con Windows, usando Docker, Python y el modelo Llama 3.1 ejecutado en Ollama.",
      imagen: "img/juicio-por-jurado.jpg",
      enlace: "",
    },
  ],

  // Trabajos de investigación
  investigacion: [
    { titulo: "[Título del trabajo]", detalle: "[Autores · Año]", enlace: "" },
  ],

  // Cursos y capacitaciones. classroom: enlace a la clase de Google Classroom
  // inscripcion: enlace a la página para anotarse (si está, se muestra en lugar de Classroom)
  cursos: [
    {
      titulo: "Taller: Anonimización de causas judiciales",
      detalle: "Redborder Campus · Cohorte 2027 · Del 23 de febrero al 23 de marzo de 2027",
      texto:
        "A cargo de Hernán Ghirardi y Diego Unchalo. Clases en vivo por Meet, los martes, con IA local " +
        "y código abierto. Carga horaria: 20 horas reloj.",
      imagenes: ["img/taller-anonimizacion.webp"],
      inscripcion: "https://redborder.com.ar/producto/taller-proteccion-frente-a-la-ia-anonimizacion/",
      classroom: "",
    },
    {
      titulo: "Ciencia y Justicia: Criminología, Pensamiento Científico y Argumentación Jurídica. Informática Forense",
      detalle: "Curso de posgrado · Universidad Nacional de La Plata (U.N.L.P.)",
      texto:
        "Hernán Ghirardi y Diego Unchalo participaron como docentes invitados. " +
        "Curso co-organizado por las Secretarías de Posgrado de la " +
        "Facultad de Ciencias Jurídicas y Sociales y de la Facultad de Ciencias Naturales y Museo.",
      // Cada presentación pasa sus imágenes solas, en el orden escrito
      presentaciones: [
        {
          titulo: "Aplicación de la IA en el campo forense informático",
          texto:
            "IA simbólica y sistemas expertos, aprendizaje automático y profundo, redes neuronales, " +
            "procesamiento del lenguaje natural, análisis automatizado de registros, detección de " +
            "malware y conductas de riesgo en modelos de IA.",
          imagenes: [
            "img/curso-forense-1.jpg",
            "img/curso-forense-2.jpg",
            "img/curso-forense-3.jpg",
            "img/curso-forense-4.jpg",
            "img/curso-forense-5.jpg",
          ],
        },
        {
          titulo: "Cómo funciona la IA generativa",
          texto:
            "De la neurona artificial al mecanismo de atención de los Transformers: cómo un modelo " +
            "genera texto token a token y cómo una red aprende a partir de ejemplos.",
          imagenes: [
            "img/curso-ia-generativa-1.jpg",
            "img/curso-ia-generativa-2.jpg",
            "img/curso-ia-generativa-3.jpg",
            "img/curso-ia-generativa-4.jpg",
          ],
        },
      ],
      classroom: "",
    },
    {
      titulo: "Experiencia en la Universidad Autónoma de Tlaxcala",
      detalle: "México · Facultad de Derecho, Ciencias Políticas y Criminología",
      texto:
        "Javier Pachamé, del área de Criminología del grupo, participó de una actividad académica " +
        "en la universidad mexicana: una experiencia increíble.",
      imagenes: [
        "img/tlaxcala-1.jpg",
        "img/tlaxcala-2.jpg",
        "img/tlaxcala-3.jpg",
        "img/tlaxcala-4.jpg",
      ],
      classroom: "",
    },
    { titulo:"[Nombre del curso]", detalle: "[Fecha · Modalidad · Duración]", texto: "[Para quién es y qué se aprende.]", classroom: "" },
  ],

  // Charlas. youtube: enlace al video
  charlas: [
    { titulo: "[Título de la charla]", detalle: "[Expositor · Fecha]", texto: "[De qué trata.]", youtube: "" },
  ],

  // Logos de otras instituciones. Agregar SOLO con autorización escrita.
  // Con la lista vacía no se muestra nada. Ejemplo:
  //   { nombre: "Nombre de la institución", imagen: "img/logo-institucion.png", enlace: "https://..." },
  logos: [],

  // Campañas que el grupo difunde. La imagen y el botón llevan al enlace.
  // Con la lista vacía no se muestra nada.
  campanas: [
    {
      titulo: "Adopten niños grandes",
      texto:
        "El amor no tiene edad. En el sitio oficial del Estado argentino se pueden conocer las " +
        "convocatorias públicas que buscan familia para niñas, niños y adolescentes.",
      imagen: "img/adopcion.jpg",
      enlace: "https://www.argentina.gob.ar/justicia/adopcion/buscamosfamilia",
      boton: "Conocer las convocatorias",
    },
  ],

  // Dejar "" lo que no se use: no se muestra.
  contacto: {
    texto: "¿Tiene una propuesta, quiere sumarse o consultar por una capacitación? Escríbanos.",
    email: "contacto@tecnologiakaizen.net.ar",
    whatsapp: "",   // solo números con código de país, ej: "5493880000000"
    linkedin: "",   // dirección completa, con https://
    instagram: "",
    youtube: "",    // canal del grupo
    ciudad: "La Plata, Provincia de Buenos Aires",
  },
};
