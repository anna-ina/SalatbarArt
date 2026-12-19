/**
 * Rechtstext-Daten fuer Impressum und Datenschutz.
 *
 * >>> HIER DEINE WERTE EINTRAGEN <<<
 * Alle Platzhalter in eckigen Klammern [....] ersetzen.
 * Diese Datei ist oeffentlich (GitHub Pages) — keine Passwoerter/Secrets hier ablegen!
 */

export const IMPRESSUM = {
  title: 'Impressum',
  blocks: [
    {
      heading: 'Angaben gemaess § 5 TMG',
      lines: [
        'SalatbarArt — Illustrations- und Kunstkollektiv',
        'Inhaber:innen: Moe Schole',
        'Hermann-Plater-Straße 4',
        '5947 Unna',
        'Deutschland',
      ],
    },
    {
      heading: 'Kontakt',
      lines: [
        'E-Mail: [DEINE-EMAIL@BEISPIEL.DE]',
        'Tel.: 4917653213779',
      ],
    },
    {
      heading: 'Umsatzsteuerbefreit (Kleinunternehmerregelung)',
      lines: ['Zuständige Aufsichtsbehörde für das Angebot audiovisueller Medindienste:',
              'Landesanstalt für Medien NRW, Zollhof 2, 40221 Düsseldorf, Deutschland',
              'Wir sind zur Teilnahme an einem Streitbeilegungsverfahren vor einer Vebraucherschlichtungsstelle werder verpflichtet noch bereit',
              'Stand: 11.12.2026, 00:46:48',
            ],
    },
    {
      heading: ' ',
      lines: ['Dieses Impressum gilt ebenfalls für die Socialmedia Kanäle bluesky, Instagram Youtube, Ticktock, Twitch, sowie Kofi.']
    },
    {
      heading: 'Alternative Steitbeteilegung gemäß § 36 VSBG',
      lines: ['Zur Teilnahme an einem Streitbeilegungsverfahren vor einer Verbaucherschlicktungsstelle sind wir nicht verpflichtet und nicht bereit.']
    }
  ],
};

export const DATENSCHUTZ = {
  title: 'Datenschutz',
  blocks: [
    {
      heading: '1. Allgemeines',
      lines: [
        'Diese Website ist eine rein statische Seite. Es werden keine Cookies gesetzt und keine Analyse-Tools eingesetzt.',
      ],
    },
    {
      heading: '2. Hosting (GitHub Pages)',
      lines: [
        'Die Seite wird ueber GitHub Pages gehostet. Beim Aufruf erfasst GitHub technisch bedingt Logdaten (IP-Adresse, Zeitpunkt, abgerufene Dateien) in Server-Logfiles.',
        'Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (technisch notwendiges Hosting).',
      ],
    },
    {
      heading: '3. Schriften (Google Fonts)',
      lines: [
        'Diese Seite laedt die Schriften Syne, Inter und JetBrains Mono von Google Fonts (fonts.googleapis.com / fonts.gstatic.com). Dabei wird deine IP-Adresse an Google uebertragen.',
        'Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (einheitliche Darstellung).',
      ],
    },
    {
      heading: '4. Deine Rechte',
      lines: [
        'Du hast das Recht auf Auskunft, Berichtigung, Loeschung, Einschraenkung der Verarbeitung, Datenuebertragbarkeit und Widerspruch.',
        'Eine Beschwerde bei einer Aufsichtsbehoeerde ist ebenfalls möglich.',
      ],
    },
    {
      heading: '5. Kontakt',
      lines: ['Bei Fragen zum Datenschutz: [DEINE-EMAIL@BEISPIEL.DE]'],
    },
  ],
};
