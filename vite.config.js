/**
 * Vite-Konfiguration für den statischen Betrieb (GitHub Pages, kein PHP/Proxy mehr).
 * Wichtig für GitHub Pages Project Pages (https://USER.github.io/REPO/):
 * - base MUSS auf '/REPO/' gesetzt sein, sonst 404 auf alle Assets.
 * - Mit eigener Domain (Custom Domain) base wieder auf '/' stellen.
 */
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig(({ command }) => ({
  plugins: [vue()],
  // Alias '@' -> src/ (wie im Originalprojekt, damit '@/components/...' funktioniert)
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // Dev-Server läuft auf '/', Pages Build unter '/salatbarart/'
  base: command === 'build' ? '/SalatbarArtWeb/' : '/',
  build: {
    // Klar getrennter Build-Output (vorher public/dist -> jetzt dist)
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
  },
  server: {
    port: 5173,
    strictPort: true,
  },
}));
