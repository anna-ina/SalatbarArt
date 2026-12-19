<script setup>
import { onMounted, onUnmounted, watch } from 'vue';

const props = defineProps({
  artwork: {
    type: Object,
    default: null,
  },
  hasPrev: {
    type: Boolean,
    default: false,
  },
  hasNext: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['close', 'prev', 'next']);

function handleKeydown(event) {
  if (!props.artwork) {
    return;
  }
  if (event.key === 'Escape') {
    emit('close');
  } else if (event.key === 'ArrowLeft' && props.hasPrev) {
    emit('prev');
  } else if (event.key === 'ArrowRight' && props.hasNext) {
    emit('next');
  }
}

watch(
  () => props.artwork,
  (value) => {
    document.body.style.overflow = value ? 'hidden' : '';
  },
);

onMounted(() => {
  window.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
  document.body.style.overflow = '';
});
</script>

<template>
  <Teleport to="body">
    <Transition name="lightbox">
      <div
        v-if="artwork"
        class="lightbox"
        role="dialog"
        aria-modal="true"
        :aria-label="`Werkansicht: ${artwork.title}`"
        @click.self="emit('close')"
      >
        <div class="lightbox__panel">
          <button
            type="button"
            class="lightbox__close"
            aria-label="Ansicht schließen"
            @click="emit('close')"
          >
            ✕
          </button>

          <div class="lightbox__stage">
            <img
              :src="artwork.imagePath"
              :alt="`${artwork.title} von ${artwork.artist.name}`"
              class="lightbox__img"
            >
          </div>

          <aside class="lightbox__details">
            <div class="lightbox__top">
              <span class="lightbox__tag">{{ artwork.category.name }}</span>
              <span class="lightbox__year">{{ artwork.year }}</span>
            </div>

            <h2 class="lightbox__title">{{ artwork.title }}</h2>

            <p class="lightbox__artist">
              {{ artwork.artist.name }}
              <span v-if="artwork.artist.instagram" class="lightbox__handle">
                {{ artwork.artist.instagram }}
              </span>
            </p>

            <p class="lightbox__desc">{{ artwork.description }}</p>

            <dl class="lightbox__specs">
              <div>
                <dt>Technik</dt>
                <dd>{{ artwork.medium }}</dd>
              </div>
            </dl>

            <div class="lightbox__footer">
              <div class="lightbox__nav">
                <button
                  type="button"
                  class="nav-arrow"
                  :disabled="!hasPrev"
                  aria-label="Vorheriges Werk"
                  @click="emit('prev')"
                >
                  ←
                </button>
                <button
                  type="button"
                  class="nav-arrow"
                  :disabled="!hasNext"
                  aria-label="Nächstes Werk"
                  @click="emit('next')"
                >
                  →
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
