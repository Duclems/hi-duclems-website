import type { LegalBundle } from './types'

export const frLegal: LegalBundle = {
  legal: {
    kicker: 'Mentions légales',
    title: 'Informations sur le site',
    intro:
      'Cette page présente l’éditeur de duclems.fr, l’hébergeur et les règles de reproduction des contenus.',
    updated: 'Dernière mise à jour : 24 décembre 2026',
    sections: [
      {
        title: 'Éditeur',
        paragraphs: [
          'Le site https://duclems.fr est édité par Duclems, artiste illustrateur et développeur, établi en France.',
          'Directeur de la publication : Duclems.',
          'Contact : [duclems@gmail.com](mailto:duclems@gmail.com).',
        ],
      },
      {
        title: 'Hébergeur',
        paragraphs: [
          'Le site est hébergé par GitHub Pages, un service de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.',
          'Site de l’hébergeur : [https://pages.github.com](https://pages.github.com).',
          'Le nom de domaine duclems.fr est géré via OVH, 2 rue Kellermann, 59100 Roubaix, France.',
        ],
      },
      {
        title: 'Propriété intellectuelle',
        paragraphs: [
          'Les illustrations, textes, logos et éléments graphiques de ce site sont protégés. Toute reproduction, représentation ou adaptation, totale ou partielle, est interdite sans accord écrit de Duclems.',
          'Les commissions restent des œuvres de l’auteur, sauf cession écrite. L’usage personnel d’une illustration commandée est indiqué sur l’offre. Un usage commercial demande un accord séparé.',
          'Une commission n’est pas publiée sur ce site si le client a demandé la confidentialité.',
        ],
      },
      {
        title: 'Liens externes',
        paragraphs: [
          'Le site renvoie vers Twitch et VGen. Ces services ont leurs propres conditions et politiques de confidentialité. Duclems n’est pas responsable de leur contenu.',
        ],
      },
      {
        title: 'Données personnelles et commandes',
        paragraphs: [
          'Le traitement des données est décrit dans la [politique de confidentialité](/privacy) et la [page Cookies](/cookies).',
          'Les offres et le cadre des commissions sont décrits dans les [CGV](/terms).',
        ],
      },
    ],
  },
  privacy: {
    kicker: 'Confidentialité',
    title: 'Politique de confidentialité',
    intro:
      'Cette page explique quelles données sont traitées lorsque vous visitez duclems.fr, pourquoi, combien de temps, qui y a accès, et quels sont vos droits.',
    updated: 'Dernière mise à jour : 24 décembre 2026',
    sections: [
      {
        title: 'Responsable du traitement',
        paragraphs: [
          'Le responsable du traitement est Duclems, éditeur de duclems.fr.',
          'Pour toute question ou demande relative à vos données : [duclems@gmail.com](mailto:duclems@gmail.com).',
        ],
      },
      {
        title: 'Données traitées',
        paragraphs: [
          'Le site n’a ni compte, ni formulaire, ni outil de mesure d’audience, ni publicité.',
        ],
        items: [
          'Langue mémorisée : le code de langue choisi ou détecté (en, fr, es ou de) est enregistré dans le stockage local du navigateur, sous la clé duclems-lang.',
          'Journaux techniques : lors de la visite, l’hébergeur GitHub Pages enregistre notamment l’adresse IP, la date, la page demandée et des informations de navigateur, pour servir le site et en assurer la sécurité. Duclems n’a pas accès à ces journaux.',
          'E-mails et messages : si vous écrivez à duclems@gmail.com, ou via Twitch, VGen ou GitHub, le contenu du message, votre adresse ou identifiant, et les pièces jointes éventuelles sont traités pour répondre.',
          'Commandes : une commission passe par VGen. VGen, et ses prestataires de paiement, traitent alors les données de compte, de commande, de références et de paiement selon leur propre politique. Duclems reçoit les informations nécessaires pour réaliser et livrer la commande.',
        ],
      },
      {
        title: 'Pourquoi ces données sont traitées',
        items: [
          'Afficher le site dans la langue choisie : intérêt légitime, ou exécution du service demandé lorsque vous choisissez une langue.',
          'Héberger le site et le protéger : intérêt légitime de GitHub et de l’éditeur à fournir un site sûr et disponible.',
          'Répondre à un message : intérêt légitime, ou mesures précontractuelles si le message concerne une commande.',
          'Réaliser une commission, livrer les fichiers et suivre le paiement : exécution du contrat.',
          'Conserver une facture ou un justificatif si la loi l’exige : obligation légale.',
        ],
      },
      {
        title: 'Durées de conservation',
        items: [
          'Langue mémorisée : jusqu’à ce que vous l’effaciez dans le navigateur, ou que vous choisissiez une autre langue.',
          'Journaux d’hébergement : selon la politique de GitHub. Duclems ne fixe pas cette durée.',
          'Messages sans suite : le temps nécessaire pour répondre, puis suppression lorsqu’ils ne sont plus utiles.',
          'Données de commande : pendant la réalisation, puis le temps des obligations comptables et de preuve applicables.',
          'Fichiers de références client : le temps de la commission, puis suppression, sauf accord contraire ou obligation légale.',
        ],
      },
      {
        title: 'Qui a accès aux données',
        items: [
          'Duclems, pour les messages reçus et les commandes.',
          'GitHub, Inc., en tant qu’hébergeur, pour les journaux techniques du site.',
          'OVH, pour le fonctionnement du nom de domaine.',
          'VGen (Roost Living Inc.) et ses prestataires de paiement, uniquement si vous commandez sur VGen.',
          'Twitch ou GitHub, uniquement si vous choisissez d’écrire via ces services. Ils appliquent alors leur propre politique.',
        ],
        after: [
          'Les données ne sont ni vendues, ni louées, ni utilisées pour de la publicité.',
        ],
      },
      {
        title: 'Transferts hors Union européenne',
        paragraphs: [
          'Le site est hébergé par GitHub, Inc., aux États-Unis. GitHub indique adhérer au cadre de protection des données UE-États-Unis (Data Privacy Framework) et, le cas échéant, utiliser des clauses contractuelles types.',
          'VGen est édité par Roost Living Inc., au Canada. Le Canada bénéficie d’une décision d’adéquation de la Commission européenne pour les organisations commerciales. VGen indique aussi recourir à des prestataires, notamment d’hébergement et de paiement, situés hors Canada, y compris aux États-Unis.',
          'Si vous écrivez via Twitch ou GitHub, ces services peuvent traiter des données hors Union européenne selon leurs propres garanties.',
        ],
      },
      {
        title: 'Vos droits',
        paragraphs: [
          'Vous pouvez demander l’accès, la rectification, l’effacement, la limitation, l’opposition, et, lorsque c’est applicable, la portabilité de vos données.',
          'Pour exercer ces droits, écrivez à [duclems@gmail.com](mailto:duclems@gmail.com). Une preuve d’identité peut être demandée si un doute existe sur l’identité du demandeur.',
          'Les données traitées uniquement par VGen, GitHub, Twitch ou un prestataire de paiement relèvent aussi de ces services. Vous pouvez également les contacter directement.',
        ],
      },
      {
        title: 'Réclamation auprès de la CNIL',
        paragraphs: [
          'Si vous estimez, après nous avoir contactés, que vos droits ne sont pas respectés, vous pouvez saisir la CNIL.',
          'Plainte en ligne : [https://www.cnil.fr/fr/plaintes](https://www.cnil.fr/fr/plaintes).',
          'Courrier : CNIL, 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07.',
        ],
      },
      {
        title: 'Cookies et stockage local',
        paragraphs: [
          'Le site n’utilise pas de cookies de mesure d’audience ni de publicité. Le seul stockage local est la langue. Le détail figure sur la [page Cookies](/cookies).',
        ],
      },
    ],
  },
  cookies: {
    kicker: 'Cookies',
    title: 'Cookies et stockage local',
    intro:
      'Cette page liste ce que duclems.fr enregistre dans votre navigateur, et ce qui n’est pas utilisé.',
    updated: 'Dernière mise à jour : 24 décembre 2026',
    sections: [
      {
        title: 'Ce qui est stocké',
        paragraphs: [
          'Le site n’écrit pas de cookies. Il mémorise seulement la langue dans le stockage local du navigateur.',
        ],
        items: [
          'Nom : duclems-lang.',
          'Technique : localStorage.',
          'Valeur : en, fr, es ou de.',
          'Finalité : réafficher le site dans la langue choisie, ou dans la langue détectée lors de la première visite.',
          'Durée : jusqu’à suppression par vos soins, ou jusqu’à un nouveau choix de langue.',
          'Émetteur : duclems.fr, sans transmission à un outil de statistiques.',
        ],
      },
      {
        title: 'Pourquoi il n’y a pas de bandeau',
        paragraphs: [
          'La mémorisation de la langue est une préférence d’interface strictement liée au service demandé. Ce type de stockage peut en général être utilisé sans recueil de consentement.',
          'Aucun bandeau n’est donc affiché aujourd’hui. Vous pouvez quand même effacer cette information à tout moment.',
        ],
      },
      {
        title: 'Comment effacer la langue mémorisée',
        items: [
          'Choisir une autre langue avec le sélecteur du site.',
          'Effacer les données de site pour duclems.fr dans les réglages du navigateur.',
          'Utiliser la navigation privée : le stockage local est alors limité à la session, selon le navigateur.',
        ],
      },
      {
        title: 'Ce qui n’est pas utilisé',
        paragraphs: [
          'Les liens vers Twitch et VGen n’ouvrent ces services que si vous cliquez. À partir de ce moment, leurs propres cookies et politiques s’appliquent.',
        ],
        items: [
          'Pas de Google Analytics, ni d’autre mesure d’audience.',
          'Pas de Meta Pixel, ni d’autre traceur publicitaire.',
          'Pas d’embed Twitch, YouTube ou autre lecteur tiers.',
          'Pas de chat intégré.',
        ],
      },
      {
        title: 'Si un outil tiers est ajouté plus tard',
        paragraphs: [
          'Si Google Analytics, un Meta Pixel, un embed Twitch, YouTube ou un chat est ajouté, un bandeau proposera Accepter et Refuser au même niveau, avant tout dépôt non exempté.',
          'Cette page sera alors mise à jour pour lister chaque traceur, sa finalité et sa durée.',
        ],
      },
    ],
  },
  terms: {
    kicker: 'CGV',
    title: 'Conditions des commissions',
    intro:
      'Cette page décrit les offres présentées sur duclems.fr, le lieu de conclusion du contrat, les prix, la livraison et les droits du client.',
    updated: 'Dernière mise à jour : 24 décembre 2026',
    sections: [
      {
        title: 'Champ d’application',
        paragraphs: [
          'Ces conditions s’appliquent aux commissions présentées par Duclems. Les commandes se font sur VGen.',
          'duclems.fr présente le travail, les prix de départ et les liens pour commander. Le site lui-même n’a pas de panier ni de paiement.',
        ],
      },
      {
        title: 'Contrat conclu sur VGen',
        paragraphs: [
          'Les commissions se commandent sur VGen : [https://vgen.co/duclems](https://vgen.co/duclems).',
          'Le contrat est conclu entre le client et Duclems au moment de la commande sur VGen, selon la fiche de l’offre, les options choisies et les conditions de VGen. VGen fournit la plateforme de commande et de paiement. VGen n’est pas l’auteur de l’œuvre.',
          'En cas de différence entre un résumé affiché sur duclems.fr et la fiche VGen au moment de la commande, la fiche VGen prévaut.',
        ],
      },
      {
        title: 'Offres et prix',
        items: [
          'Illustration en croquis : à partir de 8 €. Buste, mi-corps ou full-body au même prix de départ. Croquis non coloré, fichier PNG haute résolution, usage personnel inclus.',
          'Illustration de personnage colorée : à partir de 20 €. Croquis coloré avec traits visibles, fichier PNG haute résolution, usage personnel inclus.',
          'Le prix final dépend de la complexité de la demande. Il est confirmé avant paiement.',
          'Les montants affichés par VGen peuvent apparaître dans une autre devise, selon le compte et le pays du client.',
          'Développement : une offre d’overlay, de widget ou d’outil n’est commandée que si elle est listée sur VGen. Le prix, le cadre et le délai sont ceux de cette fiche.',
        ],
        after: [
          'Les prix de départ ci-dessus sont ceux affichés sur duclems.fr. Le régime de TVA applicable figure sur le reçu ou la facture de la commande.',
        ],
      },
      {
        title: 'Déroulement, délais, révisions, acompte, livraison',
        items: [
          'Une demande claire, avec des références du personnage ou du besoin, permet de confirmer le prix.',
          'Les délais, le nombre de révisions et un éventuel acompte sont ceux indiqués sur la fiche VGen. Aucun travail ne commence sans accord sur le prix.',
          'Les illustrations sont livrées en fichier PNG haute résolution, par le canal convenu, en principe via VGen.',
          'Les outils de développement, lorsqu’une offre est commandée sur VGen, sont livrés selon cette fiche : fichiers, accès ou mise en place.',
        ],
      },
      {
        title: 'Développement',
        paragraphs: [
          'Le travail de développement présenté sur duclems.fr n’est pas commandé par message Twitch, GitHub ou e-mail.',
          'Une commande de développement n’est possible que via VGen, selon la fiche de l’offre au moment de la commande.',
        ],
      },
      {
        title: 'Droit de rétractation',
        paragraphs: [
          'Si vous êtes un consommateur et que le contrat est conclu à distance, vous disposez en principe d’un délai de 14 jours pour vous rétracter, sans motif.',
          'Ce droit ne s’applique pas, notamment, à un bien confectionné selon vos spécifications ou nettement personnalisé, comme une illustration faite pour votre personnage, votre OC ou votre VTuber.',
          'Pour un contenu numérique livré sans support matériel, le droit de rétractation peut aussi être perdu si l’exécution a commencé avant la fin du délai, avec votre accord exprès, votre reconnaissance de la perte de ce droit, et une confirmation de cet accord.',
          'Pour une prestation de service pleinement exécutée avant la fin du délai, le droit peut également être perdu si l’exécution a commencé avec votre accord préalable et exprès, et avec votre reconnaissance de la perte de ce droit.',
          'Pour exercer une rétractation lorsqu’elle reste possible, écrivez à [duclems@gmail.com](mailto:duclems@gmail.com) avant la fin du délai, ou utilisez le canal de la commande.',
        ],
      },
      {
        title: 'Droits d’usage',
        paragraphs: [
          'Sauf accord écrit contraire, Duclems conserve les droits d’auteur sur l’œuvre. L’offre d’illustration inclut un usage personnel.',
          'Un usage commercial, une exclusivité ou une cession de droits demandent un accord séparé et, le cas échéant, un prix distinct.',
          'Le client garantit disposer des droits sur les références qu’il fournit.',
        ],
      },
      {
        title: 'Médiation de la consommation',
        paragraphs: [
          'Si vous êtes un consommateur, vous pouvez d’abord adresser une réclamation écrite à [duclems@gmail.com](mailto:duclems@gmail.com).',
          'Si la commande est conclue sur VGen, le suivi de paiement et certains litiges peuvent aussi passer par VGen, selon ses règles.',
          'Lorsque Duclems vend directement à un consommateur en France, le consommateur doit pouvoir recourir à un médiateur de la consommation référencé. Les coordonnées du médiateur désigné seront publiées ici dès l’adhésion. En attendant, la liste officielle est disponible sur [https://www.economie.gouv.fr/mediation-conso](https://www.economie.gouv.fr/mediation-conso).',
        ],
      },
      {
        title: 'Droit applicable',
        paragraphs: [
          'Ces conditions sont soumises au droit français. Les règles protectrices du consommateur restent applicables lorsqu’elles s’imposent.',
          'Pour une question sur une commande : [duclems@gmail.com](mailto:duclems@gmail.com).',
        ],
      },
    ],
  },
}
