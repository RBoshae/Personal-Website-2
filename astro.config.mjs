import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
    site: "https://rboshae.github.io",
    output: "static",
    trailingSlash: "always",

    integrations: [
        sitemap({
            // Keep legacy redirect pages out of search results.
            filter: (url) => !/^\/\d{4}-\d{2}-\d{2}-/.test(new URL(url).pathname),
        }),
    ],
});