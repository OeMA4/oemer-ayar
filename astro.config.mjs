import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://oemer-ayar.de',
  integrations: [
    sitemap({
      // Impressum und Datenschutz sind noindex
      filter: (page) => !/\/(impressum|datenschutz|legal-notice|privacy)\/$/.test(page),
      i18n: {
        defaultLocale: 'de',
        locales: { de: 'de-DE', en: 'en-US' },
      },
    }),
  ],
});
