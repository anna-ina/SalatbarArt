<script setup>
import { computed, ref } from 'vue';

const props = defineProps({
  artworks: {
    type: Array,
    default: () => [],
  },
  categories: {
    type: Array,
    default: () => [],
  },
  selectedArtist: {
    type: Object,
    default: null,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
});

// 'open-upload' entfaellt: Anlegen/Bearbeiten/Löschen erfolgt jetzt im Repository (GitHub).
const emit = defineEmits(['select-artwork', 'clear-artist']);

const activeCategory = ref('alle');

const filteredArtworks = computed(() => {
  return props.artworks.filter((work) => {
    const matchesCategory =
      activeCategory.value === 'alle' || work.category.slug === activeCategory.value;
    const matchesArtist =
      !props.selectedArtist || work.artist.slug === props.selectedArtist.slug;
    return matchesCategory && matchesArtist;
  });
});

const selectionRange = computed(() => {
  const count = filteredArtworks.value.length;
  if (count === 0) {
    return '00';
  }
  return `01–${String(count).padStart(2, '0')}`;
});

function resetFilters() {
  activeCategory.value = 'alle';
  emit('clear-artist');
}
</script>

<template>
  <section id="werke" class="gallery-section">
    <div class="container">
      <div class="gallery-header">
        <h2 class="gallery-heading">Unsere Werke</h2>
        <span class="gallery-counter">AUSWAHL / {{ selectionRange }}</span>
      </div>

      <!-- Kategorie-Filter -->
      <div class="gallery-filters" role="group" aria-label="Nach Kategorie filtern">
        <button
          type="button"
          class="filter-chip"
          :class="{ 'filter-chip--active': activeCategory === 'alle' }"
          @click="activeCategory = 'alle'"
        >
          Alle
        </button>
        <button
          v-for="category in categories"
          :key="category.slug"
          type="button"
          class="filter-chip"
          :class="{ 'filter-chip--active': activeCategory === category.slug }"
          @click="activeCategory = category.slug"
        >
          {{ category.name }}
        </button>
      </div>

      <!-- Aktiver Kuenstler-Filter (Chip aus der Lightbox) -->
      <div v-if="selectedArtist" class="gallery-artist-filter">
        <span>Filter: {{ selectedArtist.name }}</span>
        <button type="button" class="filter-clear" @click="resetFilters">✕ zurücksetzen</button>
      </div>

      <p v-if="isLoading" class="gallery-loading">Werke werden geladen…</p>

      <ul v-else class="gallery-grid">
        <li v-for="work in filteredArtworks" :key="work.id">
          <button
            type="button"
            class="gallery-card"
            @click="emit('select-artwork', work)"
          >
            <img
              :src="work.thumbnailPath || work.imagePath"
              :alt="work.title"
              class="gallery-card__img"
              loading="lazy"
            >
            <span class="gallery-card__meta">
              <span class="gallery-card__title">{{ work.title }}</span>
              <span class="gallery-card__artist">{{ work.artist.name }} · {{ work.year }}</span>
            </span>
          </button>
        </li>
      </ul>

      <p v-if="!isLoading && filteredArtworks.length === 0" class="gallery-empty">
        Keine Werke für diese Auswahl gefunden.
        <button type="button" class="filter-clear" @click="resetFilters">Filter zurücksetzen</button>
      </p>
    </div>
  </section>
</template>
