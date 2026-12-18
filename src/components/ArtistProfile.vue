<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';

const props = defineProps({
  artist: {
    type: Object,
    required: true,
  },
  dark: {
    type: Boolean,
    default: false,
  },
  // Maximal 5 Bilder pro Kuenstler (aus App.vue vorbereitet)
  images: {
    type: Array,
    default: () => [],
  },
    imageFirst: {
    type: Boolean,
    default: false,
  },
  // 0-basiert: 0 -> "02 / KUESTLERPROFIL", 1 -> "03 / ..."
  index: {
    type: Number,
    default: 0,
  },
});

// Seitenverhaeltnis des aktuellen Bildes (fuer die Karussell-Groesse)
const imageRatio = ref(4 / 3);

function onImageLoad(event) {
  const { naturalWidth, naturalHeight } = event.target;
  if (naturalWidth > 0 && naturalHeight > 0) {
    imageRatio.value = naturalWidth / naturalHeight;
  }
}

const activeImageIndex = ref(0);

const hasMultiple = computed(() => props.images.length > 1);
const isTransitioning = ref(false);

function showPrev() {
  if (activeImageIndex.value > 0) {
    activeImageIndex.value -= 1;
  }
}

function showNext() {
  if (activeImageIndex.value < props.images.length - 1) {
    activeImageIndex.value += 1;
  }
}

// Tastatur-Bedienung: Pfeiltasten blattern das Karussell (a11y, wie bei der Lightbox)
function handleKeydown(event) {
  if (event.key === 'ArrowLeft') {
    showPrev();
  } else if (event.key === 'ArrowRight') {
    showNext();
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
});

watch(activeImageIndex, () => {
  window.setTimeout(() => {
    isTransitioning.value = false;
  }, 220);
  });
</script>

<template>
  <section class="profile-section" :class="{ 'profile-section--dark': dark }">
    <div class="container">
      <span class="section-kicker">{{ String(index + 2).padStart(2, '0') }} / KÜNSTLERPROFIL</span>

      <div class="profile-grid" :class="{ 'profile-grid--image-first': imageFirst }">
        <div class="profile-text">
          <h2 class="profile-heading">Über {{ artist.name }}</h2>
          <p v-if="artist.bio" class="profile-bio">{{ artist.bio }}</p>
          <p class="profile-meta">
            <span v-if="artist.city">{{ artist.city }}</span>
            <a
              v-if="artist.instagram"
              :href="`https://instagram.com/${artist.instagram.replace(/^@/, '')}`"
              target="_blank"
              rel="noopener noreferrer"
              class="profile-handle"
            >
              {{ artist.instagram }} ↗
            </a>
          </p>
        </div>

        <!-- Karussell: bis zu 5 Bilder, Pfeil-Navigation + Punkt-Indikatoren -->
        <div v-if="images.length" class="profile-carousel">
          <div class="carousel-stage">
            <img
              :src="images[activeImageIndex].imagePath"
              :alt="`${images[activeImageIndex].title} — ${artist.name}`"
              :style="{ aspectRatio: imageRatio }" @load="onImageLoad"
              class="carousel-img"
            >

            <button
              v-if="hasMultiple"
              type="button"
              class="carousel-arrow carousel-arrow--prev"
              :disabled="activeImageIndex === 0"
              aria-label="Vorheriges Bild"
              @click="showPrev"
            >
              ←
            </button>
            <button
              v-if="hasMultiple"
              type="button"
              class="carousel-arrow carousel-arrow--next"
              :disabled="activeImageIndex === images.length - 1"
              aria-label="Nächstes Bild"
              @click="showNext"
            >
              →
            </button>
            <Transition name="carousel-fade">
              <div v-if="isTransitioning" class="carousel-cover" aria-hidden="true" />
            </Transition>
          </div>

          <div v-if="hasMultiple" class="carousel-dots" role="tablist" aria-label="Bildauswahl">
            <button
              v-for="(image, dotIndex) in images"
              :key="image.id"
              type="button"
              role="tab"
              class="carousel-dot"
              :class="{ 'carousel-dot--active': dotIndex === activeImageIndex }"
              :aria-label="`Bild ${dotIndex + 1} anzeigen`"
              @click="activeImageIndex = dotIndex"
            />
          </div>

          <p class="carousel-caption">
            {{ images[activeImageIndex].title }}
            <span class="carousel-caption__muted">· Beispielillustration</span>
          </p>
        </div>

        <p v-else class="profile-empty">Noch keine Werke hinterlegt.</p>
      </div>
    </div>
  </section>
</template>
