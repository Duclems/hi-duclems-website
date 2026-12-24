import type { LegalBundle } from './types'

export const enLegal: LegalBundle = {
  legal: {
    kicker: 'Legal notice',
    title: 'Site information',
    intro:
      'This page identifies the publisher of duclems.fr, the host, and the rules for reproducing content.',
    updated: 'Last updated: 24 December 2026',
    sections: [
      {
        title: 'Publisher',
        paragraphs: [
          'The site https://duclems.fr is published by Duclems, illustrator and developer, based in France.',
          'Publication director: Duclems.',
          'Contact: [duclems@gmail.com](mailto:duclems@gmail.com).',
        ],
      },
      {
        title: 'Host',
        paragraphs: [
          'The site is hosted by GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States.',
          'Host website: [https://pages.github.com](https://pages.github.com).',
          'The domain name duclems.fr is managed through OVH, 2 rue Kellermann, 59100 Roubaix, France.',
        ],
      },
      {
        title: 'Intellectual property',
        paragraphs: [
          'Illustrations, texts, logos and graphic elements on this site are protected. Any reproduction, representation or adaptation, in whole or in part, is forbidden without written permission from Duclems.',
          'Commissions remain the author’s works, unless rights are assigned in writing. Personal use of a commissioned illustration is stated on the offer. Commercial use requires a separate agreement.',
          'A commission is not published on this site if the client asked for confidentiality.',
        ],
      },
      {
        title: 'External links',
        paragraphs: [
          'The site links to Twitch and VGen. Those services have their own terms and privacy policies. Duclems is not responsible for their content.',
        ],
      },
      {
        title: 'Personal data and orders',
        paragraphs: [
          'Data processing is described in the [privacy policy](/privacy) and on the [Cookies page](/cookies).',
          'Offers and the commission framework are described in the [terms](/terms).',
        ],
      },
    ],
  },
  privacy: {
    kicker: 'Privacy',
    title: 'Privacy policy',
    intro:
      'This page explains what data is processed when you visit duclems.fr, why, for how long, who can access it, and what your rights are.',
    updated: 'Last updated: 24 December 2026',
    sections: [
      {
        title: 'Data controller',
        paragraphs: [
          'The data controller is Duclems, publisher of duclems.fr.',
          'For any question or request about your data: [duclems@gmail.com](mailto:duclems@gmail.com).',
        ],
      },
      {
        title: 'Data processed',
        paragraphs: [
          'The site has no account, no form, no analytics tool and no advertising.',
        ],
        items: [
          'Saved language: the chosen or detected language code (en, fr, es or de) is stored in the browser local storage, under the key duclems-lang.',
          'Technical logs: when you visit, the host GitHub Pages records in particular the IP address, date, requested page and browser information, to serve the site and keep it secure. Duclems does not have access to those logs.',
          'Emails and messages: if you write to duclems@gmail.com, or through Twitch, VGen or GitHub, the message, your address or username, and any attachments are processed in order to reply.',
          'Orders: a commission goes through VGen. VGen, and its payment providers, then process account, order, reference and payment data under their own policy. Duclems receives the information needed to make and deliver the work.',
        ],
      },
      {
        title: 'Why this data is processed',
        items: [
          'Show the site in the chosen language: legitimate interest, or performance of the requested service when you choose a language.',
          'Host the site and protect it: legitimate interest of GitHub and of the publisher in providing a safe and available site.',
          'Reply to a message: legitimate interest, or pre-contractual steps if the message concerns an order.',
          'Carry out a commission, deliver the files and follow payment: performance of the contract.',
          'Keep an invoice or proof if the law requires it: legal obligation.',
        ],
      },
      {
        title: 'Retention periods',
        items: [
          'Saved language: until you delete it in the browser, or choose another language.',
          'Host logs: according to GitHub’s policy. Duclems does not set that period.',
          'Messages with no follow-up: as long as needed to reply, then deletion when they are no longer useful.',
          'Order data: during production, then for as long as applicable accounting and evidence duties require.',
          'Client reference files: for the duration of the commission, then deletion, unless otherwise agreed or required by law.',
        ],
      },
      {
        title: 'Who can access the data',
        items: [
          'Duclems, for messages received and orders.',
          'GitHub, Inc., as host, for the site’s technical logs.',
          'OVH, for the domain name to work.',
          'VGen (Roost Living Inc.) and its payment providers, only if you order on VGen.',
          'Twitch or GitHub, only if you choose to write through those services. They then apply their own policy.',
        ],
        after: [
          'Data is not sold, rented, or used for advertising.',
        ],
      },
      {
        title: 'Transfers outside the European Union',
        paragraphs: [
          'The site is hosted by GitHub, Inc., in the United States. GitHub states that it adheres to the EU-U.S. Data Privacy Framework and, where needed, uses standard contractual clauses.',
          'VGen is operated by Roost Living Inc., in Canada. Canada has an adequacy decision from the European Commission for commercial organisations. VGen also states that it uses providers, including hosting and payment providers, located outside Canada, including in the United States.',
          'If you write through Twitch or GitHub, those services may process data outside the European Union under their own safeguards.',
        ],
      },
      {
        title: 'Your rights',
        paragraphs: [
          'You may request access, rectification, erasure, restriction, objection, and, where applicable, portability of your data.',
          'To exercise these rights, write to [duclems@gmail.com](mailto:duclems@gmail.com). Proof of identity may be requested if there is a doubt about the requester’s identity.',
          'Data processed only by VGen, GitHub, Twitch or a payment provider also falls under those services. You may contact them directly as well.',
        ],
      },
      {
        title: 'Complaint to the CNIL',
        paragraphs: [
          'If, after contacting us, you consider that your rights are not respected, you may lodge a complaint with the CNIL, the French data protection authority.',
          'Online complaint: [https://www.cnil.fr/fr/plaintes](https://www.cnil.fr/fr/plaintes).',
          'Post: CNIL, 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, France.',
        ],
      },
      {
        title: 'Cookies and local storage',
        paragraphs: [
          'The site does not use analytics or advertising cookies. The only local storage is the language. Details are on the [Cookies page](/cookies).',
        ],
      },
    ],
  },
  cookies: {
    kicker: 'Cookies',
    title: 'Cookies and local storage',
    intro:
      'This page lists what duclems.fr stores in your browser, and what is not used.',
    updated: 'Last updated: 24 December 2026',
    sections: [
      {
        title: 'What is stored',
        paragraphs: [
          'The site does not write cookies. It only remembers the language in the browser local storage.',
        ],
        items: [
          'Name: duclems-lang.',
          'Technology: localStorage.',
          'Value: en, fr, es or de.',
          'Purpose: show the site again in the chosen language, or in the language detected on the first visit.',
          'Duration: until you delete it, or choose another language.',
          'Issuer: duclems.fr, with no transfer to an analytics tool.',
        ],
      },
      {
        title: 'Why there is no banner',
        paragraphs: [
          'Remembering the language is an interface preference strictly linked to the requested service. This kind of storage can generally be used without collecting consent.',
          'No banner is therefore shown today. You can still delete this information at any time.',
        ],
      },
      {
        title: 'How to delete the saved language',
        items: [
          'Choose another language with the site language switcher.',
          'Clear site data for duclems.fr in the browser settings.',
          'Use private browsing: local storage is then limited to the session, depending on the browser.',
        ],
      },
      {
        title: 'What is not used',
        paragraphs: [
          'Links to Twitch and VGen open those services only if you click. From that moment, their own cookies and policies apply.',
        ],
        items: [
          'No Google Analytics, or other audience measurement.',
          'No Meta Pixel, or other advertising tracker.',
          'No Twitch, YouTube or other third-party embed.',
          'No built-in chat.',
        ],
      },
      {
        title: 'If a third-party tool is added later',
        paragraphs: [
          'If Google Analytics, a Meta Pixel, a Twitch or YouTube embed, or a chat is added, a banner will offer Accept and Refuse at the same level, before any non-exempt storage.',
          'This page will then be updated to list each tracker, its purpose and its duration.',
        ],
      },
    ],
  },
  terms: {
    kicker: 'Terms',
    title: 'Commission terms',
    intro:
      'This page describes the offers shown on duclems.fr, where the contract is formed, prices, delivery and client rights.',
    updated: 'Last updated: 24 December 2026',
    sections: [
      {
        title: 'Scope',
        paragraphs: [
          'These terms apply to the commissions presented by Duclems. Orders are placed on VGen.',
          'duclems.fr presents the work, starting prices and links to order. The site itself has no cart and no payment.',
        ],
      },
      {
        title: 'Contract formed on VGen',
        paragraphs: [
          'Commissions are ordered on VGen: [https://vgen.co/duclems](https://vgen.co/duclems).',
          'The contract is formed between the client and Duclems when the order is placed on VGen, according to the offer listing, the chosen options and VGen’s terms. VGen provides the order and payment platform. VGen is not the author of the work.',
          'If a summary on duclems.fr differs from the VGen listing at the time of order, the VGen listing prevails.',
        ],
      },
      {
        title: 'Offers and prices',
        items: [
          'Sketch illustration: from €8. Bust, half-body or full-body at the same starting price. Uncolored sketch, high-resolution PNG file, personal use included.',
          'Colored character illustration: from €20. Colored sketch with visible lines, high-resolution PNG file, personal use included.',
          'The final price depends on the complexity of the request. It is confirmed before payment.',
          'Amounts shown by VGen may appear in another currency, depending on the client’s account and country.',
          'Development: an overlay, widget or tool offer is ordered only if it is listed on VGen. Price, scope and timing are those of that listing.',
        ],
        after: [
          'The starting prices above are those shown on duclems.fr. The applicable VAT treatment appears on the order receipt or invoice.',
        ],
      },
      {
        title: 'Process, timing, revisions, deposit, delivery',
        items: [
          'A clear request, with character or project references, makes it possible to confirm the price.',
          'Timing, number of revisions and any deposit are those stated on the VGen listing. No work starts without agreement on the price.',
          'Illustrations are delivered as a high-resolution PNG file, through the agreed channel, usually via VGen.',
          'Development tools, when an offer is ordered on VGen, are delivered according to that listing: files, access or setup.',
        ],
      },
      {
        title: 'Development',
        paragraphs: [
          'Development work shown on duclems.fr is not ordered by Twitch, GitHub or email message.',
          'A development order is possible only through VGen, according to the offer listing at the time of order.',
        ],
      },
      {
        title: 'Right of withdrawal',
        paragraphs: [
          'If you are a consumer and the contract is concluded at a distance, you in principle have 14 days to withdraw, without giving a reason.',
          'This right does not apply, in particular, to goods made to your specifications or clearly personalized, such as an illustration made for your character, OC or VTuber.',
          'For digital content supplied without a physical medium, the right of withdrawal may also be lost if performance began before the end of the period, with your express consent, your acknowledgement that you lose this right, and confirmation of that agreement.',
          'For a service fully performed before the end of the period, the right may also be lost if performance began with your prior express consent and your acknowledgement that you lose this right.',
          'To withdraw when this remains possible, write to [duclems@gmail.com](mailto:duclems@gmail.com) before the end of the period, or use the order channel.',
        ],
      },
      {
        title: 'Usage rights',
        paragraphs: [
          'Unless otherwise agreed in writing, Duclems keeps copyright in the work. The illustration offer includes personal use.',
          'Commercial use, exclusivity or an assignment of rights require a separate agreement and, where relevant, a separate price.',
          'The client warrants that they have the rights to the references they provide.',
        ],
      },
      {
        title: 'Consumer mediation',
        paragraphs: [
          'If you are a consumer, you may first send a written complaint to [duclems@gmail.com](mailto:duclems@gmail.com).',
          'If you buy through an order placed on VGen, payment follow-up and some disputes may also go through VGen, under its rules.',
          'When Duclems sells directly to a consumer in France, the consumer must be able to use a listed consumer mediator. The details of the designated mediator will be published here once membership is in place. In the meantime, the official list is available at [https://www.economie.gouv.fr/mediation-conso](https://www.economie.gouv.fr/mediation-conso).',
        ],
      },
      {
        title: 'Governing law',
        paragraphs: [
          'These terms are governed by French law. Consumer protection rules remain applicable when they are mandatory.',
          'For a question about an order: [duclems@gmail.com](mailto:duclems@gmail.com).',
        ],
      },
    ],
  },
}
