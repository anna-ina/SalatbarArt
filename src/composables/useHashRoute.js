import { ref, onMounted, onUnmounted } from 'vue';

export function useHashRoute() {
  const route = ref(window.location.hash.replace(/^#\/?/, '') || 'home');

  function onHashChange() {
    route.value = window.location.hash.replace(/^#\/?/, '') || 'home';
    window.scrollTo({ top: 0 });
  }

  onMounted(() => window.addEventListener('hashchange', onHashChange));
  onUnmounted(() => window.removeEventListener('hashchange', onHashChange));

  return { route };
}
