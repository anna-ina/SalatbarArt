<script setup>
const navItems = [
  { label: 'Unsere Werke', href: '#werke' },
  { label: 'Über uns', href: '#ueber-uns' },
  { label: 'Kontakt', href: '#kontakt', externalArrow: true },
];
</script>

<template>
  <header class="navbar">
    <div class="container navbar__inner">
      <div class="navbar__brand-row">
        <a href="#top" class="brand" aria-label="SalatbarArt Startseite">
          SalatbarArt
        </a>
        <span class="navbar__mobile-tag">ILLUSTRATIONSDUO</span>
      </div>

      <nav class="navbar__nav" aria-label="Hauptnavigation">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          class="nav-link"
        >
          <span>{{ item.label }}</span>
          <span v-if="item.externalArrow" class="nav-link__arrow" aria-hidden="true">↗</span>
        </a>
      </nav>
    </div>
  </header>
</template>
