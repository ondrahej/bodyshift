import { defineConfig } from "astro/config";

// Náhled běží na Cloudflare Pages v kořeni (CIL=cloudflare) a na GitHub Pages v podsložce /bodyshift/.
// Odkazy proto vždy přes u() z src/data/odkazy.ts.
const cloudflare = process.env.CIL === "cloudflare";
export default defineConfig({
	site: cloudflare ? "https://bodyshift-navrh.pages.dev" : "https://ondrahej.github.io",
	base: cloudflare ? "/" : "/bodyshift",
	trailingSlash: "always",
	build: { inlineStylesheets: "always" },
});
