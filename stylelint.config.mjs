// Hlídání stavby CSS (pravidla ~/Vibecoding/Spolecne/jak-stavime-weby.md, pravidlo 20).
// Hlídá, že hodnota je zapsaná jednou v proměnné, ne JAKÁ je. Design neomezuje.
// Instalace v projektu: npm i -D stylelint@18.0.0 postcss-html@2.0.0
// Spuštění: npx stylelint "src/**/*.{css,astro}"
// Starý web, který ještě není převedený: tady zavaznost "warning" (vypíše, build nezastaví), po převodu "error".
const zavaznost = "error";

export default {
	overrides: [{ files: ["**/*.astro", "**/*.html"], customSyntax: "postcss-html" }],
	rules: {
		// mezery jen přes proměnné; 0, 1px (čára) a auto smí. Poloha ozdoby (top, left, inset) je věc návrhu, nehlídá se.
		"declaration-property-value-disallowed-list": [{
			"/^(margin|padding|gap|row-gap|column-gap)(-.+)?$/": ["/(^|[\\s(,])([2-9]|\\d{2,})(\\.\\d+)?px/"],
			"/^(height|min-height)$/": ["/\\b100vh\\b/"],
			"/^(width|min-width|max-width)$/": ["/\\b100vw\\b/"],
			"/^overflow(-x)?$/": ["hidden"],
			"z-index": ["/^\\d{3,}$/"],
			// barva psaná čísly; rgba(var(--ink), .2) smí
			"/^(color|background(-color|-image)?|border(-[a-z]+)*|outline(-color)?|box-shadow|text-shadow|fill|stroke|filter|caret-color|accent-color)$/": ["/(rgba?|hsla?)\\(\\s*\\d/"],
		}, { severity: zavaznost, message: (vl, hod) => `${vl}: ${hod} (pravidla 9, 12, 13, 16 v jak-stavime-weby.md)` }],
		// barvy jen z proměnných; definice proměnných patří do tokeny.css (ten se nehlídá)
		"color-no-hex": [true, { severity: zavaznost }],
		"declaration-no-important": [true, { severity: zavaznost }],
	},
	// definice proměnných a základ smí mít čísla i barvy
	ignoreFiles: ["**/zaklad.css", "**/tokeny.css", "dist/**", "node_modules/**"],
};
