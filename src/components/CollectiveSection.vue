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
      <div class="collective-grid">
        <h2 class="collective-heading">
          Was ist<br>
          <span class="collective-heading__accent">SalatbarArt?</span>
        </h2>
        <p class="collective-intro">
          Wir haben uns in unserer Zeit an der Ruhrakademie getroffen.
          Schnell angefreundet und gemerkt, dass unser Style so gar nicht zusammenpasst — also haben wir es uns zur Aufgabe gemacht, einen Weg zu finden.
          Und diesen Weg gehen wir gemeinsam als SalatbarArt!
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
  </section>
</template>
