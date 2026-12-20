<script setup>
import { computed } from 'vue';
import NavBar from '@/components/NavBar.vue';
import CollectiveSection from '@/components/CollectiveSection.vue';
import ArtistProfile from '@/components/ArtistProfile.vue';
import SiteFooter from '@/components/SiteFooter.vue';
import WaveTransition from '@/components/WaveTransition.vue';
import LegalPage from '@/components/LegalPage.vue';
import { usePortfolioContent } from '@/composables/usePortfolioContent';
import { useScrollReveal } from '@/composables/useScrollReveal';
import { useHashRoute } from '@/composables/useHashRoute';

const { artworks, artists, error: contentError } = usePortfolioContent();

useScrollReveal();

const { route } = useHashRoute();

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
      <LegalPage v-if="route === 'impressum' || route === 'datenschutz'" :page="route" />

      <template v-else>
        <CollectiveSection :artists="artists" />

        <WaveTransition from="#336540" to="#e9dfb9" />

        <p v-if="contentError" class="content-error" role="alert">
          Inhalt konnte nicht geladen werden: {{ contentError }}
        </p>

        <template v-for="(profile, index) in artistProfiles" :key="profile.artist.slug">
          <WaveTransition
            :from="(index - 1) % 2 === 1 ? '#336540' : '#e9dfb9'"
            :to="index % 2 === 1 ? '#336540' : '#e9dfb9'"
          />

          <ArtistProfile
            :artist="profile.artist"
            :images="profile.images"
            :index="index"
            :image-first="index % 2 === 1"
            :dark="index % 2 === 1"
          />
        </template>
      </template>
    </main>

    <SiteFooter />
  </div>
</template>
