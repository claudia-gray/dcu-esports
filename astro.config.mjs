// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
    site: 'https://example.com',  // TODO: update
    integrations: [mdx(), sitemap()],
    fonts: [
        {
            provider: fontProviders.google(),
            name: 'BBH Hegarty',
            cssVariable: '--font-bbh-hegarty',
            fallbacks: ['sans-serif'],
        },
        {
            provider: fontProviders.google(),
            name: 'Radio Canada Big',
            cssVariable: '--font-radio-canada-big',
            fallbacks: ['sans-serif'],
        },
    ],
    vite: {
        plugins: [tailwindcss()],
    },
});
