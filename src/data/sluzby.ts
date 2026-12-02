// Ceník z podkladu „podstránka Bodyshift - ceník“. Ceny včetně DPH, akční ceny platí do odvolání.
export type Sluzba = {
	id: string;
	kategorie: "Hubnutí" | "Pleť" | "Tělo";
	nazev: string;
	popis: string;
	cena: string;
	poznamka?: string;
	delka?: string;
};

export const sluzby: Sluzba[] = [
	{ id: "konzultace", kategorie: "Hubnutí", nazev: "Diagnostická konzultace", popis: "Nutriční specialista, analýza složení těla a doporučení na míru.", delka: "45 minut", cena: "200 Kč", poznamka: "akční cena" },
	{ id: "program", kategorie: "Hubnutí", nazev: "Program hubnutí na míru", popis: "Rozbor krve, výživový plán, pravidelné kontroly a podpora. Cena podle délky programu a zvoleného balíčku vyšetření.", cena: "individuálně", poznamka: "domluvíme na konzultaci" },
	{ id: "biolifting", kategorie: "Pleť", nazev: "Biolifting, omlazení pleti", popis: "8 technologií v jednom ošetření.", delka: "90 minut", cena: "2 750 Kč", poznamka: "kompletní ošetření" },
	{ id: "reshape", kategorie: "Tělo", nazev: "Body Reshape, redukce celulitidy", popis: "Lymfatická masáž, vakuové pulzy, bylinná séra a lymfodrenáž.", delka: "90 minut", cena: "1 790 Kč", poznamka: "akční cena" },
	{ id: "masaz", kategorie: "Tělo", nazev: "Hloubková přístrojová masáž", popis: "Vakuová termomasáž a přístrojová lymfodrenáž.", delka: "90 minut", cena: "1 850 Kč", poznamka: "akční cena" },
];

export const sluzba = (id: string) => {
	const s = sluzby.find((x) => x.id === id);
	if (!s) throw new Error(`Služba ${id} v ceníku chybí`);
	return s;
};
