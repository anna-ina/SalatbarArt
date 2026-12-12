<script setup>
defineProps({
  artists: {
    type: Array,
    default: () => [],
  },
});
</script>

<template>
  <section id="ueber-uns" class="collective-section">
    <div class="container">
      <span class="section-kicker section-kicker--light">02 / ÜBER UNS</span>
      <h2 class="collective-heading">Zwei Köpfe.<br>Viele Facetten.</h2>
      <p class="collective-intro">
        Beim SalatbarArt-Kollektiv arbeiten mehrere unabhängige Positionen zusammen —
        geteilt ist die Haltung, Werk ernst zu nehmen und Form zu finden.
      </p>

      <ul class="collective-grid">
        <li v-for="artist in artists" :key="artist.slug" class="collective-card">
          <h3 class="collective-card__name">{{ artist.name }}</h3>
          <p class="collective-card__role">{{ artist.role }}</p>
          <p v-if="artist.bio" class="collective-card__bio">{{ artist.bio }}</p>
          <p class="collective-card__meta">
            <span v-if="artist.city">{{ artist.city }}</span>
            <a
              v-if="artist.instagram"
              :href="`https://instagram.com/${artist.instagram.replace(/^@/, '')}`"
              target="_blank"
              rel="noopener noreferrer"
              class="collective-card__handle"
            >
              {{ artist.instagram }} ↗
            </a>
          </p>
        </li>
      </ul>
    </div>
  </section>
</template>
