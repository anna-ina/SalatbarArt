<script setup>
defineProps({
  artists: {
    type: Array,
    default: () => [],
  },
});
</script>

<template>
  <section id="kollektiv" class="collective-section">
    <div class="container">
      <span class="section-kicker section-kicker--light">01 / DAS KOLLEKTIV</span>

      <div class="collective-grid">
        <h2 class="collective-heading">
          Was ist<br>
          <span class="collective-heading__accent">SalatbarArt?</span>
        </h2>
        <p class="collective-intro">
          SalatbarArt ist ein Kollektiv aus zwei Illustrationskünstlern.
          Wir arbeiten eigenständig und miteinander – verbunden durch die
          Freude an Farbe, Form und neuen Ideen.
        </p>
      </div>

      <ul class="collective-artists">
        <li v-for="artist in artists" :key="artist.slug" class="collective-artist">
          <span class="collective-artist__name">{{ artist.name }}</span>
          <span class="collective-artist__role">{{ artist.role }}</span>
          <a
            v-if="artist.instagram"
            :href="`https://instagram.com/${artist.instagram.replace(/^@/, '')}`"
            target="_blank"
            rel="noopener noreferrer"
            class="collective-artist__handle"
          >
            {{ artist.instagram }} ↗
          </a>
        </li>
      </ul>
    </div>

    <!-- Welle: Uebergang Cremefarbe -> Gruen (Mockup-Form) -->
    <div class="wave wave--to-green" aria-hidden="true">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" focusable="false">
        <path
          d="M0,35 C240,65 480,15 720,45 C960,75 1200,25 1440,55 L1440,90 L0,90 Z"
          fill="var(--color-bg)"
        />
      </svg>
    </div>
  </section>
</template>
