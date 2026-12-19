import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import pagefind from 'astro-pagefind';
import { lastModifiedFor, resolveSourceFiles } from './scripts/lastmod.mjs';

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  site: 'https://soundundlicht-stuttgart.de',
  trailingSlash: 'never',
  compressHTML: true,
  build: {
    format: 'file',
  },
  redirects: {
    '/pakete': '/vermietung/pakete',
  },
  image: {
    service: {
      config: {
        webp: { effort: 6 },
        avif: { effort: 4 },
      },
    },
  },
  integrations: [sitemap({
    filter: (page) => !/\/(impressum|thankyou)\/?$/.test(page) && !/\/marketplace\.json$/.test(page),
    serialize(item) {
      const url = new URL(item.url);
      const path = decodeURIComponent(url.pathname);

      let priority = 0.5;
      let changefreq = 'monthly';

      if (path === '/') {
        priority = 1.0;
        changefreq = 'weekly';
      } else if (path.startsWith('/vermietung/') || path === '/vermietung') {
        priority = 0.8;
        changefreq = 'weekly';
      } else if (path === '/ratgeber') {
        priority = 0.7;
        changefreq = 'weekly';
      } else if (path.startsWith('/ratgeber/')) {
        priority = 0.7;
        changefreq = 'monthly';
      } else if (path.match(/^\/[a-zäöüß-]+(\/)?$/)) {
        priority = 0.6;
        changefreq = 'monthly';
      }

      return {
        ...item,
        changefreq,
        lastmod: lastModifiedFor(resolveSourceFiles(path)) || new Date().toISOString(),
        priority,
      };
    }
  }), pagefind()],
});
