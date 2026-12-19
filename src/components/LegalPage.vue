<script setup>
import { computed } from 'vue';
import { IMPRESSUM, DATENSCHUTZ } from '@/data/legal';

const props = defineProps({
  page: {
    type: String,
    required: true,
  },
});

const content = computed(() =>
  props.page === 'datenschutz' ? DATENSCHUTZ : IMPRESSUM,
  );
</script>

<template>
  <section class="legal-section">
    <div class="container legal-page">
      <a href="#/" class="legal-back">← Zurueck zur Startseite</a>

      <h1 class="legal-heading">{{ content.title }}</h1>

      <div v-for="block in content.blocks" :key="block.heading" class="legal-block">
        <h2 class="legal-block__heading">{{ block.heading }}</h2>
        <p v-for="(line, i) in block.lines" :key="i" class="legal-block__line">{{ line }}</p>
      </div>


      <nav class="legal-switch" aria-label="Weitere Rechtstexte">
        <a v-if="page === 'impressum'" href="#/datenschutz" class="legal-switch__link">
          Zum Datenschutz →
        </a>
        <a v-else href="#/impressum" class="legal-switch__link">
          Zum Impressum →
        </a>
      </nav>
    </div>
  </section>
</template>
