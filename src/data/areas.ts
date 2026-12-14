export interface Referente {
  nombre: string;
  rol: string;
  carrera: string;
  foto?: string;
}

export interface AreaData {
  slug: string;
  nombre: string;
  comunidad: "Comunidad de Estudiantes" | "Comunidad de Jóvenes Profesionales";
  lema: string;
  descripcionCorta: string;
  presentacion: string;
  queHacemos: string[];
  carreras: string[];
  bannerImg?: string;
  whatsappUrl?: string;
  referentes: Referente[];
}

export const areas: AreaData[] = [
  {
    slug: "sociales",
    nombre: "SOCIALES",
    comunidad: "Comunidad de Estudiantes",
    lema: "Análisis de la realidad social, compromiso por la justicia, el bien común y el diálogo ético.",
    descripcionCorta:
      "Análisis de la realidad social, compromiso por la justicia, el bien común y el diálogo ético con las instituciones.",
    presentacion:
      "El Área de Sociales reúne a estudiantes y futuros profesionales de las ciencias jurídicas, políticas, comunicacionales y sociales. Desde nuestra fe cristiana nos comprometemos a interpretar la realidad territorial, promover la dignidad humana y construir puentes hacia una sociedad más justa, solidaria e inclusiva.",
    queHacemos: [
      "Asesoramiento y postas de orientación en derechos durante Manos a la Obra.",
      "Talleres de formación ciudadana, democracia y doctrina social de la Iglesia.",
      "Análisis interdisciplinario y debates sobre problemáticas comunitarias actuales.",
      "Articulación con organizaciones barriales e instituciones públicas de Mendoza."
    ],
    carreras: [
      "Derecho / Abogacía",
      "Escribanía",
      "Relaciones Internacionales",
      "Ciencia Política",
      "Ciencias Sociales",
      "Sociología",
      "Trabajo Social",
      "Gestión Pública",
      "Niñez, Adolescencia y Familia",
      "Comunicación Social",
      "Periodismo",
      "Locución",
      "Economía",
      "Contabilidad / Contador Público",
      "Administración",
      "Gestión de Empresas",
      "Comercio Internacional / Comercio Exterior y Aduanas",
      "Logística",
      "Comercialización",
      "Martillero Público",
      "Corredor Inmobiliario",
      "Recursos Humanos / Relaciones Humanas",
      "Relaciones Institucionales",
      "Relaciones Públicas",
      "Ceremonial y Protocolo",
      "Criminalística",
      "Antropología",
      "Gastronomía"
    ],
    bannerImg: "/images/areas/banner-sociales.webp",
    whatsappUrl:
      "https://chat.whatsapp.com/HuwSUHX8LbcGmDXmaLiHaJ?s=sw&p=a&mlu=4&ilr=4",
    referentes: [
      {
        nombre: "Aitana Tomattis",
        rol: "Referente",
        carrera: "Estudiante de Trabajo Social",
        foto: "/images/referentes/aitana-tomattis.webp"
      },
      {
        nombre: "Verónica Salazar",
        rol: "Referente",
        carrera: "Estudiante de Logistica",
        foto: "/images/referentes/veronica-salazar.webp"
      },
      {
        nombre: "Lourdes Matiazzo",
        rol: "Referente",
        carrera: "Estudiante de Comunicación Social",
        foto: "/images/referentes/lourdes-matiazzo.webp"
      }
    ]
  },
  {
    slug: "ingenio",
    nombre: "INGENIO",
    comunidad: "Comunidad de Estudiantes",
    lema: "Desarrollo de soluciones técnicas, infraestructura, sustentabilidad e innovación tecnológica.",
    descripcionCorta:
      "Desarrollo de soluciones técnicas, infraestructura, sustentabilidad e innovación tecnológica al servicio de la comunidad.",
    presentacion:
      "El Área de Ingenio está conformada por estudiantes de las diversas ingenierías, arquitectura, informática, sistemas y ciencias exactas. Ponemos el conocimiento científico y la capacidad técnica en acción para resolver desafíos concretos de infraestructura, sustentabilidad ambiental y transformación digital en las comunidades que acompañamos.",
    queHacemos: [
      "Relevamiento y proyectos de infraestructura y mejoras edilicias en barrios vulnerables.",
      "Talleres de alfabetización digital y uso de tecnologías aplicadas.",
      "Desarrollo de herramientas técnicas y logísticas para las misiones de la PUM.",
      "Proyectos de energías renovables, cuidado del agua y sustentabilidad ambiental."
    ],
    carreras: [
      "Arquitectura",
      "Ingeniería Civil",
      "Ingeniería Industrial",
      "Ingeniería de Petróleos",
      "Ingeniería Mecatrónica",
      "Ingeniería Electromecánica",
      "Ingeniería Electrónica",
      "Ingeniería Química",
      "Bioingeniería",
      "Higiene y Seguridad",
      "Ingeniería Agronómica (Agronomía)",
      "Ingeniería en Recursos Naturales Renovables",
      "Enología y Viticultura",
      "Agrimensura",
      "Gestión Ambiental",
      "Ciencias Exactas (Biología, Física, Química, Matemática)",
      "Informática",
      "Sistemas de Información",
      "Desarrollo de Software",
      "Computación",
      "Telecomunicaciones"
    ],
    bannerImg: "/images/areas/banner-ingenio.webp",
    whatsappUrl: "https://chat.whatsapp.com/G7UJfXGmQOuCpLVRnpx4er?mode=gi_t",
    referentes: [
      {
        nombre: "Lio Barrozo",
        rol: "Referente",
        carrera: "Estudiante de Programación",
        foto: "/images/referentes/liobarrozo.webp"
      },
      {
        nombre: "Maitén Gonzalez",
        rol: "Referente",
        carrera: "Estudiante de Ing. Industrial",
        foto: "/images/referentes/maiten-gonzalez.webp"
      }
    ]
  },
  {
    slug: "creativa",
    nombre: "CREATIVA",
    comunidad: "Comunidad de Estudiantes",
    lema: "Expresión artística, diseño del espacio y comunicación visual para transmitir esperanza.",
    descripcionCorta:
      "Expresión artística, diseño del espacio y comunicación visual para transformar entornos y transmitir esperanza.",
    presentacion:
      "El Área Creativa congrega a estudiantes de diseño gráfico e industrial, artes visuales y música. Creemos que la belleza es un camino privilegiado de encuentro y sanación: transformamos espacios comunitarios a través del color, diseñamos identidad visual con mensaje de esperanza y animamos la liturgia y los encuentros con el arte.",
    queHacemos: [
      "Diseño e intervención artística de espacios comunitarios y murales participativos.",
      "Desarrollo de identidad gráfica y piezas de comunicación para campañas solidarias.",
      "Animación musical, ambientación y expresión artística en retiros y celebraciones.",
      "Talleres creativos de arte y reciclaje para infancias y jóvenes de la comunidad."
    ],
    carreras: [
      "Diseño Gráfico",
      "Diseño Industrial",
      "Diseño de Interiores",
      "Diseño de Indumentaria",
      "Artes Plásticas",
      "Artes Visuales",
      "Cerámica",
      "Música (Canto, Dirección Coral, Música Popular)",
      "Danza",
      "Teatro / Arte Dramático (licenciaturas y artes escénicas)",
      "Cine",
      "Producción Audiovisual y de Medios",
      "Fotografía",
      "Comunicación Digital e Interactiva",
      "Publicidad",
      "Marketing"
    ],
    bannerImg: "/images/areas/banner-creativa.webp",
    whatsappUrl:
      "https://chat.whatsapp.com/EiCjNO8iHJvEM259lwNX9U?s=cl&p=a&mlu=4&ilr=4",
    referentes: [
      {
        nombre: "Agustina La Barba",
        rol: "Referente",
        carrera: "Estudiante de Diseño Gráfico",
        foto: "/images/referentes/agustina-la-barba.webp"
      },
      {
        nombre: "Jimena Calivar",
        rol: "Referente",
        carrera: "Estudiante de Diseño Gráfico",
        foto: "/images/referentes/jimena-calivar.webp"
      }
    ]
  },
  {
    slug: "salud",
    nombre: "SALUD",
    comunidad: "Comunidad de Estudiantes",
    lema: "Cuidado integral y bioético de la persona, prevención sanitaria y postas de salud comunitaria.",
    descripcionCorta:
      "Cuidado integral y bioético de la persona, prevención sanitaria, acompañamiento humanizado y postas de salud comunitaria.",
    presentacion:
      "El Área de Salud convoca a futuros médicos, enfermeros, kinesiólogos, nutricionistas, odontólogos y farmacéuticos. Inspirados en el valor incondicional de la vida, llevamos atención primaria, educación para la salud y escucha compasiva a familias y personas en contextos de alta vulnerabilidad.",
    queHacemos: [
      "Organización y atención de postas de salud primaria en Manos a la Obra.",
      "Campañas de prevención de enfermedades, hábitos saludables y nutrición familiar.",
      "Talleres de higiene bucal y controles pediátricos en conjunto con centros de salud.",
      "Reflexión bioética sobre el ejercicio humanizado de la medicina y las ciencias de la salud."
    ],
    carreras: [
      "Medicina",
      "Enfermería",
      "Kinesiología y Fisiatría",
      "Fonoaudiología",
      "Obstetricia",
      "Odontología",
      "Nutrición",
      "Bromatología",
      "Bioquímica y Farmacia",
      "Veterinaria",
      "Instrumentación quirúrgica",
      "Radiología",
      "Hemoterapia",
      "Anestesiología",
      "Diagnóstico por imágenes",
      "Oftalmología (técnicas)"
    ],
    bannerImg: "/images/areas/banner-salud.webp",
    whatsappUrl:
      "https://chat.whatsapp.com/JLTcLcIfkxpA2NNbWNu5hD?s=cl&p=i&mlu=4&ilr=4",
    referentes: [
      {
        nombre: "Lucía Bastías",
        rol: "Referente",
        carrera: "Estudiante de Medicina",
        foto: "/images/referentes/lucia-bastias.webp"
      },
      {
        nombre: "Agustina Alvarez",
        rol: "Referente",
        carrera: "Estudiante de Nutrición",
        foto: "/images/referentes/agustina-alvarez.webp"
      }
    ]
  },
  {
    slug: "psico-educacion",
    nombre: "PSICO-EDUCACIÓN",
    comunidad: "Comunidad de Estudiantes",
    lema: "Contención emocional, fortalecimiento de vínculos, apoyo escolar y talleres formativos.",
    descripcionCorta:
      "Contención emocional, fortalecimiento de vínculos, apoyo escolar y talleres psicoeducativos para niños, jóvenes y familias.",
    presentacion:
      "El Área de Psico-Educación nuclea a estudiantes de psicología, psicopedagogía y ciencias de la educación. Trabajamos en el desarrollo integral de la persona humana, ofreciendo espacios de escucha activa, fortalecimiento del aprendizaje escolar y herramientas socioemocionales para infancias y familias.",
    queHacemos: [
      "Espacios de apoyo escolar, estímulo de la lectocomprensión y actividades lúdicas.",
      "Talleres de manejo de emociones, prevención de consumos y habilidades vinculares.",
      "Charlas universitarias sobre manejo del estrés y la ansiedad previa a exámenes.",
      "Acompañamiento a padres y docentes de comunidades en situación de vulnerabilidad."
    ],
    carreras: [
      "Profesorados (Letras, Historia, Geografía, Filosofía, Ciencias Sagradas)",
      "Idiomas (profesorados, traductorados, tecnicaturas)",
      "Ciencias de la Educación",
      "Educación Primaria",
      "Educación Inicial",
      "Educación para Personas Sordas",
      "Pedagogía terapéutica en discapacidad (intelectual, visual, sordos)",
      "Psicología",
      "Psicopedagogía",
      "Terapia Ocupacional",
      "Musicoterapia",
      "Acompañante Terapéutico",
      "Educación Física",
      "Profesorado de Música y otros instrumentos, Danzas, Teatro / Arte Dramático",
      "Turismo y Hotelería",
      "Arqueología"
    ],
    bannerImg: "/images/areas/banner-psico-educacion.webp",
    whatsappUrl:
      "https://chat.whatsapp.com/IyyZGYQ4SUf9wki3T2SJnJ?s=sh&p=a&mlu=4&ilr=4&iam=2",
    referentes: [
      {
        nombre: "Lourdes Gonzalez",
        rol: "Referente",
        carrera: "Estudiante de Psicología",
        foto: "/images/referentes/lourdes-gonzalez.webp"
      },
      {
        nombre: "Fernanda Geredus",
        rol: "Referente",
        carrera: "Estudiante de Historia",
        foto: "/images/referentes/fernanda-geredus.webp"
      }
    ]
  },
  {
    slug: "jovenes-profesionales",
    nombre: "JÓVENES PROFESIONALES",
    comunidad: "Comunidad de Jóvenes Profesionales",
    lema: "Acompañamiento, espiritualidad y fraternidad en la transición e inicio del ejercicio profesional.",
    descripcionCorta:
      "Acompañamos a estudiantes en etapa de tesis, prácticas profesionales finales y graduados recientes en su inserción laboral.",
    presentacion:
      "La Comunidad de Jóvenes Profesionales de la PUM brinda un espacio de discernimiento, fraternidad y contención para quienes se encuentran finalizando sus carreras (tesis, prácticas) o dando sus primeros pasos en el mundo laboral. Buscamos iluminar la vida laboral desde los valores del Evangelio, promoviendo un liderazgo ético y con impacto social.",
    queHacemos: [
      "Encuentros mensuales de espiritualidad, discernimiento profesional y comunidad.",
      "Charlas con graduados y líderes de sectores sobre ética profesional y liderazgo.",
      "Mentorías para la preparación de currículums, entrevistas y transición a la vida laboral.",
      "Participación activa como tutores y profesionales de apoyo en proyectos comunitarios."
    ],
    carreras: [
      "Graduados recientes de todas las disciplinas",
      "Estudiantes en etapa de tesis final",
      "Prácticas profesionales",
      "Jóvenes insertándose en el mundo del trabajo"
    ],
    bannerImg: "/images/areas/banner-jovenes-profesionales.webp",
    whatsappUrl: "https://chat.whatsapp.com/IFcWlyNdUdS0PNepeeO86T",
    referentes: [
      {
        nombre: "Referente Profesionales",
        rol: "Referente",
        carrera: "Licenciado / Joven Profesional"
      },
      {
        nombre: "Co-Referente Profesionales",
        rol: "Referente",
        carrera: "Graduada reciente"
      }
    ]
  }
];
