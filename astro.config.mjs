// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import preact from "@astrojs/preact";
import sitemap from "@astrojs/sitemap"
import icon from "astro-icon";
import { toString } from 'mdast-util-to-string';
import getReadingTime from 'reading-time';

export function remarkReadingTime() {
  return function (/** @type {import('mdast').Root} */ tree, /** @type {any} */ { data }) {
    const textOnPage = toString(tree);
    const readingTime = getReadingTime(textOnPage);
    // readingTime.minutes will give us the number of minutes
    data.astro.frontmatter.readingTime = Math.ceil(readingTime.minutes);
  };
}

// https://astro.build/config
export default defineConfig({
  site: "https://medalcode.vercel.app",
  integrations: [preact(), icon({ iconDir: "src/shared/icons" }), sitemap()],

  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    remarkPlugins: [remarkReadingTime],
    shikiConfig: {
      theme: 'github-dark'
    },
  },
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: {
      prefixDefaultLocale: true
    }
  }
});