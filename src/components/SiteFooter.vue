<template>
  <footer id="kontakt" class="site-footer">
    <!-- Welle: Uebergang Cremefarbe -> Gruen (oben, Mockup-Form) -->
    <div class="wave wave--to-green wave--flip" aria-hidden="true">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" focusable="false">
        <path
          d="M0,60 C240,20 480,80 720,50 C960,20 1200,70 1440,40 L1440,90 L0,90 Z"
          fill="#f6f6ef"
        />
      </svg>
    </div>

    <div class="container footer-inner">
      <span class="section-kicker section-kicker--light">04 / KONTAKT</span>

      <div class="footer-grid">
        <div>
          <h2 class="footer-heading">
            Lass uns etwas<br>
            Frisches machen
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

    <!-- Welle: Uebergang Gruen -> Cremefarbe (unten, Mockup-Form) -->
    <div class="wave wave--from-green" aria-hidden="true">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" focusable="false">
        <path
          d="M0,40 C240,70 480,20 720,50 C960,80 1200,30 1440,60 L1440,0 L0,0 Z"
          fill="#336540"
        />
      </svg>
    </div>

    <div class="container footer-bottom">
      <span class="footer-bottom__brand">SalatbarArt</span>
      <span class="footer-bottom__claim">Zwei Köpfe. Jede Menge Kunst.</span>
      <span class="footer-bottom__legal">
        © {{ new Date().getFullYear() }}
        <a href="#">Impressum</a>
        <a href="#">Datenschutz</a>
      </span>
    </div>
  </footer>
</template>
