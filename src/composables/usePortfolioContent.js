import { ref } from 'vue';

/**
 *
 *
 * @param {string} source
 * @param {string} filePath
 * @returns {{ data: Record<string, unknown>, body: string }}
 */
function parseMarkdown(source, filePath) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source);
  if (!match) {
    throw new Error(`Datei "${filePath}" beginnt nicht mit einem "---" Front-Matter-Block.`);
  }

  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const trimmed = line.trim();
    if (trimmed === '' || trimmed.startsWith('#')) {
      continue;
    }

    const separatorIndex = trimmed.indexOf(':');
    if (separatorIndex === -1) {
      throw new Error(`Ungültige Front-Matter-Zeile in "${filePath}": "${trimmed}"`);
    }

    const key = trimmed.slice(0, separatorIndex).trim();
    const rawValue = trimmed.slice(separatorIndex + 1).trim().replace(/^['"]|['"]$/g, '');

    data[key] = /^\d+$/.test(rawValue) ? Number(rawValue) : rawValue;
  }

  return { data, body: source.slice(match[0].length).trim() };
}

export function usePortfolioContent() {
  const files = import.meta.glob('../../content/**/*.md', {
    eager: true,
    query: '?raw',
    import: 'default',
  });

  const artworks = ref([]);
  const artists = ref([]);
  const categories = ref([]);
  const isLoading = ref(false);
  const error = ref(null);

  function load() {
    error.value = null;

    try {
      const categoriesFile = files['../../content/categories.md'];
      if (typeof categoriesFile !== 'string') {
        throw new Error('content/categories.md fehlt oder wurde nicht gefunden.');
      }
      const categoryLines = categoriesFile
        .split(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/m)[1]
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line !== '' && !line.startsWith('#'))
        .map((line) => {
          const [slug, name] = line.split('|').map((part) => part.trim());
          return { slug, name };
        });
      categories.value = categoryLines;

      artists.value = Object.entries(files)
        .filter(([path]) => path.includes('/artists/'))
        .map(([path, source]) => {
          const slug = path.split('/').pop().replace(/\.md$/, '');
          const { data, body } = parseMarkdown(source, path);
          return {
            slug,
            name: String(data.name ?? slug),
            role: String(data.role ?? ''),
            instagram: String(data.instagram ?? ''),
            city: String(data.city ?? ''),
            bio: body,
            artworkCount: 0,
          };
        })
        const ARTIST_ORDER = ['Salatbar Art', 'Moe', 'Ananas'];
        artists.value = artists.value
          .sort((a, b) => ARTIST_ORDER.indexOf(a.name) - ARTIST_ORDER.indexOf(b.name));

      const knownArtists = new Map(artists.value.map((artist) => [artist.slug, artist]));
      const knownCategories = new Set(categories.value.map((category) => category.slug));
      const basePath = import.meta.env.BASE_URL; // z. B. '/salatbarart/' bei GitHub Pages

      artworks.value = Object.entries(files)
        .filter(([path]) => path.includes('/artworks/'))
        .map(([path, source]) => {
          const slug = path.split('/').pop().replace(/\.md$/, '');
          const { data, body } = parseMarkdown(source, path);

          const artistSlug = String(data.artist ?? '');
          const categorySlug = String(data.category ?? '');
          const artist = knownArtists.get(artistSlug);
          const category = categories.value.find((entry) => entry.slug === categorySlug);

          if (!artist) {
            throw new Error(`Werk "${slug}": Unbekannte Künstler:in "${artistSlug}" (content/artists/${artistSlug}.md fehlt?).`);
          }
          if (!knownCategories.has(categorySlug)) {
            throw new Error(`Werk "${slug}": Unbekannte Kategorie "${categorySlug}" (in content/categories.md eintragen?).`);
          }

          artist.artworkCount += 1;

          const imagePath = `${basePath}${String(data.image ?? '').replace(/^\//, '')}`;

          return {
            id: slug,
            title: String(data.title ?? slug),
            slug,
            description: body,
            medium: String(data.medium ?? ''),
            dimensions: String(data.dimensions ?? ''),
            year: Number(data.year ?? new Date().getFullYear()),
            imagePath,
            thumbnailPath: imagePath,
            artist: { name: artist.name, slug: artist.slug, instagram: artist.instagram },
            category: { name: category.name, slug: category.slug },
            order: Number(data.order ?? 100),
          };
        })
        .sort((a, b) => a.order - b.order);
    } catch (loadError) {
      console.error('[usePortfolioContent]', loadError);
      error.value = loadError instanceof Error ? loadError.message : 'Unbekannter Content-Fehler.';
    }
  }

  load();

  return { artworks, artists, categories, isLoading, error };
}
