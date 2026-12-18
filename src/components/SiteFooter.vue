<template>
  <footer id="kontakt" class="site-footer">
    <!-- Wrapper: Hintergrund ist die Cremefarbe der Seite ->
         die obere Welle wird dadurch durchsichtig (Creme sichtbar). -->
    <div class="wave" aria-hidden="true">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" focusable="false">
        <path
          d="M0,55 C240,25 480,75 720,45 C960,15 1200,70 1440,40 L1440,90 L0,90 Z"
          fill="var(--color-green)"
        />
      </svg>
    </div>

    <!-- Gruener Kontakt-Block (eigene Hintergrundflaeche) -->
    <div class="footer-block">
      <div class="container footer-inner">
        <span class="section-kicker section-kicker--light">04 / KONTAKT</span>

        <div class="footer-grid">
          <div>
            <h2 class="footer-heading">
              Lass uns etwas<br>
               <span class="collective-heading__accent">Frisches</span> machen
            </h2>
            <p class="footer-text">
              Du hast eine Idee oder ein Projekt? Wir freuen uns, von dir zu hören.
            </p>
          </div>

          <div class="footer-right">
            <a href="mailto:hallo@salatbar.art" class="footer-cta">
              Sag Hallo <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Welle: Uebergang Gruen -> Cremefarbe (Creme fuellt von unten) -->
      <div class="wave" aria-hidden="true">
       <svg viewBox="0 0 1440 90" preserveAspectRatio="none" focusable="false">
          <path
            d="M0,35 C240,65 480,15 720,45 C960,75 1200,25 1440,55 L1440,90 L0,90 Z"
            fill="var(--color-bg)"
          />
        </svg>
      </div>
    </div>

    <div class="container footer-bottom">
      <span class="footer-bottom__brand">SalatbarArt</span>
      <span class="footer-bottom__claim">Zwei Köpfe. Jede Menge Kunst.</span>
      <span class="footer-bottom__legal">
        © {{ new Date().getFullYear() }}
        <a href="#/impressum">Impressum</a>
        <a href="#/datenschutz">Datenschutz</a>
      </span>
    </div>
  </footer>
</template>