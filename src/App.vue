<script setup>
import { computed } from 'vue';
import NavBar from '@/components/NavBar.vue';
import CollectiveSection from '@/components/CollectiveSection.vue';
import ArtistProfile from '@/components/ArtistProfile.vue';
import SiteFooter from '@/components/SiteFooter.vue';
import { usePortfolioContent } from '@/composables/usePortfolioContent';
import { useScrollReveal } from '@/composables/useScrollReveal';

// Statische Content-Quelle (Markdown aus /content/), ersetzt das fruehere PHP-API-Composable.
const { artworks, artists, error: contentError } = usePortfolioContent();

useScrollReveal();

// Pro Kuenstler-Profil: bis zu 5 Bilder des Kuenstlers (Mockup: 02/03 Kuenstlerprofil).
const MAX_CAROUSEL_IMAGES = 5;

const artistProfiles = computed(() =>
  artists.value.map((artist) => ({
    artist,
    images: artworks.value
      .filter((work) => work.artist.slug === artist.slug)
      .slice(0, MAX_CAROUSEL_IMAGES),
  })),
);
</script>

<template>
  <div class="app-shell">
    <NavBar />

    <main>
      <!-- 01 / DAS KOLLEKTIV -->
      <CollectiveSection :artists="artists" />

      <!-- Content-Fehler sichtbar machen statt still zu scheitern -->
      <p v-if="contentError" class="content-error" role="alert">
        Inhalt konnte nicht geladen werden: {{ contentError }}
      </p>

      <!-- 02 / 03 / KUESTLERPROFIL: je Kuenstler ein Karussell (max. 5 Bilder) -->
   <ArtistProfile
        v-for="(profile, index) in artistProfiles"
        :key="profile.artist.slug"
        :artist="profile.artist"
        :images="profile.images"
        :index="index"
        :image-first="index % 2 === 1"
      />
    </main>

    <!-- 04 / KONTAKT (gruener Block mit Wellen oben/unten) -->
    <SiteFooter />
  </div>
</template>
