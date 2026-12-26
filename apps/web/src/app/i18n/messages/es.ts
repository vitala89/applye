import { Messages } from '../messages';

export const es: Messages = {
  meta: {
    title: 'Applye: redactar está automatizado. Enviar, no.',
    description:
      'Applye Desktop es una app local y gratuita para buscar trabajo. La web de Career Intelligence está en desarrollo y aún no existe.',
  },

  nav: {
    how: 'Cómo funciona',
    methodology: 'Metodología',
    docs: 'Documentación',
    changelog: 'Cambios',
    sourceSoon: 'Código: pronto',
    menu: 'Menú',
    language: 'Idioma',
    themeToLight: 'Cambiar al tema claro',
    themeToDark: 'Cambiar al tema oscuro',
  },

  footer: {
    docs: 'Documentación',
    manifesto: 'Manifiesto',
    methodology: 'Metodología',
    compare: 'Comparativa',
    blog: 'Blog',
    changelog: 'Cambios',
    press: 'Prensa',
    privacy: 'Privacidad',
    cookies: 'Cookies',
    sustain: 'Apoyar',
    groupProduct: 'Producto',
    groupProject: 'Proyecto',
    groupLegal: 'Legal',
    groupConnect: 'Conectar',
    contact: 'Contacto',
    licence: 'Licencia MIT',
    builtBy: 'Creado por',
  },

  consent: {
    body: 'Un contador sin cookies ya registra las visitas sin almacenar nada ni identificar a nadie. Google Analytics mostraría además qué se lee y qué se pulsa, y solo se carga si tú lo permites. Sin cookies en ningún caso. Applye Desktop no envía telemetría propia.',
    learnMore: 'Qué se recoge',
    decline: 'Rechazar',
    allow: 'Permitir analítica',
  },

  docsInEnglishNote:
    'La aplicación está disponible en seis idiomas. La documentación, de momento, solo en inglés: traducirla bien lleva tiempo, y un manual traducido a máquina sería peor que un enlace honesto al original.',

  hero: {
    titleTop: 'Redactar está automatizado.',
    titleAccent: 'Enviar, no.',
    sub: 'Applye lee una oferta como lo haría un reclutador, redacta el CV para ella y ahí se detiene. Funciona en tu ordenador, y tus datos se quedan en él.',
    exampleAlt:
      'Ejemplo: una oferta de Fullstack Engineer obtiene un encaje de 72 y le falta un requisito, alemán B2.',
    readDocs: 'Leer la documentación',
    download: 'Descargar',
    downloadSoon: 'Descarga: muy pronto',
    downloadSoonWhy:
      'Los instaladores firmados llegan con la primera versión pública. Hasta entonces la app se compila desde el código fuente, y la documentación te guía paso a paso.',
    viewSource: 'Ver el código en GitHub',
    sourceSoon: 'Código: muy pronto',
  },

  statement:
    'Applye es una aplicación de escritorio para toda la búsqueda de trabajo. Comprueba el encaje, redacta los documentos y guarda cada candidatura en un solo lugar.',

  facts: {
    intro:
      'Gratis, de código abierto y pensada para que nunca tengas que dejar tu búsqueda de trabajo en el servidor de otro.',
    link: 'Leer la garantía de datos',
    labels: [
      'Cuentas de Applye que tienes que crear',
      'Idiomas para tus CV y cartas',
      'Archivo SQLite en tu disco lo contiene todo',
      'Licencia del núcleo de escritorio gratuito',
    ],
  },

  scene: {
    title: 'Pega una oferta y mira dónde se detiene la máquina.',
    alt: 'La aplicación Applye: una oferta recibe un 72, una línea del CV se reescribe para que la revises y el último paso, enviar, queda en tus manos.',
  },

  engines: {
    title: 'Funciona con la IA que ya pagas.',
    note: 'Marcas independientes de sus titulares. No implica afiliación ni respaldo.',
  },

  work: {
    title: 'Cuatro tareas que te quita de encima',
    items: [
      {
        nav: 'Leer la oferta',
        title: 'Lee la oferta como un reclutador',
        body: 'Recibes una puntuación de encaje, las palabras clave que faltan y las señales de alarma. La misma oferta nunca se puntúa dos veces, así que no la pagas dos veces.',
      },
      {
        nav: 'Reescribir el CV',
        title: 'Reescribe el CV y luego lo discute',
        body: 'Una pasada reescribe, la siguiente critica y la última genera un PDF limpio que un ATS puede leer. Lees cada línea antes de que se convierta en archivo.',
      },
      {
        nav: 'Llevar la cuenta',
        title: 'Recuerda cada candidatura',
        body: 'Arrastra un puesto de enviado a entrevista y a oferta. Las fechas se rellenan solas, y un seguimiento atrasado lleva un aviso.',
      },
      {
        nav: 'Trámites locales',
        title: 'Prepara los trámites locales',
        body: 'En Alemania, la Agentur für Arbeit pide pruebas de que buscas trabajo. Applye crea ese informe con las candidaturas que ya sigues.',
      },
    ],
    reportAlt:
      'Informe alemán de búsqueda de empleo creado por Applye, con cinco candidaturas, su estado y su fecha',
  },

  line: {
    title: 'Hay una línea, y Applye se queda en su lado',
    you: 'Tú',
    rows: [
      { applye: 'Lee y puntúa la oferta', you: 'Decidir si vale la pena' },
      { applye: 'Redacta el CV y la carta', you: 'Revisar cada línea' },
      { applye: 'Aquí no hace nada', you: 'Enviar' },
      { applye: 'Anota las fechas y te avisa', you: 'Hablar con las personas' },
    ],
  },

  closing: {
    title: 'El último clic es tuyo',
    sub: 'Todo lo anterior puede ir más rápido.',
    platforms: 'macOS, Windows y Linux',
  },

  faq: {
    title: 'Respuestas directas.',
    items: [
      {
        q: '¿Cómo funciona la puntuación?',
        a: 'Pegas una oferta; el código extrae los requisitos y Applye pide a tu IA que la lea como lo haría un reclutador o un ATS: puntuación de encaje, palabras clave que faltan y señales de alarma. La misma oferta nunca se puntúa dos veces: el resultado se guarda en caché según un hash del texto, así que releerla no cuesta tokens.',
      },
      {
        q: '¿De verdad es gratis?',
        a: 'El núcleo de escritorio de Applye tiene licencia MIT y es gratuito, y funciona sin una suscripción de Applye. Los servicios web o alojados opcionales podrán tener planes de pago independientes; el flujo local de escritorio seguirá siendo utilizable sin ellos.',
      },
      {
        q: '¿Qué IA necesito?',
        a: 'O bien una clave de API propia (Anthropic o DeepSeek), o bien una suscripción de CLI que ya tengas - Claude Code o Codex - conectada de forma que no gastes tokens de API adicionales. Codex es la vía para los modelos de OpenAI; no existe un modo de OpenAI por clave de API. Google no es compatible en absoluto: Gemini CLI se retiró para cuentas personales en junio de 2026. La IA es opcional: no se llama a ningún modelo hasta que tú lo pides.',
      },
      {
        q: '¿Mis datos son privados?',
        a: 'Applye Desktop es privado por defecto. Tu perfil, tus vacantes y tus documentos están en una base de datos SQLite local, sin cuenta de Applye y sin sincronización automática en la nube. Los datos salen del equipo solo cuando llamas expresamente a un proveedor de IA que configuraste. Un futuro producto web guardará sus propios datos en un servidor. Hoy no está disponible, y una cuenta web no subiría por sí sola los datos del escritorio. Discover sigue trayendo feeds públicos a tu equipo.',
      },
      {
        q: '¿Se inscribe por mí?',
        a: 'Nunca. Toda la aplicación está construida alrededor de esa línea. Applye puntúa, redacta y sugiere, y después te devuelve el control. Lees cada palabra y pulsas enviar tú. Al otro lado hay una persona, y esa relación es tuya, no de un bot.',
      },
      {
        q: '¿Funciona fuera de Alemania?',
        a: 'Sí, en cualquier sitio. Nada del ciclo principal depende de un país: pegas una oferta, se puntúa contra tu perfil, la adaptas y la sigues. Lo que cambia según el mercado es el papeleo que la rodea, y Applye lo cubre donde existe: para Alemania, el informe Eigenbemühungen y documentos en alemán; para quien se presenta desde otro país, visado y Tarjeta Azul. Son extras, nunca requisitos.',
      },
    ],
  },
};
