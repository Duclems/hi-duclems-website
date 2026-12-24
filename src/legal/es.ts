import type { LegalBundle } from './types'

export const esLegal: LegalBundle = {
  legal: {
    kicker: 'Aviso legal',
    title: 'Información del sitio',
    intro:
      'Esta página indica quién edita duclems.fr, quién lo aloja y las reglas de reproducción de los contenidos.',
    updated: 'Última actualización: 24 de diciembre de 2026',
    sections: [
      {
        title: 'Editor',
        paragraphs: [
          'El sitio https://duclems.fr está editado por Duclems, ilustrador y desarrollador, establecido en Francia.',
          'Director de la publicación: Duclems.',
          'Contacto: [duclems@gmail.com](mailto:duclems@gmail.com).',
        ],
      },
      {
        title: 'Alojamiento',
        paragraphs: [
          'El sitio está alojado por GitHub Pages, un servicio de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, Estados Unidos.',
          'Sitio del alojamiento: [https://pages.github.com](https://pages.github.com).',
          'El nombre de dominio duclems.fr se gestiona a través de OVH, 2 rue Kellermann, 59100 Roubaix, Francia.',
        ],
      },
      {
        title: 'Propiedad intelectual',
        paragraphs: [
          'Las ilustraciones, textos, logotipos y elementos gráficos de este sitio están protegidos. Queda prohibida cualquier reproducción, representación o adaptación, total o parcial, sin acuerdo escrito de Duclems.',
          'Las comisiones siguen siendo obras del autor, salvo cesión escrita. El uso personal de una ilustración encargada se indica en la oferta. Un uso comercial requiere un acuerdo aparte.',
          'Una comisión no se publica en este sitio si el cliente pidió confidencialidad.',
        ],
      },
      {
        title: 'Enlaces externos',
        paragraphs: [
          'El sitio enlaza a Twitch y VGen. Esos servicios tienen sus propias condiciones y políticas de privacidad. Duclems no es responsable de su contenido.',
        ],
      },
      {
        title: 'Datos personales y pedidos',
        paragraphs: [
          'El tratamiento de datos se describe en la [política de privacidad](/privacy) y en la [página de cookies](/cookies).',
          'Las ofertas y el marco de las comisiones se describen en las [condiciones](/terms).',
        ],
      },
    ],
  },
  privacy: {
    kicker: 'Privacidad',
    title: 'Política de privacidad',
    intro:
      'Esta página explica qué datos se tratan al visitar duclems.fr, por qué, durante cuánto tiempo, quién puede acceder a ellos y cuáles son tus derechos.',
    updated: 'Última actualización: 24 de diciembre de 2026',
    sections: [
      {
        title: 'Responsable del tratamiento',
        paragraphs: [
          'El responsable del tratamiento es Duclems, editor de duclems.fr.',
          'Para cualquier pregunta o solicitud sobre tus datos: [duclems@gmail.com](mailto:duclems@gmail.com).',
        ],
      },
      {
        title: 'Datos tratados',
        paragraphs: [
          'El sitio no tiene cuenta, ni formulario, ni herramienta de medición de audiencia, ni publicidad.',
        ],
        items: [
          'Idioma guardado: el código de idioma elegido o detectado (en, fr, es o de) se guarda en el almacenamiento local del navegador, con la clave duclems-lang.',
          'Registros técnicos: al visitar el sitio, el alojamiento GitHub Pages registra en particular la dirección IP, la fecha, la página pedida e información del navegador, para servir el sitio y protegerlo. Duclems no tiene acceso a esos registros.',
          'Correos y mensajes: si escribes a duclems@gmail.com, o a través de Twitch, VGen o GitHub, el contenido del mensaje, tu dirección o identificador y los adjuntos se tratan para responder.',
          'Pedidos: una comisión pasa por VGen. VGen, y sus proveedores de pago, tratan entonces los datos de cuenta, pedido, referencias y pago según su propia política. Duclems recibe la información necesaria para realizar y entregar el trabajo.',
        ],
      },
      {
        title: 'Por qué se tratan estos datos',
        items: [
          'Mostrar el sitio en el idioma elegido: interés legítimo, o ejecución del servicio pedido cuando eliges un idioma.',
          'Alojar el sitio y protegerlo: interés legítimo de GitHub y del editor en ofrecer un sitio seguro y disponible.',
          'Responder a un mensaje: interés legítimo, o medidas precontractuales si el mensaje trata de un pedido.',
          'Realizar una comisión, entregar los archivos y seguir el pago: ejecución del contrato.',
          'Conservar una factura o un justificante si la ley lo exige: obligación legal.',
        ],
      },
      {
        title: 'Plazos de conservación',
        items: [
          'Idioma guardado: hasta que lo borres en el navegador, o elijas otro idioma.',
          'Registros de alojamiento: según la política de GitHub. Duclems no fija ese plazo.',
          'Mensajes sin seguimiento: el tiempo necesario para responder, luego eliminación cuando ya no son útiles.',
          'Datos de pedido: durante la realización, y después el tiempo que exijan las obligaciones contables y de prueba aplicables.',
          'Archivos de referencias del cliente: durante la comisión, luego eliminación, salvo acuerdo contrario u obligación legal.',
        ],
      },
      {
        title: 'Quién puede acceder a los datos',
        items: [
          'Duclems, para los mensajes recibidos y los pedidos.',
          'GitHub, Inc., como alojamiento, para los registros técnicos del sitio.',
          'OVH, para el funcionamiento del nombre de dominio.',
          'VGen (Roost Living Inc.) y sus proveedores de pago, solo si pides en VGen.',
          'Twitch o GitHub, solo si eliges escribir a través de esos servicios. Entonces aplican su propia política.',
        ],
        after: [
          'Los datos no se venden, ni se alquilan, ni se usan para publicidad.',
        ],
      },
      {
        title: 'Transferencias fuera de la Unión Europea',
        paragraphs: [
          'El sitio está alojado por GitHub, Inc., en Estados Unidos. GitHub indica que se adhiere al marco de privacidad de datos UE-EE. UU. (Data Privacy Framework) y, cuando procede, usa cláusulas contractuales tipo.',
          'VGen está operado por Roost Living Inc., en Canadá. Canadá tiene una decisión de adecuación de la Comisión Europea para organizaciones comerciales. VGen indica también que usa proveedores, incluidos de alojamiento y pago, situados fuera de Canadá, también en Estados Unidos.',
          'Si escribes a través de Twitch o GitHub, esos servicios pueden tratar datos fuera de la Unión Europea según sus propias garantías.',
        ],
      },
      {
        title: 'Tus derechos',
        paragraphs: [
          'Puedes pedir el acceso, la rectificación, la supresión, la limitación, la oposición y, cuando proceda, la portabilidad de tus datos.',
          'Para ejercer estos derechos, escribe a [duclems@gmail.com](mailto:duclems@gmail.com). Puede pedirse una prueba de identidad si hay duda sobre la identidad del solicitante.',
          'Los datos tratados solo por VGen, GitHub, Twitch o un proveedor de pago también dependen de esos servicios. También puedes contactarlos directamente.',
        ],
      },
      {
        title: 'Reclamación ante la CNIL',
        paragraphs: [
          'Si, después de contactarnos, consideras que tus derechos no se respetan, puedes presentar una reclamación ante la CNIL, la autoridad francesa de protección de datos.',
          'Reclamación en línea: [https://www.cnil.fr/fr/plaintes](https://www.cnil.fr/fr/plaintes).',
          'Correo postal: CNIL, 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, Francia.',
        ],
      },
      {
        title: 'Cookies y almacenamiento local',
        paragraphs: [
          'El sitio no usa cookies de medición de audiencia ni de publicidad. El único almacenamiento local es el idioma. El detalle está en la [página de cookies](/cookies).',
        ],
      },
    ],
  },
  cookies: {
    kicker: 'Cookies',
    title: 'Cookies y almacenamiento local',
    intro:
      'Esta página lista lo que duclems.fr guarda en tu navegador, y lo que no se usa.',
    updated: 'Última actualización: 24 de diciembre de 2026',
    sections: [
      {
        title: 'Qué se guarda',
        paragraphs: [
          'El sitio no escribe cookies. Solo recuerda el idioma en el almacenamiento local del navegador.',
        ],
        items: [
          'Nombre: duclems-lang.',
          'Técnica: localStorage.',
          'Valor: en, fr, es o de.',
          'Finalidad: volver a mostrar el sitio en el idioma elegido, o en el idioma detectado en la primera visita.',
          'Duración: hasta que lo borres, o elijas otro idioma.',
          'Emisor: duclems.fr, sin envío a una herramienta de estadísticas.',
        ],
      },
      {
        title: 'Por qué no hay banner',
        paragraphs: [
          'Recordar el idioma es una preferencia de interfaz estrictamente ligada al servicio pedido. Este tipo de almacenamiento puede usarse en general sin recoger consentimiento.',
          'Por eso hoy no se muestra ningún banner. Aun así, puedes borrar esta información en cualquier momento.',
        ],
      },
      {
        title: 'Cómo borrar el idioma guardado',
        items: [
          'Elegir otro idioma con el selector del sitio.',
          'Borrar los datos del sitio duclems.fr en los ajustes del navegador.',
          'Usar la navegación privada: el almacenamiento local queda entonces limitado a la sesión, según el navegador.',
        ],
      },
      {
        title: 'Qué no se usa',
        paragraphs: [
          'Los enlaces a Twitch y VGen solo abren esos servicios si haces clic. A partir de ese momento, se aplican sus propias cookies y políticas.',
        ],
        items: [
          'Ni Google Analytics, ni otra medición de audiencia.',
          'Ni Meta Pixel, ni otro rastreador publicitario.',
          'Ni embed de Twitch, YouTube u otro reproductor de terceros.',
          'Ni chat integrado.',
        ],
      },
      {
        title: 'Si más adelante se añade una herramienta de terceros',
        paragraphs: [
          'Si se añade Google Analytics, un Meta Pixel, un embed de Twitch o YouTube, o un chat, un banner ofrecerá Aceptar y Rechazar al mismo nivel, antes de cualquier almacenamiento no exento.',
          'Esta página se actualizará entonces para listar cada rastreador, su finalidad y su duración.',
        ],
      },
    ],
  },
  terms: {
    kicker: 'Condiciones',
    title: 'Condiciones de las comisiones',
    intro:
      'Esta página describe las ofertas mostradas en duclems.fr, el lugar de celebración del contrato, los precios, la entrega y los derechos del cliente.',
    updated: 'Última actualización: 24 de diciembre de 2026',
    sections: [
      {
        title: 'Ámbito',
        paragraphs: [
          'Estas condiciones se aplican a las comisiones presentadas por Duclems. Los pedidos se hacen en VGen.',
          'duclems.fr presenta el trabajo, los precios de partida y los enlaces para pedir. El sitio en sí no tiene carrito ni pago.',
        ],
      },
      {
        title: 'Contrato celebrado en VGen',
        paragraphs: [
          'Las comisiones se piden en VGen: [https://vgen.co/duclems](https://vgen.co/duclems).',
          'El contrato se celebra entre el cliente y Duclems en el momento del pedido en VGen, según la ficha de la oferta, las opciones elegidas y las condiciones de VGen. VGen proporciona la plataforma de pedido y pago. VGen no es el autor de la obra.',
          'Si un resumen de duclems.fr difiere de la ficha VGen en el momento del pedido, prevalece la ficha VGen.',
        ],
      },
      {
        title: 'Ofertas y precios',
        items: [
          'Ilustración en boceto: desde 8 €. Busto, medio cuerpo o cuerpo entero al mismo precio inicial. Boceto sin color, archivo PNG de alta resolución, uso personal incluido.',
          'Ilustración de personaje a color: desde 20 €. Boceto a color con líneas visibles, archivo PNG de alta resolución, uso personal incluido.',
          'El precio final depende de la complejidad de la petición. Se confirma antes del pago.',
          'Los importes mostrados por VGen pueden aparecer en otra moneda, según la cuenta y el país del cliente.',
          'Desarrollo: una oferta de overlay, widget o herramienta solo se pide si está listada en VGen. El precio, el alcance y el plazo son los de esa ficha.',
        ],
        after: [
          'Los precios de partida anteriores son los mostrados en duclems.fr. El régimen de IVA aplicable figura en el recibo o la factura del pedido.',
        ],
      },
      {
        title: 'Proceso, plazos, revisiones, anticipo, entrega',
        items: [
          'Una petición clara, con referencias del personaje o de la necesidad, permite confirmar el precio.',
          'Los plazos, el número de revisiones y un posible anticipo son los indicados en la ficha VGen. Ningún trabajo empieza sin acuerdo sobre el precio.',
          'Las ilustraciones se entregan en archivo PNG de alta resolución, por el canal acordado, en principio a través de VGen.',
          'Las herramientas de desarrollo, cuando una oferta se pide en VGen, se entregan según esa ficha: archivos, acceso o instalación.',
        ],
      },
      {
        title: 'Desarrollo',
        paragraphs: [
          'El trabajo de desarrollo mostrado en duclems.fr no se pide por mensaje en Twitch, GitHub o por correo.',
          'Un pedido de desarrollo solo es posible a través de VGen, según la ficha de la oferta en el momento del pedido.',
        ],
      },
      {
        title: 'Derecho de desistimiento',
        paragraphs: [
          'Si eres consumidor y el contrato se celebra a distancia, dispones en principio de 14 días para desistir, sin tener que justificar el motivo.',
          'Este derecho no se aplica, en particular, a un bien confeccionado según tus especificaciones o claramente personalizado, como una ilustración hecha para tu personaje, tu OC o tu VTuber.',
          'Para un contenido digital entregado sin soporte material, el derecho de desistimiento también puede perderse si la ejecución empezó antes del final del plazo, con tu consentimiento expreso, tu reconocimiento de la pérdida de ese derecho y una confirmación de ese acuerdo.',
          'Para una prestación de servicio plenamente ejecutada antes del final del plazo, el derecho también puede perderse si la ejecución empezó con tu acuerdo previo y expreso, y con tu reconocimiento de la pérdida de ese derecho.',
          'Para desistir cuando siga siendo posible, escribe a [duclems@gmail.com](mailto:duclems@gmail.com) antes del final del plazo, o usa el canal del pedido.',
        ],
      },
      {
        title: 'Derechos de uso',
        paragraphs: [
          'Salvo acuerdo escrito contrario, Duclems conserva los derechos de autor sobre la obra. La oferta de ilustración incluye un uso personal.',
          'Un uso comercial, una exclusividad o una cesión de derechos requieren un acuerdo aparte y, en su caso, un precio distinto.',
          'El cliente garantiza disponer de los derechos sobre las referencias que proporciona.',
        ],
      },
      {
        title: 'Mediación de consumo',
        paragraphs: [
          'Si eres consumidor, puedes enviar primero una reclamación escrita a [duclems@gmail.com](mailto:duclems@gmail.com).',
          'Si compras mediante un pedido en VGen, el seguimiento del pago y algunos litigios también pueden pasar por VGen, según sus reglas.',
          'Cuando Duclems vende directamente a un consumidor en Francia, el consumidor debe poder acudir a un mediador de consumo inscrito. Los datos del mediador designado se publicarán aquí en cuanto exista la adhesión. Mientras tanto, la lista oficial está en [https://www.economie.gouv.fr/mediation-conso](https://www.economie.gouv.fr/mediation-conso).',
        ],
      },
      {
        title: 'Ley aplicable',
        paragraphs: [
          'Estas condiciones se rigen por el derecho francés. Las normas de protección del consumidor siguen aplicándose cuando son imperativas.',
          'Para una pregunta sobre un pedido: [duclems@gmail.com](mailto:duclems@gmail.com).',
        ],
      },
    ],
  },
}
