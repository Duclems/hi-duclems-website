import type { LegalBundle } from './types'

export const deLegal: LegalBundle = {
  legal: {
    kicker: 'Impressum',
    title: 'Angaben zur Website',
    intro:
      'Diese Seite nennt den Herausgeber von duclems.fr, den Hoster und die Regeln zur Vervielfältigung der Inhalte.',
    updated: 'Letzte Aktualisierung: 24. Dezember 2026',
    sections: [
      {
        title: 'Herausgeber',
        paragraphs: [
          'Die Website https://duclems.fr wird von Duclems herausgegeben, Illustrator und Entwickler mit Sitz in Frankreich.',
          'Verantwortlich für die Veröffentlichung: Duclems.',
          'Kontakt: [duclems@gmail.com](mailto:duclems@gmail.com).',
        ],
      },
      {
        title: 'Hoster',
        paragraphs: [
          'Die Website wird von GitHub Pages gehostet, einem Dienst der GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA.',
          'Website des Hosters: [https://pages.github.com](https://pages.github.com).',
          'Der Domainname duclems.fr wird über OVH verwaltet, 2 rue Kellermann, 59100 Roubaix, Frankreich.',
        ],
      },
      {
        title: 'Urheberrecht',
        paragraphs: [
          'Illustrationen, Texte, Logos und grafische Elemente dieser Website sind geschützt. Jede vollständige oder teilweise Vervielfältigung, Wiedergabe oder Bearbeitung ist ohne schriftliche Zustimmung von Duclems untersagt.',
          'Auftragsarbeiten bleiben Werke des Urhebers, sofern Rechte nicht schriftlich übertragen werden. Die private Nutzung einer bestellten Illustration steht im Angebot. Eine kommerzielle Nutzung braucht eine gesonderte Vereinbarung.',
          'Eine Auftragsarbeit wird auf dieser Website nicht veröffentlicht, wenn der Kunde Vertraulichkeit verlangt hat.',
        ],
      },
      {
        title: 'Externe Links',
        paragraphs: [
          'Die Website verweist auf Twitch und VGen. Diese Dienste haben eigene Bedingungen und Datenschutzhinweise. Duclems ist für deren Inhalte nicht verantwortlich.',
        ],
      },
      {
        title: 'Personenbezogene Daten und Bestellungen',
        paragraphs: [
          'Die Verarbeitung von Daten ist in der [Datenschutzerklärung](/privacy) und auf der [Cookie-Seite](/cookies) beschrieben.',
          'Angebote und der Rahmen der Aufträge sind in den [AGB](/terms) beschrieben.',
        ],
      },
    ],
  },
  privacy: {
    kicker: 'Datenschutz',
    title: 'Datenschutzerklärung',
    intro:
      'Diese Seite erklärt, welche Daten beim Besuch von duclems.fr verarbeitet werden, warum, wie lange, wer darauf zugreifen kann und welche Rechte du hast.',
    updated: 'Letzte Aktualisierung: 24. Dezember 2026',
    sections: [
      {
        title: 'Verantwortlicher',
        paragraphs: [
          'Verantwortlicher ist Duclems, Herausgeber von duclems.fr.',
          'Für Fragen oder Anfragen zu deinen Daten: [duclems@gmail.com](mailto:duclems@gmail.com).',
        ],
      },
      {
        title: 'Verarbeitete Daten',
        paragraphs: [
          'Die Website hat kein Konto, kein Formular, kein Reichweitenmessungs-Tool und keine Werbung.',
        ],
        items: [
          'Gespeicherte Sprache: der gewählte oder erkannte Sprachcode (en, fr, es oder de) wird im lokalen Speicher des Browsers unter dem Schlüssel duclems-lang abgelegt.',
          'Technische Protokolle: beim Besuch speichert der Hoster GitHub Pages insbesondere die IP-Adresse, das Datum, die angeforderte Seite und Browserangaben, um die Website auszuliefern und zu schützen. Duclems hat keinen Zugriff auf diese Protokolle.',
          'E-Mails und Nachrichten: wenn du an duclems@gmail.com schreibst oder über Twitch, VGen oder GitHub, werden Inhalt, Adresse oder Kennung und mögliche Anhänge verarbeitet, um zu antworten.',
          'Bestellungen: ein Auftrag läuft über VGen. VGen und seine Zahlungsdienstleister verarbeiten dann Konto-, Bestell-, Referenz- und Zahlungsdaten nach ihrer eigenen Richtlinie. Duclems erhält die Angaben, die nötig sind, um die Arbeit auszuführen und zu liefern.',
        ],
      },
      {
        title: 'Warum diese Daten verarbeitet werden',
        items: [
          'Die Website in der gewählten Sprache anzeigen: berechtigtes Interesse, oder Erfüllung des angeforderten Dienstes, wenn du eine Sprache wählst.',
          'Die Website hosten und schützen: berechtigtes Interesse von GitHub und des Herausgebers an einer sicheren und verfügbaren Website.',
          'Auf eine Nachricht antworten: berechtigtes Interesse, oder vorvertragliche Maßnahmen, wenn die Nachricht eine Bestellung betrifft.',
          'Einen Auftrag ausführen, Dateien liefern und die Zahlung nachverfolgen: Vertragserfüllung.',
          'Eine Rechnung oder einen Beleg aufbewahren, wenn das Gesetz es verlangt: rechtliche Pflicht.',
        ],
      },
      {
        title: 'Speicherdauer',
        items: [
          'Gespeicherte Sprache: bis du sie im Browser löschst oder eine andere Sprache wählst.',
          'Hosting-Protokolle: nach der Richtlinie von GitHub. Duclems legt diese Dauer nicht fest.',
          'Nachrichten ohne Fortsetzung: so lange wie nötig für die Antwort, danach Löschung, wenn sie nicht mehr nützlich sind.',
          'Bestelldaten: während der Ausführung, danach so lange, wie geltende Buchhaltungs- und Nachweispflichten es verlangen.',
          'Referenzdateien des Kunden: für die Dauer des Auftrags, danach Löschung, sofern nichts anderes vereinbart oder gesetzlich vorgeschrieben ist.',
        ],
      },
      {
        title: 'Wer auf die Daten zugreifen kann',
        items: [
          'Duclems, für empfangene Nachrichten und Bestellungen.',
          'GitHub, Inc., als Hoster, für die technischen Protokolle der Website.',
          'OVH, damit der Domainname funktioniert.',
          'VGen (Roost Living Inc.) und seine Zahlungsdienstleister, nur wenn du auf VGen bestellst.',
          'Twitch oder GitHub, nur wenn du über diese Dienste schreibst. Dann gilt deren eigene Richtlinie.',
        ],
        after: [
          'Die Daten werden weder verkauft noch vermietet noch für Werbung genutzt.',
        ],
      },
      {
        title: 'Übermittlungen außerhalb der Europäischen Union',
        paragraphs: [
          'Die Website wird von GitHub, Inc. in den USA gehostet. GitHub gibt an, dem EU-US Data Privacy Framework beizutreten und bei Bedarf Standardvertragsklauseln zu verwenden.',
          'VGen wird von Roost Living Inc. in Kanada betrieben. Für Kanada besteht ein Angemessenheitsbeschluss der Europäischen Kommission für kommerzielle Organisationen. VGen gibt außerdem an, Dienstleister, darunter für Hosting und Zahlung, außerhalb Kanadas einzusetzen, auch in den USA.',
          'Wenn du über Twitch oder GitHub schreibst, können diese Dienste Daten außerhalb der Europäischen Union nach ihren eigenen Garantien verarbeiten.',
        ],
      },
      {
        title: 'Deine Rechte',
        paragraphs: [
          'Du kannst Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch und, soweit anwendbar, Datenübertragbarkeit verlangen.',
          'Um diese Rechte auszuüben, schreibe an [duclems@gmail.com](mailto:duclems@gmail.com). Ein Identitätsnachweis kann verlangt werden, wenn Zweifel an der Identität der anfragenden Person bestehen.',
          'Daten, die nur von VGen, GitHub, Twitch oder einem Zahlungsdienstleister verarbeitet werden, unterliegen auch diesen Diensten. Du kannst sie ebenfalls direkt kontaktieren.',
        ],
      },
      {
        title: 'Beschwerde bei der CNIL',
        paragraphs: [
          'Wenn du nach einer Kontaktaufnahme der Ansicht bist, dass deine Rechte nicht gewahrt werden, kannst du Beschwerde bei der CNIL einlegen, der französischen Datenschutzbehörde.',
          'Online-Beschwerde: [https://www.cnil.fr/fr/plaintes](https://www.cnil.fr/fr/plaintes).',
          'Post: CNIL, 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, Frankreich.',
        ],
      },
      {
        title: 'Cookies und lokaler Speicher',
        paragraphs: [
          'Die Website verwendet keine Cookies zur Reichweitenmessung oder Werbung. Der einzige lokale Speicher ist die Sprache. Details stehen auf der [Cookie-Seite](/cookies).',
        ],
      },
    ],
  },
  cookies: {
    kicker: 'Cookies',
    title: 'Cookies und lokaler Speicher',
    intro:
      'Diese Seite listet, was duclems.fr in deinem Browser speichert, und was nicht verwendet wird.',
    updated: 'Letzte Aktualisierung: 24. Dezember 2026',
    sections: [
      {
        title: 'Was gespeichert wird',
        paragraphs: [
          'Die Website setzt keine Cookies. Sie merkt sich nur die Sprache im lokalen Speicher des Browsers.',
        ],
        items: [
          'Name: duclems-lang.',
          'Technik: localStorage.',
          'Wert: en, fr, es oder de.',
          'Zweck: die Website erneut in der gewählten Sprache anzuzeigen, oder in der beim ersten Besuch erkannten Sprache.',
          'Dauer: bis du sie löschst oder eine andere Sprache wählst.',
          'Herausgeber: duclems.fr, ohne Übermittlung an ein Statistik-Tool.',
        ],
      },
      {
        title: 'Warum es kein Banner gibt',
        paragraphs: [
          'Das Speichern der Sprache ist eine Oberflächeneinstellung, die eng mit dem angeforderten Dienst verbunden ist. Diese Art der Speicherung kann in der Regel ohne Einwilligung verwendet werden.',
          'Deshalb wird heute kein Banner angezeigt. Du kannst diese Information trotzdem jederzeit löschen.',
        ],
      },
      {
        title: 'So löschst du die gespeicherte Sprache',
        items: [
          'Eine andere Sprache mit dem Sprachschalter der Website wählen.',
          'Die Website-Daten für duclems.fr in den Browser-Einstellungen löschen.',
          'Privates Surfen nutzen: der lokale Speicher ist dann je nach Browser auf die Sitzung begrenzt.',
        ],
      },
      {
        title: 'Was nicht verwendet wird',
        paragraphs: [
          'Links zu Twitch und VGen öffnen diese Dienste nur, wenn du klickst. Ab diesem Moment gelten deren eigene Cookies und Richtlinien.',
        ],
        items: [
          'Kein Google Analytics und keine andere Reichweitenmessung.',
          'Kein Meta Pixel und kein anderer Werbe-Tracker.',
          'Kein Twitch-, YouTube- oder anderes Drittanbieter-Embed.',
          'Kein eingebauter Chat.',
        ],
      },
      {
        title: 'Wenn später ein Drittanbieter-Tool hinzukommt',
        paragraphs: [
          'Wenn Google Analytics, ein Meta Pixel, ein Twitch- oder YouTube-Embed oder ein Chat hinzugefügt wird, bietet ein Banner Akzeptieren und Ablehnen auf derselben Ebene an, bevor eine nicht befreite Speicherung erfolgt.',
          'Diese Seite wird dann aktualisiert, um jeden Tracker, seinen Zweck und seine Dauer aufzulisten.',
        ],
      },
    ],
  },
  terms: {
    kicker: 'AGB',
    title: 'Bedingungen für Aufträge',
    intro:
      'Diese Seite beschreibt die auf duclems.fr gezeigten Angebote, den Ort des Vertragsschlusses, Preise, Lieferung und Rechte des Kunden.',
    updated: 'Letzte Aktualisierung: 24. Dezember 2026',
    sections: [
      {
        title: 'Geltungsbereich',
        paragraphs: [
          'Diese Bedingungen gelten für die von Duclems vorgestellten Aufträge. Bestellungen laufen über VGen.',
          'duclems.fr zeigt die Arbeit, Einstiegspreise und Links zum Bestellen. Die Website selbst hat keinen Warenkorb und keine Zahlung.',
        ],
      },
      {
        title: 'Vertragsschluss auf VGen',
        paragraphs: [
          'Aufträge werden auf VGen bestellt: [https://vgen.co/duclems](https://vgen.co/duclems).',
          'Der Vertrag kommt zwischen dem Kunden und Duclems zustande, wenn die Bestellung auf VGen erfolgt, nach dem Angebot, den gewählten Optionen und den Bedingungen von VGen. VGen stellt die Bestell- und Zahlungsplattform bereit. VGen ist nicht Urheber des Werks.',
          'Wenn eine Zusammenfassung auf duclems.fr vom VGen-Angebot zum Zeitpunkt der Bestellung abweicht, gilt das VGen-Angebot.',
        ],
      },
      {
        title: 'Angebote und Preise',
        items: [
          'Skizzenillustration: ab 8 €. Büste, Halbkörper oder Ganzkörper zum gleichen Startpreis. Unkolorierte Skizze, hochauflösende PNG-Datei, private Nutzung inklusive.',
          'Farbige Charakterillustration: ab 20 €. Farbige Skizze mit sichtbaren Linien, hochauflösende PNG-Datei, private Nutzung inklusive.',
          'Der Endpreis hängt von der Komplexität der Anfrage ab. Er wird vor der Zahlung bestätigt.',
          'Von VGen angezeigte Beträge können je nach Konto und Land des Kunden in einer anderen Währung erscheinen.',
          'Entwicklung: ein Overlay-, Widget- oder Tool-Angebot wird nur bestellt, wenn es auf VGen gelistet ist. Preis, Umfang und Frist sind die Angaben dieses Angebots.',
        ],
        after: [
          'Die oben genannten Startpreise sind die auf duclems.fr angezeigten Preise. Die geltende Mehrwertsteuerregelung steht auf dem Beleg oder der Rechnung der Bestellung.',
        ],
      },
      {
        title: 'Ablauf, Fristen, Korrekturen, Anzahlung, Lieferung',
        items: [
          'Eine klare Anfrage mit Referenzen der Figur oder des Bedarfs ermöglicht die Bestätigung des Preises.',
          'Fristen, Anzahl der Korrekturen und eine mögliche Anzahlung sind die Angaben im VGen-Angebot. Keine Arbeit beginnt ohne Einigung über den Preis.',
          'Illustrationen werden als hochauflösende PNG-Datei über den vereinbarten Kanal geliefert, in der Regel über VGen.',
          'Entwicklungstools werden, wenn ein Angebot auf VGen bestellt wird, nach diesem Angebot geliefert: Dateien, Zugang oder Einrichtung.',
        ],
      },
      {
        title: 'Entwicklung',
        paragraphs: [
          'Die auf duclems.fr gezeigte Entwicklungsarbeit wird nicht per Nachricht auf Twitch, GitHub oder per E-Mail bestellt.',
          'Ein Entwicklungsauftrag ist nur über VGen möglich, nach dem Angebot zum Zeitpunkt der Bestellung.',
        ],
      },
      {
        title: 'Widerrufsrecht',
        paragraphs: [
          'Wenn du Verbraucher bist und der Vertrag im Fernabsatz geschlossen wird, hast du grundsätzlich 14 Tage Zeit, ohne Angabe von Gründen zu widerrufen.',
          'Dieses Recht gilt insbesondere nicht für Waren, die nach deinen Vorgaben angefertigt oder klar personalisiert sind, etwa eine Illustration für deine Figur, deinen OC oder deinen VTuber.',
          'Bei digitalen Inhalten ohne körperlichen Datenträger kann das Widerrufsrecht auch verloren gehen, wenn die Ausführung vor Ablauf der Frist begonnen hat, mit deiner ausdrücklichen Zustimmung, deiner Bestätigung des Verlusts dieses Rechts und einer Bestätigung dieser Vereinbarung.',
          'Bei einer vor Ablauf der Frist vollständig erbrachten Dienstleistung kann das Recht ebenfalls verloren gehen, wenn die Ausführung mit deiner vorherigen ausdrücklichen Zustimmung und deiner Bestätigung des Verlusts dieses Rechts begonnen hat.',
          'Um zu widerrufen, wenn dies noch möglich ist, schreibe vor Ablauf der Frist an [duclems@gmail.com](mailto:duclems@gmail.com) oder nutze den Bestellkanal.',
        ],
      },
      {
        title: 'Nutzungsrechte',
        paragraphs: [
          'Sofern nichts anderes schriftlich vereinbart ist, behält Duclems das Urheberrecht am Werk. Das Illustrationsangebot umfasst die private Nutzung.',
          'Eine kommerzielle Nutzung, Exklusivität oder Rechteübertragung braucht eine gesonderte Vereinbarung und gegebenenfalls einen gesonderten Preis.',
          'Der Kunde sichert zu, die Rechte an den gelieferten Referenzen zu haben.',
        ],
      },
      {
        title: 'Verbraucherschlichtung',
        paragraphs: [
          'Wenn du Verbraucher bist, kannst du zuerst eine schriftliche Beschwerde an [duclems@gmail.com](mailto:duclems@gmail.com) senden.',
          'Wenn du über eine Bestellung auf VGen kaufst, können Zahlungsnachverfolgung und manche Streitigkeiten auch über VGen laufen, nach dessen Regeln.',
          'Wenn Duclems direkt an einen Verbraucher in Frankreich verkauft, muss der Verbraucher eine eingetragene Verbraucherschlichtungsstelle nutzen können. Die Angaben der benannten Stelle werden hier veröffentlicht, sobald die Mitgliedschaft besteht. Bis dahin steht die offizielle Liste unter [https://www.economie.gouv.fr/mediation-conso](https://www.economie.gouv.fr/mediation-conso).',
        ],
      },
      {
        title: 'Anwendbares Recht',
        paragraphs: [
          'Diese Bedingungen unterliegen französischem Recht. Verbraucherschutzvorschriften bleiben anwendbar, wenn sie zwingend sind.',
          'Für eine Frage zu einer Bestellung: [duclems@gmail.com](mailto:duclems@gmail.com).',
        ],
      },
    ],
  },
}
