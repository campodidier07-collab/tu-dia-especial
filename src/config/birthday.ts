export type SceneId =
  | 'countdown'
  | 'gift'
  | 'hero'
  | 'letter'
  | 'memories'
  | 'video'
  | 'wishes'
  | 'finale';

export type LetterParagraph =
  | string
  | {
      text: string;
      style?: 'normal' | 'strong' | 'italic';
    };

export interface MemoryPhoto {
  id: string;
  src: string;
  caption: string;
  tiltDeg: number;
  orientation?: 'portrait' | 'landscape';
}

export interface VideoClip {
  id: string;
  src: string;
  title: string;
  subtitle?: string;
}

export interface BirthdayConfig {
  recipientName: string;
  countdown: {
    /** Fecha y hora exacta del cumpleaños en formato ISO con zona horaria */
    targetDateIso: string;
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    waitingStatus: string;
    lockedButton: string;
    unlockedStatus: string;
    unlockedButton: string;
  };
  gift: {
    eyebrow: string;
    prompt: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    cta: string;
    floatingPhotos: Array<{ src: string; alt: string }>;
  };
  letter: {
    title: string;
    greeting: string;
    paragraphs: LetterParagraph[];
    typingSpeedMs: number;
    cta: string;
  };
  memories: {
    title: string;
    subtitle: string;
    photos: MemoryPhoto[];
    ctaVideo: string;
    ctaSkipVideo: string;
  };
  video: {
    /** Cambia a false si prefieres saltar la pantalla de video e ir directo a Deseos */
    enabled: boolean;
    title: string;
    subtitle: string;
    cta: string;
    clips: VideoClip[];
  };
  wishes: {
    title: string;
    subtitle: string;
    body: string;
    cta: string;
  };
  finale: {
    rotatingTitles: string[];
    line1: string;
    line2: string;
    signOff: string;
    replayCta: string;
  };
  music: {
    /** Coloca tu canción en public/media/music.mp3 y cambia esto a '/media/music.mp3' si prefieres audio local */
    src: string;
    youtubeVideoId: string;
    title: string;
    artist: string;
    volume: number;
  };
}

export const BIRTHDAY_CONFIG: BirthdayConfig = {
  recipientName: 'Mi Amiga Especial',

  countdown: {
    targetDateIso: '2026-11-28T00:00:00-05:00',
    eyebrow: 'CONTANDO LAS HORAS Y LOS MINUTOS',
    titleLine1: 'Tu Día Especial',
    titleLine2: 'Ya Casi Llega',
    subtitle: 'Algo muy bonito se está preparando para ti',
    waitingStatus: 'Unos instantes más...',
    lockedButton: 'ESPERA HASTA EL MOMENTO',
    unlockedStatus: '¡Hoy es tu día especial!',
    unlockedButton: 'ABRIR TU REGALO',
  },

  gift: {
    eyebrow: 'HAY ALGO PARA TI',
    prompt: 'haz clic para abrir tu regalo',
  },

  hero: {
    eyebrow: 'UNA CARTA PARA TI',
    titleLine1: 'En Tu Día',
    titleLine2: 'Especial',
    subtitle: 'Que este nuevo año de tu vida\nesté lleno de alegría, amor y grandes sueños.',
    cta: 'LEER MI CARTA',
    floatingPhotos: [
      { src: 'media/photos/foto-03.jpeg', alt: 'Recuerdo especial 1' },
      { src: 'media/photos/foto-05.jpeg', alt: 'Recuerdo especial 2' },
      { src: 'media/photos/foto-18.jpeg', alt: 'Recuerdo especial 3' },
      { src: 'media/photos/foto-06.jpeg', alt: 'Recuerdo especial 4' },
      { src: 'media/photos/foto-13.jpeg', alt: 'Recuerdo especial 5' },
      { src: 'media/photos/foto-25.jpeg', alt: 'Recuerdo especial 6' },
    ],
  },

  letter: {
    title: 'Feliz Cumpleaños',
    greeting: '¡FELIZ CUMPLEAÑOS A UNA PERSONA MUY ESPECIAL!',
    paragraphs: [
      'Hoy es un día muy especial, porque se celebra la vida de una persona que, sin darse cuenta, se ha convertido en alguien muy importante para mí.',
      'A veces la vida nos sorprende poniendo en nuestro camino personas que terminan dejando huellas muy bonitas, y tú eres una de ellas. Desde que te conozco hemos compartido tantas cosas, aventuras, locuras, risas, momentos inesperados y experiencias que, sin importar cuánto tiempo pase, siempre voy a recordar con muchísimo cariño.',
      'Si algo tengo claro es que cada momento vivido contigo ha hecho que nuestra amistad tenga un significado especial. Porque no se trata solamente de las veces que hemos salido, de las cosas que hemos hecho o de todas las aventuras que hemos tenido, sino de cada pequeño instante que, de una u otra manera, se ha convertido en un recuerdo que vale la pena guardar.',
      'Quiero que sepas lo mucho que valoro tu amistad. Gracias por ser parte de tantos momentos, por las risas, por las ocurrencias, por cada experiencia y por todos esos recuerdos que hemos ido construyendo. Quizás no siempre te lo diga, pero me alegra muchísimo haberte conocido y que la vida nos haya permitido coincidir.',
      'Hoy deseo que la vida te regale todo eso bonito que mereces. Que nunca te falten motivos para sonreír, personas que te quieran de verdad, sueños por cumplir y fuerzas para superar cualquier obstáculo. Que cada nuevo capítulo de tu vida venga acompañado de oportunidades, experiencias inolvidables y muchísima felicidad.',
      'Nunca dejes de ser esa persona que eres, con esa esencia que te hace única. Sigue soñando, creciendo, disfrutando, equivocándote, aprendiendo y viviendo cada aventura que la vida tenga preparada para ti.',
      'Y, sobre todo, espero que nunca olvides que aquí tienes a alguien que te aprecia muchísimo, que se alegra de verte crecer y cumplir tus sueños, y que siempre va a guardar con cariño cada uno de los momentos que hemos compartido.',
      'No sé cuántas aventuras más nos esperan, cuántas historias nos faltan por contar o cuántos recuerdos nos quedan por construir, pero sí espero que sean muchísimos. Porque todavía nos quedan muchas risas, locuras, fotografías y momentos que algún día recordaremos con una sonrisa.',
      {
        text: 'Gracias por llegar a mi vida y por hacer parte de mi historia. Qué bonito ha sido coincidir contigo y qué bonito será seguir compartiendo nuevos momentos.',
        style: 'strong',
      },
      '¡FELIZ CUMPLEAÑOS! Que la vida te abrace siempre con cosas maravillosas. Te mereces todo lo bonito de este mundo. ❤️',
      {
        text: 'Porque hay momentos que se convierten en recuerdos, y personas que hacen que esos recuerdos sean inolvidables.',
        style: 'italic',
      },
    ],
    typingSpeedMs: 18,
    cta: 'NUESTROS RECUERDOS',
  },

  memories: {
    title: 'Nuestros Recuerdos',
    subtitle: '27 momentos guardados con cariño',
    photos: [
      { id: 'm01', src: 'media/photos/foto-01.jpeg', caption: 'Risas sin filtro', tiltDeg: -2.4, orientation: 'landscape' },
      { id: 'm02', src: 'media/photos/foto-02.jpeg', caption: 'De esas salidas buenas', tiltDeg: 2.1, orientation: 'landscape' },
      { id: 'm03', src: 'media/photos/foto-03.jpeg', caption: 'Momento inolvidable', tiltDeg: -1.8, orientation: 'portrait' },
      { id: 'm04', src: 'media/photos/foto-04.jpeg', caption: 'Locuras nuestras', tiltDeg: 2.6, orientation: 'landscape' },
      { id: 'm05', src: 'media/photos/foto-05.jpeg', caption: 'Capturando instantes', tiltDeg: -2.2, orientation: 'portrait' },
      { id: 'm06', src: 'media/photos/foto-06.jpeg', caption: 'Buena vibra siempre', tiltDeg: 1.9, orientation: 'portrait' },
      { id: 'm07', src: 'media/photos/foto-07.jpeg', caption: 'Cómplices de todo', tiltDeg: -2.5, orientation: 'portrait' },
      { id: 'm08', src: 'media/photos/foto-08.jpeg', caption: 'Aventuras contigo', tiltDeg: 2.3, orientation: 'landscape' },
      { id: 'm09', src: 'media/photos/foto-09.jpeg', caption: 'Energía bonita', tiltDeg: -1.7, orientation: 'landscape' },
      { id: 'm10', src: 'media/photos/foto-10.jpeg', caption: 'Para el recuerdo', tiltDeg: 2.5, orientation: 'landscape' },
      { id: 'm11', src: 'media/photos/foto-11.jpeg', caption: 'Recuerdo favorito', tiltDeg: -2.3, orientation: 'portrait' },
      { id: 'm12', src: 'media/photos/foto-12.jpeg', caption: 'Historias que quedan', tiltDeg: 2.0, orientation: 'landscape' },
      { id: 'm13', src: 'media/photos/foto-13.jpeg', caption: 'Sonrisas reales', tiltDeg: -2.6, orientation: 'portrait' },
      { id: 'm14', src: 'media/photos/foto-14.jpeg', caption: 'Días que suman', tiltDeg: 1.8, orientation: 'portrait' },
      { id: 'm15', src: 'media/photos/foto-15.jpeg', caption: 'Siempre sumando', tiltDeg: -2.0, orientation: 'portrait' },
      { id: 'm16', src: 'media/photos/foto-16.jpeg', caption: 'Detalles que importan', tiltDeg: 2.4, orientation: 'portrait' },
      { id: 'm17', src: 'media/photos/foto-17.jpeg', caption: 'Otro capítulo más', tiltDeg: -1.9, orientation: 'landscape' },
      { id: 'm18', src: 'media/photos/foto-18.jpeg', caption: 'Momentos que brillan', tiltDeg: 2.2, orientation: 'portrait' },
      { id: 'm19', src: 'media/photos/foto-19.jpeg', caption: 'Risas hasta llorar', tiltDeg: -2.4, orientation: 'portrait' },
      { id: 'm20', src: 'media/photos/foto-20.jpeg', caption: 'De los mejores días', tiltDeg: 2.1, orientation: 'landscape' },
      { id: 'm21', src: 'media/photos/foto-21.jpeg', caption: 'Instantes eternos', tiltDeg: -1.6, orientation: 'portrait' },
      { id: 'm22', src: 'media/photos/foto-22.jpeg', caption: 'Pura buena energía', tiltDeg: 2.5, orientation: 'portrait' },
      { id: 'm23', src: 'media/photos/foto-23.jpeg', caption: 'Recuerdo en Polaroid', tiltDeg: -2.2, orientation: 'portrait' },
      { id: 'm24', src: 'media/photos/foto-24.jpeg', caption: 'Qué bonito coincidir', tiltDeg: 1.9, orientation: 'landscape' },
      { id: 'm25', src: 'media/photos/foto-25.jpeg', caption: 'Aventura desbloqueada', tiltDeg: -2.3, orientation: 'portrait' },
      { id: 'm26', src: 'media/photos/foto-26.jpeg', caption: 'Para nunca olvidar', tiltDeg: 2.2, orientation: 'portrait' },
      { id: 'm27', src: 'media/photos/foto-27.jpeg', caption: '¡Feliz vuelta al sol!', tiltDeg: -1.8, orientation: 'landscape' },
    ],
    ctaVideo: 'VER NUESTROS VIDEOS',
    ctaSkipVideo: 'DESEOS DE CUMPLEAÑOS',
  },

  video: {
    enabled: true,
    title: 'Un Momento Para Ti',
    subtitle: '3 videos muy especiales',
    cta: 'DESEOS DE CUMPLEAÑOS',
    clips: [
      {
        id: 'v1',
        src: 'media/videos/video-01.mp4',
        title: 'Momento 1',
        subtitle: 'Recuerdo en movimiento',
      },
      {
        id: 'v2',
        src: 'media/videos/video-02.mp4',
        title: 'Momento 2',
        subtitle: 'Risas que se quedan guardadas',
      },
      {
        id: 'v3',
        src: 'media/videos/video-03.mp4',
        title: 'Momento 3',
        subtitle: 'Nuestro recuerdo especial',
      },
    ],
  },

  wishes: {
    title: 'Deseos de Cumpleaños',
    subtitle: 'Feliz cumpleaños, amiga querida',
    body: 'Te deseo muchísima felicidad, salud, éxitos y bendiciones infinitas en este nuevo capítulo de tu vida. Que cada uno de tus sueños se haga realidad, que tus días estén llenos de alegría y que tu corazón siempre encuentre paz. Gracias por ser una parte tan hermosa de mi vida. ¡Nunca dejes de brillar!',
    cta: 'UNA COSA MÁS',
  },

  finale: {
    rotatingTitles: ['Feliz Cumpleaños', 'Con Todo Mi Cariño', 'Siempre Contigo'],
    line1: 'Gracias por formar parte de mi vida.',
    line2: 'Espero que este pequeño detalle haga tu día especial aún más bonito.',
    signOff: 'El martes le partimos la torta JAJAJ.',
    replayCta: 'VOLVER A EMPEZAR',
  },

  music: {
    src: '',
    youtubeVideoId: '2Y4zvxK0wYM',
    title: 'BAILE INoLVIDABLE',
    artist: 'Bad Bunny',
    volume: 0.55,
  },
};
