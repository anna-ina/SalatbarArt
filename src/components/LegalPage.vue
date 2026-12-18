<script setup>
/**
 * Rechtstexte (Impressum / Datenschutz) als statische Seite.
 * Die Inhalte sind fest im Component-Code, da sie sich nur bei
 * Aenderungen der Kollektiv-Daten andern — keine Markdown-Datei noetig.
 */
const props = defineProps({
  // 'impressum' oder 'datenschutz'
  page: {
    type: String,
    required: true,
  },
});

const IMPRESSUM = {
  title: 'Impressum',
  blocks: [
    {
      heading: 'Angaben gemaess § 5 TMG',
      lines: [
        'SalatbarArt — Illustrations- und Kunstkollektiv',
        'Inhaber:innen: [Vorname Nachname] / [Vorname Nachname]',
        '[Strasse Hausnummer]',
        '[PLZ Ort]',
      ],
    },
    {
      heading: 'Kontakt',
      lines: [
        'E-Mail: hallo@salatbar.art',
        'Instagram: @zweitanas',
      ],
    },
    {
      heading: 'Verantwortlich fuer den Inhalt (gem. § 18 Abs. 2 MStV)',
      lines: ['[Vorname Nachname], [Anschrift wie oben]'],
    },
  ],
};

const DATENSCHUTZ = {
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
      lines: ['Bei Fragen zum Datenschutz: hallo@salatbar.art'],
    },
  ],
};

const content = props.page === 'datenschutz' ? DATENSCHUTZ : IMPRESSUM;
</script>

<template>
  <section class="legal-section">
    <div class="container legal-page">
      <a href="#/" class="legal-back">← Zurueck zur Startseite</a>

      <h1 class="legal-heading">{{ content.title }}</h1>

      <div v-for="block in content.blocks" :key="block.heading" class="legal-block">
        <h2 class="legal-block__heading">{{ block.heading }}</h2>
        <p v-for="(line, i) in block.lines" :key="i" class="legal-block__line">{{ line }}</p>
      </div>
    </div>
  </section>
</template>
