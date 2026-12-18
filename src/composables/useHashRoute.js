import { ref, onMounted, onUnmounted } from 'vue';

/**
 * Mini-Hash-Router fuer eine rein statische Seite (kein vue-router noetig).
 * Lesbar aus der URL: #/impressum oder #/datenschutz — alles andere ist die Startseite.
 */
export function useHashRoute() {
  const route = ref(window.location.hash.replace(/^#\/?/, '') || 'home');

  function onHashChange() {
    route.value = window.location.hash.replace(/^#\/?/, '') || 'home';
    // Beim Seitenwechsel zum Seitenanfang springen
    window.scrollTo({ top: 0 });
  }

  onMounted(() => window.addEventListener('hashchange', onHashChange));
  onUnmounted(() => window.removeEventListener('hashchange', onHashChange));

  return { route };
}
