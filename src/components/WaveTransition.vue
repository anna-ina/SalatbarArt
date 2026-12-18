<script setup>

defineProps({
  from: { type: String, required: true },
  to: { type: String, required: true },
});
</script>

<template>
  <div class="wave-transition" aria-hidden="true">
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" focusable="false">
      <path d="M0,0 L1440,0 L1440,45 C1200,75 960,20 720,50 C480,80 240,30 0,60 Z" :fill="from" />
      <path d="M0,60 C240,30 480,80 720,50 C960,20 1200,75 1440,45 L1440,90 L0,90 Z" :fill="to" />
    </svg>
  </div>
</template>