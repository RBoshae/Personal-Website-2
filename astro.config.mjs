import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
    site: "https://rboshae.github.io",
    output: "static",
    trailingSlash: "always",

    integrations: [
        sitemap(),
    ],
});