// Všechny vnitřní odkazy přes u(), protože náhled běží v podsložce (base v astro.config.mjs).
const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const u = (cesta: string) => `${base}${cesta}`;

export const menu = [
	{ nazev: "Hubnutí", href: "/hubnuti/" },
	{ nazev: "Omlazení pleti", href: "/plet/" },
	{ nazev: "Ceník", href: "/cenik/" },
	{ nazev: "Kontakt", href: "/#kontakt" },
];
