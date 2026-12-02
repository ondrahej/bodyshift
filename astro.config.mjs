import { defineConfig } from "astro/config";

// Náhled běží na GitHub Pages v podsložce /bodyshift/. Odkazy proto vždy přes u() z src/data/odkazy.ts.
export default defineConfig({
	site: "https://ondrahej.github.io",
	base: "/bodyshift",
	trailingSlash: "always",
	build: { inlineStylesheets: "always" },
});
