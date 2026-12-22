import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";
import { nbspNumbersPlugin } from "./src/lib/nbsp-numbers.mjs";

export default defineConfig({
  site: "https://canlead.pl",
  markdown: {
    // domyślny parser Markdownu Astro 7 + twarde spacje w kwotach („55 000 zł” nie łamie się na dwie linie)
    processor: satteri({ hastPlugins: [nbspNumbersPlugin] }),
  },
});
