import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import tailwindCss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://alireza.es',
  compressHTML: true,
  integrations: [sitemap()],
  markdown: {
    processor: satteri({
      features: {
        gfm: {
          footnotes: {
            label: 'footnotes',
            backLabel: 'back to reference {reference}',
          },
        },
      },
    }),
  },
  vite: {
    plugins: [tailwindCss()],
  },
});
