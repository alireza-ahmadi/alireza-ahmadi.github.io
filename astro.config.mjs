import { defineConfig } from 'astro/config';
import tailwindCss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://alireza.es',
  integrations: [sitemap()],
  markdown: {
    remarkRehype: {
      footnoteLabel: 'footnotes',
      footnoteBackLabel: (referenceIndex, rereferenceIndex) => {
        const suffix = rereferenceIndex > 1 ? `-${rereferenceIndex}` : '';
        return `back to reference ${referenceIndex + 1}${suffix}`;
      },
    },
  },
  vite: {
    plugins: [tailwindCss()],
  },
});
