<script setup>
import { computed, ref } from 'vue';
import NavBar from '@/components/NavBar.vue';
import HeroSection from '@/components/HeroSection.vue';
import ArtworkGallery from '@/components/ArtworkGallery.vue';
import ArtworkLightbox from '@/components/ArtworkLightbox.vue';
import CollectiveSection from '@/components/CollectiveSection.vue';
import SiteFooter from '@/components/SiteFooter.vue';
import { usePortfolioContent } from '@/composables/usePortfolioContent';
import { useScrollReveal } from '@/composables/useScrollReveal';

// Statische Content-Quelle (Markdown aus /content/), ersetzt das fruehere PHP-API-Composable.
const { artworks, categories, artists, isLoading, error: contentError } = usePortfolioContent();

useScrollReveal();

const activeLightboxArtwork = ref(null);
const selectedArtist = ref(null);

const lightboxIndex = computed(() => {
  if (!activeLightboxArtwork.value) {
    return -1;
  }
  return artworks.value.findIndex((work) => work.id === activeLightboxArtwork.value.id);
});

function openLightbox(artwork) {
  activeLightboxArtwork.value = artwork;
}

function closeLightbox() {
  activeLightboxArtwork.value = null;
}

function showPrevArtwork() {
  if (lightboxIndex.value > 0) {
    activeLightboxArtwork.value = artworks.value[lightboxIndex.value - 1];
  }
}

function showNextArtwork() {
  if (lightboxIndex.value >= 0 && lightboxIndex.value < artworks.value.length - 1) {
    activeLightboxArtwork.value = artworks.value[lightboxIndex.value + 1];
  }
}

function selectArtistFilter(artist) {
  selectedArtist.value = artist;
  closeLightbox();
}
</script>

<template>
  <div class="app-shell">
    <NavBar />

    <main>
      <HeroSection />

      <!-- Content-Fehler sichtbar machen statt still zu scheitern -->
      <p v-if="contentError" class="content-error" role="alert">
        Inhalt konnte nicht geladen werden: {{ contentError }}
      </p>

      <ArtworkGallery
        :artworks="artworks"
        :categories="categories"
        :selected-artist="selectedArtist"
        :is-loading="isLoading"
        @select-artwork="openLightbox"
        @clear-artist="selectedArtist = null"
      />

      <CollectiveSection :artists="artists" />
    </main>

    <SiteFooter />

    <ArtworkLightbox
      :artwork="activeLightboxArtwork"
      :has-prev="lightboxIndex > 0"
      :has-next="lightboxIndex >= 0 && lightboxIndex < artworks.length - 1"
      @close="closeLightbox"
      @prev="showPrevArtwork"
      @next="showNextArtwork"
      @filter-artist="selectArtistFilter"
    />
  </div>
</template>
