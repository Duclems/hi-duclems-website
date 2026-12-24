import type { Lang } from './i18n/messages.ts'

export type ArtworkCopy = {
  title: string
  summary: string
  description: string
  alt: string
}

export type Artwork = {
  slug: string
  image: string
  width: number
  height: number
  kind: 'sketch' | 'colored'
  copy: Record<Lang, ArtworkCopy>
}

export const artworks: Artwork[] = [
  {
    slug: 'sketch-jump',
    image: 'gallery/sketch-jump.webp',
    width: 1920,
    height: 1080,
    kind: 'sketch',
    copy: {
      en: {
        title: 'Jumping character sketch',
        summary: 'Uncolored full-body sketch of a curly-haired character mid-jump, reaching for a small butterfly.',
        description:
          'I drew this uncolored character sketch as a commission example. The figure is full-body, in motion, with loose clothes, bare feet and a small butterfly. It shows the sketch illustration offer for an OC, a VTuber or a favorite character.',
        alt: 'Uncolored sketch of a curly-haired character jumping barefoot toward a butterfly, with white flowers around the scene.',
      },
      fr: {
        title: 'Croquis de personnage en plein saut',
        summary: 'Croquis non coloré en pied d’un personnage aux cheveux bouclés, en plein saut, vers un petit papillon.',
        description:
          'J’ai dessiné ce croquis de personnage non coloré comme exemple de commission. Le personnage est en pied, en mouvement, avec des vêtements amples, pieds nus et un petit papillon. Il montre l’offre de croquis pour un OC, un VTuber ou un personnage préféré.',
        alt: 'Croquis non coloré d’un personnage aux cheveux bouclés sautant pieds nus vers un papillon, avec des fleurs blanches autour.',
      },
      es: {
        title: 'Boceto de personaje saltando',
        summary: 'Boceto sin color de cuerpo entero de un personaje de pelo rizado, en pleno salto, hacia una pequeña mariposa.',
        description:
          'Dibujé este boceto de personaje sin color como ejemplo de comisión. La figura está de cuerpo entero, en movimiento, con ropa amplia, descalza y una pequeña mariposa. Muestra la oferta de boceto para un OC, un VTuber o un personaje favorito.',
        alt: 'Boceto sin color de un personaje de pelo rizado saltando descalzo hacia una mariposa, con flores blancas alrededor.',
      },
      de: {
        title: 'Skizze einer springenden Figur',
        summary: 'Unkolorierte Ganzkörper-Skizze einer Figur mit lockigem Haar im Sprung, die nach einem kleinen Schmetterling greift.',
        description:
          'Ich habe diese unkolorierte Charakterskizze als Auftragsbeispiel gezeichnet. Die Figur ist ganzkörperlich, in Bewegung, mit weiter Kleidung, barfuß und einem kleinen Schmetterling. Sie zeigt das Skizzenangebot für einen OC, einen VTuber oder eine Lieblingsfigur.',
        alt: 'Unkolorierte Skizze einer Figur mit lockigem Haar, die barfuß zu einem Schmetterling springt, umgeben von weißen Blumen.',
      },
    },
  },
  {
    slug: 'sketch-dance',
    image: 'gallery/sketch-dance.webp',
    width: 1920,
    height: 1080,
    kind: 'sketch',
    copy: {
      en: {
        title: 'Dancing character sketch',
        summary: 'Uncolored full-body sketch of a long-haired character dancing in a fitted bodice and wide skirt.',
        description:
          'This uncolored sketch shows a dancing character with long flowing hair, a fitted bodice and a wide skirt. I use this kind of pose study for OC and VTuber sketch commissions, from bust to full-body.',
        alt: 'Uncolored sketch of a long-haired character dancing in boots and a wide skirt, framed by white flowers.',
      },
      fr: {
        title: 'Croquis de personnage en train de danser',
        summary: 'Croquis non coloré en pied d’un personnage aux longs cheveux, dansant avec un corsage ajusté et une jupe large.',
        description:
          'Ce croquis non coloré montre un personnage qui danse, avec de longs cheveux, un corsage ajusté et une jupe large. J’utilise ce type d’étude de pose pour les commissions de croquis d’OC et de VTuber, du buste au full-body.',
        alt: 'Croquis non coloré d’un personnage aux longs cheveux dansant en bottines et jupe large, entouré de fleurs blanches.',
      },
      es: {
        title: 'Boceto de personaje bailando',
        summary: 'Boceto sin color de cuerpo entero de un personaje de pelo largo, bailando con un corpiño ajustado y una falda amplia.',
        description:
          'Este boceto sin color muestra un personaje bailando, con el pelo largo, un corpiño ajustado y una falda amplia. Uso este tipo de pose para comisiones de boceto de OC y VTuber, de busto a cuerpo entero.',
        alt: 'Boceto sin color de un personaje de pelo largo bailando con botines y falda amplia, rodeado de flores blancas.',
      },
      de: {
        title: 'Skizze einer tanzenden Figur',
        summary: 'Unkolorierte Ganzkörper-Skizze einer langhaarigen Figur beim Tanz, mit engem Oberteil und weitem Rock.',
        description:
          'Diese unkolorierte Skizze zeigt eine tanzende Figur mit langem Haar, engem Oberteil und weitem Rock. Ich nutze solche Posenstudien für Skizzenaufträge von OCs und VTubern, von der Büste bis zum Ganzkörper.',
        alt: 'Unkolorierte Skizze einer langhaarigen Figur, die in Stiefeln und weitem Rock tanzt, umrahmt von weißen Blumen.',
      },
    },
  },
  {
    slug: 'sketch-creature',
    image: 'gallery/sketch-creature.webp',
    width: 1920,
    height: 1080,
    kind: 'sketch',
    copy: {
      en: {
        title: 'Creature character sketch',
        summary: 'Uncolored sketch of a thin creature-like character with a round smiling head, tendril hair and a ragged dress.',
        description:
          'This uncolored sketch is a creature-like original character: a round smiling head, tendril hair, thin limbs and a tattered dress. It shows that my sketch commissions are not limited to human VTubers or standard OC designs.',
        alt: 'Uncolored sketch of a thin creature character with a round smiling face, tendril hair, a ragged dress and bare feet.',
      },
      fr: {
        title: 'Croquis de personnage créature',
        summary: 'Croquis non coloré d’un personnage filiforme, tête ronde souriante, cheveux en vrilles et robe déchirée.',
        description:
          'Ce croquis non coloré représente un personnage original de type créature : tête ronde souriante, cheveux en vrilles, membres fins et robe déchirée. Il montre que mes commissions de croquis ne se limitent pas aux VTubers humains ou aux OC classiques.',
        alt: 'Croquis non coloré d’une créature filiforme au visage rond souriant, cheveux en vrilles, robe déchirée et pieds nus.',
      },
      es: {
        title: 'Boceto de personaje criatura',
        summary: 'Boceto sin color de un personaje delgado tipo criatura, con cabeza redonda sonriente, pelo en zarcillos y vestido rasgado.',
        description:
          'Este boceto sin color es un personaje original tipo criatura: cabeza redonda sonriente, pelo en zarcillos, miembros finos y vestido rasgado. Muestra que mis comisiones de boceto no se limitan a VTubers humanos u OC convencionales.',
        alt: 'Boceto sin color de una criatura delgada con cara redonda sonriente, pelo en zarcillos, vestido rasgado y pies descalzos.',
      },
      de: {
        title: 'Skizze einer Kreaturenfigur',
        summary: 'Unkolorierte Skizze einer schmalen kreaturhaften Figur mit rundem lächelndem Kopf, rankenartigem Haar und zerrissenem Kleid.',
        description:
          'Diese unkolorierte Skizze zeigt eine originale Kreaturenfigur: runder lächelnder Kopf, rankenartiges Haar, dünne Gliedmaßen und zerrissenes Kleid. Sie zeigt, dass meine Skizzenaufträge nicht auf menschliche VTuber oder klassische OC-Designs beschränkt sind.',
        alt: 'Unkolorierte Skizze einer schmalen Kreatur mit rundem lächelndem Gesicht, rankenartigem Haar, zerrissenem Kleid und nackten Füßen.',
      },
    },
  },
  {
    slug: 'colored-jump',
    image: 'gallery/colored-jump.webp',
    width: 1920,
    height: 1080,
    kind: 'colored',
    copy: {
      en: {
        title: 'Colored jumping character',
        summary: 'Colored sketch of the jumping character on a purple floral background, with visible sketch lines.',
        description:
          'This colored character illustration keeps the sketch lines visible, with base colors and light shading. It is the colored version of the jumping OC pose, on the purple daisy background I use in my work. The VGen offer is a colored sketch, not a fully rendered painting.',
        alt: 'Colored sketch of a curly-haired character in a dark jacket and brown pants jumping toward a butterfly on a purple floral background.',
      },
      fr: {
        title: 'Personnage coloré en plein saut',
        summary: 'Croquis coloré du personnage en saut sur fond floral violet, avec traits de croquis visibles.',
        description:
          'Cette illustration de personnage colorée garde les traits de croquis visibles, avec des couleurs de base et un ombrage léger. C’est la version colorée de la pose d’OC en saut, sur le fond de marguerites violettes que j’utilise dans mon travail. L’offre VGen est un croquis coloré, pas une illustration entièrement rendue.',
        alt: 'Croquis coloré d’un personnage aux cheveux bouclés en veste sombre et pantalon brun sautant vers un papillon sur fond floral violet.',
      },
      es: {
        title: 'Personaje a color saltando',
        summary: 'Boceto a color del personaje saltando sobre un fondo floral violeta, con líneas de boceto visibles.',
        description:
          'Esta ilustración de personaje a color mantiene las líneas de boceto visibles, con colores base y un sombreado ligero. Es la versión a color de la pose de OC saltando, sobre el fondo de margaritas violetas que uso en mi trabajo. La oferta de VGen es un boceto a color, no una ilustración totalmente renderizada.',
        alt: 'Boceto a color de un personaje de pelo rizado con chaqueta oscura y pantalón marrón saltando hacia una mariposa sobre fondo floral violeta.',
      },
      de: {
        title: 'Farbige springende Figur',
        summary: 'Farbige Skizze der springenden Figur auf violettem Blumengrund, mit sichtbaren Skizzenlinien.',
        description:
          'Diese farbige Charakterillustration behält die sichtbaren Skizzenlinien, mit Grundfarben und leichter Schattierung. Es ist die farbige Fassung der springenden OC-Pose auf dem violetten Gänseblümchen-Grund, den ich in meiner Arbeit nutze. Das VGen-Angebot ist eine farbige Skizze, keine voll gerenderte Illustration.',
        alt: 'Farbige Skizze einer Figur mit lockigem Haar in dunkler Jacke und brauner Hose, die auf violettem Blumengrund zu einem Schmetterling springt.',
      },
    },
  },
]

export const artworkPaths = artworks.map(
  (artwork) => `/illustrations/${artwork.slug}`,
)

export function artworkBySlug(slug: string | undefined) {
  return artworks.find((artwork) => artwork.slug === slug)
}

export function artworkByPath(pagePath: string) {
  const slug = pagePath.startsWith('/illustrations/')
    ? pagePath.slice('/illustrations/'.length)
    : ''
  return artworkBySlug(slug)
}
