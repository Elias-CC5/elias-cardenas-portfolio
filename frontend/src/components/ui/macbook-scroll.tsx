/**
 * ─────────────────────────────────────────────────────────────
 *  TODO EL CONTENIDO EDITABLE VIVE AQUÍ
 *  Cambia textos, rutas de fotos y mensajes sin tocar componentes.
 * ─────────────────────────────────────────────────────────────
 */

export interface Photo {
  /** Ruta dentro de /public. Reemplaza el archivo y listo. */
  src: string;
  /** Texto alternativo (accesibilidad). */
  alt: string;
  /** Pequeña descripción que aparece sobre la foto. */
  caption: string;
}

export type MemoryIcon = "memory" | "laugh" | "future";

export interface MemoryCardData {
  id: string;
  icon: MemoryIcon;
  label: string;
  title: string;
  /** Mensaje principal (siempre visible). */
  text: string;
  /** Mensaje adicional que se revela al hacer clic. */
  extra: string;
}

export interface BirthdayData {
  name: string;
  firstName: string;
  meta: { title: string; description: string };
  intro: {
    eyebrow: string;
    question: string;
    /** Palabra de la pregunta que se resalta con degradado. */
    highlight: string;
    button: string;
  };
  hero: {
    topLeft: string;
    topRight: string;
    eyebrow: string;
    titleOutline: string;
    titleSolid: string;
    message: string;
    cta: string;
    /** id de la sección a la que hace scroll el botón principal. */
    ctaTarget: string;
    scrollLabel: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    photos: Photo[];
  };
  memories: {
    eyebrow: string;
    title: string;
    hint: string;
    revealHint: string;
    closeHint: string;
    cards: MemoryCardData[];
  };
  gift: {
    preface: string;
    openButton: string;
    revealTitle: string;
    revealEmoji: string;
    revealMessage: string;
    replayButton: string;
    backButton: string;
    footer: string;
  };
  music: {
    /** Archivo local opcional. Si no existe, el reproductor no se muestra. */
    src: string;
    label: string;
    playingLabel: string;
    pausedLabel: string;
  };
}

export const birthday: BirthdayData = {
  name: "Sueña Lozano",
  firstName: "Sueña",

  meta: {
    title: "Para Sueña · Una sorpresa",
    description: "Una pequeña sorpresa de cumpleaños hecha especialmente para ti.",
  },

  intro: {
    eyebrow: "Solo para ti",
    question: "¿Crees que me olvidé de tu cumple, bro?",
    highlight: "bro?",
    button: "JAJA, CONTINÚA 👀",
  },

  hero: {
    topLeft: "Para Sueña",
    topRight: "Edición de cumpleaños",
    eyebrow: "Hoy es tu día",
    titleOutline: "FELIZ",
    titleSolid: "CUMPLEAÑOS",
    message:
      "Bro, ¿de verdad pensaste que me iba a olvidar de un día tan importante? JAJA. Hoy toca celebrar como se debe. Esta pequeña sorpresa es para ti.",
    cta: "DESCUBRE TU REGALO ✨",
    ctaTarget: "regalo",
    scrollLabel: "Desliza",
  },

  gallery: {
    eyebrow: "Galería",
    title: "LOS MOMENTOS QUE QUEDAN",
    subtitle: "Un pequeño recorrido por los recuerdos.",
    // Fotos de /public/images. Los espacios del nombre se escriben como %20.
    // El orden de la lista es el orden de la galería; edita "caption" a tu gusto.
    photos: [
      {
        src: "/images/iamgen2.png",
        alt: "Recuerdo 1 con Sueña",
        caption: "Un día para recordar",
      },
      {
        src: "/images/image.png",
        alt: "Recuerdo 2 con Sueña",
        caption: "Risas sin explicación",
      },
      {
        src: "/images/image%20copy.png",
        alt: "Recuerdo 3 con Sueña",
        caption: "Plan improvisado, recuerdo perfecto",
      },
      {
        src: "/images/image%20copy%202.png",
        alt: "Recuerdo 4 con Sueña",
        caption: "Buena compañía",
      },
      {
        src: "/images/image%20copy%203.png",
        alt: "Recuerdo 5 con Sueña",
        caption: "Cuando todo salió bien",
      },
      {
        src: "/images/image%20copy%204.png",
        alt: "Recuerdo 6 con Sueña",
        caption: "De los que se quedan",
      },
      {
        src: "/images/image%20copy%205.png",
        alt: "Recuerdo 7 con Sueña",
        caption: "Y las que vienen",
      },
    ],
  },

  memories: {
    eyebrow: "Mensajes",
    title: "ALGO QUE NO PODÍA FALTAR...",
    hint: "Toca cada tarjeta para descubrir algo más.",
    revealHint: "Toca para revelar",
    closeHint: "Cerrar",
    cards: [
      {
        id: "recuerdos",
        icon: "memory",
        label: "01 · Los recuerdos",
        title: "Los recuerdos",
        text: "Hay momentos que se quedan guardados para siempre.",
        extra:
          "Cada plan, cada foto y cada salida improvisada valen más que cualquier regalo. Gracias por ser parte de esas historias.",
      },
      {
        id: "risas",
        icon: "laugh",
        label: "02 · Las risas",
        title: "Las risas",
        text: "Gracias por esos momentos que terminan en una risa que no se puede explicar.",
        extra: "Las mejores risas son las que no necesitan contexto. Y contigo, sobran.",
      },
      {
        id: "futuro",
        icon: "future",
        label: "03 · Lo que viene",
        title: "Lo que viene",
        text: "Que este nuevo año venga con experiencias increíbles, metas cumplidas y muchas historias que contar.",
        extra: "Ve por todo lo que te propongas. Aquí vas a tener a alguien aplaudiéndote desde primera fila.",
      },
    ],
  },

  gift: {
    preface: "OK BRO, UNA ÚLTIMA COSA...",
    openButton: "ABRIR MI REGALO 🎁",
    revealTitle: "FELIZ CUMPLE, SUEÑA LOZANO",
    revealEmoji: "🥳",
    revealMessage:
      "Que nunca te falten motivos para reír, personas que te quieran de verdad y sueños por cumplir. Disfruta tu día al máximo, bro. Te mereces un año increíble.",
    replayButton: "Repetir la celebración",
    backButton: "Volver a la galería",
    footer: "Hecho con cariño, solo para ti.",
  },

  music: {
    src: "/music/birthday-song.mp3",
    label: "Música",
    playingLabel: "Sonando",
    pausedLabel: "En pausa",
  },
};