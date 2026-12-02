// Po buildu: pevná mezera za jednopísmennými předložkami a spojkami (k, s, v, z, o, u, a, i) v textu stránek,
// ať nezůstávají na konci řádku. Taky čísla: „1 000“ a „1 000 Kč“ se nesmí rozlomit (Ondřej 29. 11.). Mění jen text mezi značkami, ne atributy, skripty ani styly.
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";
const N = " ";
const re = /(^|[\s(„>])([ksvzouaiKSVZOUAI])\s+(?=\S)/g;
// tisíce (3 490, 200 000) a číslo s jednotkou (1 000 Kč, 100 km, 3,5 s, 12 hodin)
const tis = /(\d)[ \t]+(?=\d{3}(?!\d))/g;
const jedn = /(\d)[ \t]+(?=(Kč|km|s|h|%|koní|míst|místa|dní|dny|den|dnů|hodin|hodiny|minut|let|měsíců|měsíce)(?![\p{L}\d]))/gu;
// slovo s pomlčkou (Mercedes-AMG) se nesmí rozdělit: za pomlčku spojovač slov U+2060
const pomlcka = /([\p{L}\d])-(?=[\p{L}\d])/gu;
const cisla = (t) => t.replace(tis, "$1" + N).replace(tis, "$1" + N).replace(jedn, "$1" + N).replace(pomlcka, "$1-\u2060");
let n = 0;
const projdi = (d) => readdirSync(d).forEach((f) => {
	const p = join(d, f);
	if (statSync(p).isDirectory()) return projdi(p);
	if (!p.endsWith(".html")) return;
	const html = readFileSync(p, "utf8");
	const out = html.replace(/(<(script|style|textarea)\b[\s\S]*?<\/\2>)|>([^<]+)(?=<)/g, (m, blok, _t, text) =>
		blok ? blok : ">" + cisla(text.replace(re, (_, a, b) => a + b + N)))
		// číslo v <b> a jednotka za ním: <b>9 990</b> Kč
		.replace(/(\d<\/(?:b|strong|span)>)[ \t]+(?=(Kč|km|s|koní|míst|místa|dní|let)(?![\p{L}\d]))/gu, "$1" + N);
	if (out !== html) { writeFileSync(p, out); n++; }
});
projdi("dist");
console.log(`nbsp: upraveno ${n} stránek`);
