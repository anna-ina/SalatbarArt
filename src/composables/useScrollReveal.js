import { onMounted, onUnmounted } from 'vue';

/**
 * Beobachtet alle Elemente mit der Klasse `.reveal` und blendet sie
 * beim Scrollen performant via IntersectionObserver ein.
 */
export function useScrollReveal() {
  let observer = null;

  const observeElements = () => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
      return;
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  };

  onMounted(() => {
    observeElements();
  });

  onUnmounted(() => {
    if (observer) {
      observer.disconnect();
    }
  });

  return { observeElements };
}
