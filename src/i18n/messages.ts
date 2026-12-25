export const languages = ['en', 'fr', 'es', 'de'] as const

export type Lang = (typeof languages)[number]

export const languageNames: Record<Lang, string> = {
  en: 'English',
  fr: 'Français',
  es: 'Español',
  de: 'Deutsch',
}

const en = {
  skip: 'Skip to content',
  menu: 'Menu',
  language: 'Language',
  nav: {
    home: 'Home',
    illustrations: 'Illustrations',
    development: 'Development',
    contact: 'Contact',
    legal: 'Legal notice',
    privacy: 'Privacy',
    cookies: 'Cookies',
    terms: 'Terms',
  },
  footer: 'Duclems - Art, Code & creation.',
  footerLegalLabel: 'Legal pages',
  descriptions: {
    home: 'Duclems - Art, Code & creation. Illustrations, Twitch tools and custom commissions.',
    illustrations:
      'I draw character sketches and colored illustrations for OCs, VTubers and favorite heroes. Each artwork has a title and a description.',
    development:
      'Twitch overlays, widgets and tools, including KeoBlaBla, Nejda’s waiting room intro, MnZucchini’s chat overlay, and my chat overlay with music widget.',
    contact:
      'Write to me on Twitch or on VGen. Commission orders are placed on VGen.',
    legal:
      'Legal notice for duclems.fr: publisher, host, copyright and contact details for Duclems.',
    privacy:
      'Privacy policy for duclems.fr: language storage, host logs, messages, orders, retention, rights and CNIL complaint.',
    cookies:
      'Cookies and local storage on duclems.fr: only the language is saved, with no analytics or advertising tracker.',
    terms:
      'Commission terms for Duclems: VGen orders, starting prices, delivery, withdrawal rights and consumer mediation.',
    notFound:
      'This page could not be found on duclems.fr. Return home for illustrations and development.',
  },
  home: {
    titleLine1: 'Art, Code &',
    titleLine2: 'creation.',
    heroAlt:
      'Purple floral illustration I made, with white daisies, green leaves and the words Let possibilities bloom.',
    cta: 'Explore my work',
    featured: 'Find me',
  },
  illustrations: {
    kicker: 'Illustrations',
    title: 'Soft lines, bright characters.',
    openVgen: 'Open VGen',
  },
  development: {
    kicker: 'Development',
    title: 'Twitch overlay and tools.',
    open: 'Open on Twitch',
    openStore: 'Microsoft Store',
    projects: {
      keoblabla: {
        tag: 'Twitch panel',
        title: 'KeoBlaBla',
        alts: [
          'KeoBlaBla banner with the permission and settings panels, the KeoBlaBla title and Keola.',
        ],
      },
      nejda: {
        tag: 'Waiting room intro',
        title: 'Nejda',
        alts: [
          "Nejda waiting room intro with a cafe scene, a date card and the title J'arrive.",
        ],
      },
      mnzucchini: {
        tag: 'Chat overlay',
        title: 'MnZucchini',
        alts: [
          'Hand-drawn chat overlay for MnZucchini, with the title CHAT, sample messages and a teal character.',
        ],
      },
      duclems: {
        tag: 'Chat overlay and music widget',
        title: 'Duclems',
        alts: [
          'Duclems stream overlay with chat messages on the left and a music widget showing Lost Weekend.',
        ],
      },
      duclaunchstream: {
        tag: 'Stream launcher',
        title: 'DucLaunchStream',
        alts: [
          'DucLaunchStream window listing stream apps such as Elgato Stream Deck, Hi-TTS and OBS Studio, with a Launch all button.',
        ],
      },
      hichat: {
        tag: 'Twitch chat over games',
        title: 'HiChat',
        alts: [
          'HiChat overlay showing a Twitch chat message from Duclems saying Hello, with a camera icon and badges.',
        ],
      },
    },
    prev: 'Previous image',
    next: 'Next image',
  },
  gallery: {
    sketch: 'Sketch',
    colored: 'Colored sketch',
    chibi: 'Chibi',
    original: 'Original artwork',
    about: 'About this artwork',
    back: 'Back to illustrations',
    prev: 'Previous illustration',
    next: 'Next illustration',
    open: 'View larger',
    close: 'Close',
  },
  contact: {
    kicker: 'Contact',
    title: 'Write to me.',
    intro:
      'For a question about a commission or an overlay, use one of these contacts. Orders themselves are placed on VGen.',
  },
  notFound: {
    nav: '404',
    kicker: '404',
    title: 'This page could not be found.',
    text: 'The address may have changed, or the page never existed. You can go back to the home page.',
    home: 'Back to home',
  },
}

type DeepString<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? DeepString<U>[]
    : { [K in keyof T]: DeepString<T[K]> }

export type Messages = DeepString<typeof en>

const fr = {
  skip: 'Aller au contenu',
  menu: 'Menu',
  language: 'Langue',
  nav: {
    home: 'Accueil',
    illustrations: 'Illustrations',
    development: 'Développement',
    contact: 'Contact',
    legal: 'Mentions légales',
    privacy: 'Confidentialité',
    cookies: 'Cookies',
    terms: 'CGV',
  },
  footer: 'Duclems - Art, Code & création.',
  footerLegalLabel: 'Pages légales',
  descriptions: {
    home: 'Duclems - Art, Code & création. Illustrations, outils Twitch et commissions.',
    illustrations:
      'Je dessine des croquis et des illustrations colorées pour OC, VTubers et personnages préférés. Chaque œuvre a un titre et une description.',
    development:
      'Overlays, widgets et outils Twitch, dont KeoBlaBla, l’intro waiting room de Nejda, l’overlay chat de MnZucchini, et mon overlay chat avec widget musique.',
    contact:
      'Écris-moi sur Twitch ou sur VGen. Les commandes se passent sur VGen.',
    legal:
      'Mentions légales de duclems.fr : éditeur, hébergeur, droit d’auteur et contact de Duclems.',
    privacy:
      'Politique de confidentialité de duclems.fr : langue mémorisée, journaux d’hébergement, messages, commandes, durées, droits et CNIL.',
    cookies:
      'Cookies et stockage local sur duclems.fr : seule la langue est mémorisée, sans mesure d’audience ni publicité.',
    terms:
      'CGV des commissions Duclems : commandes VGen, prix de départ, livraison, rétractation et médiation.',
    notFound:
      'Cette page est introuvable sur duclems.fr. Reviens à l’accueil pour les illustrations et le développement.',
  },
  home: {
    titleLine1: 'Art, Code &',
    titleLine2: 'création.',
    heroAlt:
      'Illustration florale violette que j’ai faite, avec des marguerites blanches, des feuilles vertes et les mots Let possibilities bloom.',
    cta: 'Voir mon travail',
    featured: 'Me retrouver',
  },
  illustrations: {
    kicker: 'Illustrations',
    title: 'Traits doux, personnages lumineux.',
    openVgen: 'Ouvrir VGen',
  },
  development: {
    kicker: 'Développement',
    title: 'Overlay Twitch et outils.',
    open: 'Voir sur Twitch',
    openStore: 'Microsoft Store',
    projects: {
      keoblabla: {
        tag: 'Panneau Twitch',
        title: 'KeoBlaBla',
        alts: [
          'Bannière KeoBlaBla avec les panneaux d’autorisation et de réglages, le titre KeoBlaBla et Keola.',
        ],
      },
      nejda: {
        tag: 'Intro waiting room',
        title: 'Nejda',
        alts: [
          "Intro waiting room de Nejda avec une scène de café, une carte de date et le titre J'arrive.",
        ],
      },
      mnzucchini: {
        tag: 'Overlay chat',
        title: 'MnZucchini',
        alts: [
          'Overlay chat dessiné à la main pour MnZucchini, avec le titre CHAT, des messages et un personnage turquoise.',
        ],
      },
      duclems: {
        tag: 'Overlay chat et widget musique',
        title: 'Duclems',
        alts: [
          'Overlay de stream Duclems avec les messages du chat à gauche et un widget musique affichant Lost Weekend.',
        ],
      },
      duclaunchstream: {
        tag: 'Lanceur de stream',
        title: 'DucLaunchStream',
        alts: [
          'Fenêtre DucLaunchStream avec les applis de stream Elgato Stream Deck, Hi-TTS et OBS Studio, et le bouton Tout lancer.',
        ],
      },
      hichat: {
        tag: 'Chat Twitch par-dessus les jeux',
        title: 'HiChat',
        alts: [
          'Overlay HiChat avec un message du chat Twitch de Duclems disant Hello, une icône caméra et des badges.',
        ],
      },
    },
    prev: 'Image précédente',
    next: 'Image suivante',
  },
  gallery: {
    sketch: 'Croquis',
    colored: 'Croquis coloré',
    chibi: 'Chibi',
    original: 'Œuvre originale',
    about: 'À propos de cette œuvre',
    back: 'Retour aux illustrations',
    prev: 'Illustration précédente',
    next: 'Illustration suivante',
    open: 'Voir en grand',
    close: 'Fermer',
  },
  contact: {
    kicker: 'Contact',
    title: 'Écris-moi.',
    intro:
      'Pour une question sur une commission ou un overlay, utilise l’un de ces contacts. Les commandes elles-mêmes se passent sur VGen.',
  },
  notFound: {
    nav: '404',
    kicker: '404',
    title: 'Cette page est introuvable.',
    text: 'L’adresse a peut-être changé, ou la page n’a jamais existé. Tu peux revenir à l’accueil.',
    home: 'Retour à l’accueil',
  },
} satisfies Messages

const es = {
  skip: 'Saltar al contenido',
  menu: 'Menú',
  language: 'Idioma',
  nav: {
    home: 'Inicio',
    illustrations: 'Ilustraciones',
    development: 'Desarrollo',
    contact: 'Contacto',
    legal: 'Aviso legal',
    privacy: 'Privacidad',
    cookies: 'Cookies',
    terms: 'Condiciones',
  },
  footer: 'Duclems - Arte, Código & creación.',
  footerLegalLabel: 'Páginas legales',
  descriptions: {
    home: 'Duclems - Arte, Código & creación. Ilustraciones, herramientas de Twitch y comisiones.',
    illustrations:
      'Dibujo bocetos e ilustraciones a color para OCs, VTubers y héroes favoritos. Cada obra tiene título y descripción.',
    development:
      'Overlays, widgets y herramientas de Twitch, incluidos KeoBlaBla, la intro waiting room de Nejda, el overlay de chat de MnZucchini y mi overlay de chat con widget de música.',
    contact:
      'Escríbeme en Twitch o en VGen. Los pedidos se hacen en VGen.',
    legal:
      'Aviso legal de duclems.fr: editor, alojamiento, derechos de autor y contacto de Duclems.',
    privacy:
      'Política de privacidad de duclems.fr: idioma guardado, registros de alojamiento, mensajes, pedidos, plazos, derechos y CNIL.',
    cookies:
      'Cookies y almacenamiento local en duclems.fr: solo se guarda el idioma, sin medición de audiencia ni publicidad.',
    terms:
      'Condiciones de las comisiones de Duclems: pedidos en VGen, precios iniciales, entrega, desistimiento y mediación.',
    notFound:
      'No se encontró esta página en duclems.fr. Vuelve al inicio para ilustraciones y desarrollo.',
  },
  home: {
    titleLine1: 'Arte, Código &',
    titleLine2: 'creación.',
    heroAlt:
      'Ilustración floral violeta que hice, con margaritas blancas, hojas verdes y las palabras Let possibilities bloom.',
    cta: 'Ver mi trabajo',
    featured: 'Encontrarme',
  },
  illustrations: {
    kicker: 'Ilustraciones',
    title: 'Líneas suaves, personajes luminosos.',
    openVgen: 'Abrir VGen',
  },
  development: {
    kicker: 'Desarrollo',
    title: 'Overlay de Twitch y herramientas.',
    open: 'Ver en Twitch',
    openStore: 'Microsoft Store',
    projects: {
      keoblabla: {
        tag: 'Panel de Twitch',
        title: 'KeoBlaBla',
        alts: [
          'Banner de KeoBlaBla con los paneles de permiso y ajustes, el título KeoBlaBla y Keola.',
        ],
      },
      nejda: {
        tag: 'Intro waiting room',
        title: 'Nejda',
        alts: [
          "Intro waiting room de Nejda con una escena de café, una tarjeta de fecha y el título J'arrive.",
        ],
      },
      mnzucchini: {
        tag: 'Overlay de chat',
        title: 'MnZucchini',
        alts: [
          'Overlay de chat dibujado a mano para MnZucchini, con el título CHAT, mensajes de ejemplo y un personaje turquesa.',
        ],
      },
      duclems: {
        tag: 'Overlay de chat y widget de música',
        title: 'Duclems',
        alts: [
          'Overlay de stream de Duclems con los mensajes del chat a la izquierda y un widget de música que muestra Lost Weekend.',
        ],
      },
      duclaunchstream: {
        tag: 'Lanzador de stream',
        title: 'DucLaunchStream',
        alts: [
          'Ventana de DucLaunchStream con las apps de stream Elgato Stream Deck, Hi-TTS y OBS Studio, y el botón Tout lancer.',
        ],
      },
      hichat: {
        tag: 'Chat de Twitch sobre los juegos',
        title: 'HiChat',
        alts: [
          'Overlay de HiChat con un mensaje del chat de Twitch de Duclems que dice Hello, un icono de cámara e insignias.',
        ],
      },
    },
    prev: 'Imagen anterior',
    next: 'Imagen siguiente',
  },
  gallery: {
    sketch: 'Boceto',
    colored: 'Boceto a color',
    chibi: 'Chibi',
    original: 'Obra original',
    about: 'Sobre esta obra',
    back: 'Volver a ilustraciones',
    prev: 'Ilustración anterior',
    next: 'Ilustración siguiente',
    open: 'Ver en grande',
    close: 'Cerrar',
  },
  contact: {
    kicker: 'Contacto',
    title: 'Escríbeme.',
    intro:
      'Para una pregunta sobre una comisión o un overlay, usa uno de estos contactos. Los pedidos en sí se hacen en VGen.',
  },
  notFound: {
    nav: '404',
    kicker: '404',
    title: 'No se encontró esta página.',
    text: 'Puede que la dirección haya cambiado, o que la página nunca existiera. Puedes volver al inicio.',
    home: 'Volver al inicio',
  },
} satisfies Messages

const de = {
  skip: 'Zum Inhalt springen',
  menu: 'Menü',
  language: 'Sprache',
  nav: {
    home: 'Start',
    illustrations: 'Illustrationen',
    development: 'Entwicklung',
    contact: 'Kontakt',
    legal: 'Impressum',
    privacy: 'Datenschutz',
    cookies: 'Cookies',
    terms: 'AGB',
  },
  footer: 'Duclems - Kunst, Code & Kreation.',
  footerLegalLabel: 'Rechtliche Seiten',
  descriptions: {
    home: 'Duclems - Kunst, Code & Kreation. Illustrationen, Twitch-Tools und Aufträge.',
    illustrations:
      'Ich zeichne Charakterskizzen und farbige Illustrationen für OCs, VTuber und Lieblingshelden. Jedes Werk hat Titel und Beschreibung.',
    development:
      'Twitch-Overlays, Widgets und Tools, inklusive KeoBlaBla, dem Waiting-Room-Intro von Nejda, dem Chat-Overlay von MnZucchini und meinem Chat-Overlay mit Musik-Widget.',
    contact:
      'Schreib mir auf Twitch oder auf VGen. Bestellungen laufen über VGen.',
    legal:
      'Impressum von duclems.fr: Herausgeber, Hoster, Urheberrecht und Kontakt von Duclems.',
    privacy:
      'Datenschutzerklärung von duclems.fr: gespeicherte Sprache, Hosting-Protokolle, Nachrichten, Bestellungen, Fristen, Rechte und CNIL.',
    cookies:
      'Cookies und lokaler Speicher auf duclems.fr: nur die Sprache wird gespeichert, ohne Reichweitenmessung oder Werbung.',
    terms:
      'AGB der Aufträge von Duclems: Bestellungen auf VGen, Startpreise, Lieferung, Widerruf und Schlichtung.',
    notFound:
      'Diese Seite wurde auf duclems.fr nicht gefunden. Zurück zur Startseite für Illustrationen und Entwicklung.',
  },
  home: {
    titleLine1: 'Kunst, Code &',
    titleLine2: 'Kreation.',
    heroAlt:
      'Violette Blumenillustration, die ich gemacht habe, mit weißen Gänseblümchen, grünen Blättern und den Worten Let possibilities bloom.',
    cta: 'Meine Arbeit ansehen',
    featured: 'Finde mich',
  },
  illustrations: {
    kicker: 'Illustrationen',
    title: 'Sanfte Linien, helle Figuren.',
    openVgen: 'VGen öffnen',
  },
  development: {
    kicker: 'Entwicklung',
    title: 'Twitch-Overlay und Tools.',
    open: 'Auf Twitch öffnen',
    openStore: 'Microsoft Store',
    projects: {
      keoblabla: {
        tag: 'Twitch-Panel',
        title: 'KeoBlaBla',
        alts: [
          'KeoBlaBla-Banner mit den Panels für Freigabe und Einstellungen, dem Titel KeoBlaBla und Keola.',
        ],
      },
      nejda: {
        tag: 'Waiting-Room-Intro',
        title: 'Nejda',
        alts: [
          "Waiting-Room-Intro von Nejda mit einer Café-Szene, einer Datumskarte und dem Titel J'arrive.",
        ],
      },
      mnzucchini: {
        tag: 'Chat-Overlay',
        title: 'MnZucchini',
        alts: [
          'Handgezeichnetes Chat-Overlay für MnZucchini, mit dem Titel CHAT, Beispielnachrichten und einer türkisen Figur.',
        ],
      },
      duclems: {
        tag: 'Chat-Overlay und Musik-Widget',
        title: 'Duclems',
        alts: [
          'Duclems-Stream-Overlay mit Chatnachrichten links und einem Musik-Widget, das Lost Weekend anzeigt.',
        ],
      },
      duclaunchstream: {
        tag: 'Stream-Starter',
        title: 'DucLaunchStream',
        alts: [
          'DucLaunchStream-Fenster mit Stream-Apps wie Elgato Stream Deck, Hi-TTS und OBS Studio sowie der Schaltfläche Tout lancer.',
        ],
      },
      hichat: {
        tag: 'Twitch-Chat über Spielen',
        title: 'HiChat',
        alts: [
          'HiChat-Overlay mit einer Twitch-Chatnachricht von Duclems, die Hello sagt, einem Kamerasymbol und Abzeichen.',
        ],
      },
    },
    prev: 'Vorheriges Bild',
    next: 'Nächstes Bild',
  },
  gallery: {
    sketch: 'Skizze',
    colored: 'Farbige Skizze',
    chibi: 'Chibi',
    original: 'Originalwerk',
    about: 'Über dieses Werk',
    back: 'Zurück zu den Illustrationen',
    prev: 'Vorherige Illustration',
    next: 'Nächste Illustration',
    open: 'Groß ansehen',
    close: 'Schließen',
  },
  contact: {
    kicker: 'Kontakt',
    title: 'Schreib mir.',
    intro:
      'Für eine Frage zu einem Auftrag oder einem Overlay nutze einen dieser Kontakte. Die Bestellungen selbst laufen über VGen.',
  },
  notFound: {
    nav: '404',
    kicker: '404',
    title: 'Diese Seite wurde nicht gefunden.',
    text: 'Die Adresse hat sich vielleicht geändert, oder die Seite hat nie existiert. Du kannst zur Startseite zurückkehren.',
    home: 'Zur Startseite',
  },
} satisfies Messages

export const messages: Record<Lang, Messages> = {
  en,
  fr,
  es,
  de,
}
