// Wtyczka do Markdownu (parser Sätteri w Astro 7): twarde spacje w liczbach i kwotach,
// np. „1 000 000 zł”, „55 000 zł”, „1 mln zł”. Zmienia tylko sposób łamania wierszy w przeglądarce —
// tekst artykułów (pliki .md) zostaje bez zmian, a na ekranie wygląda identycznie.
// Dzięki temu kwoty nie rozpadają się na dwie linie, np. w wąskich kolumnach tabel.
const NBSP = "\u00A0";

// spacja między grupami cyfr (1 000 000) oraz między liczbą a jednostką (55 000 zł, 1 mln, 190 tys.)
const THOUSANDS = /(\d) (?=\d{3}(?!\d))/g;
const UNIT = /(\d) (?=(zł|%|mln|tys\.|mld|m²|ha)(?![\p{L}\d]))/gu;
// „1 mln zł”, „190 tys. zł” — także spacja między skrótem a walutą
const UNIT_CURRENCY = /(mln|tys\.|mld) (?=zł(?![\p{L}\d]))/gu;

export function withNbsp(text) {
  return text.replace(THOUSANDS, `$1${NBSP}`).replace(UNIT, `$1${NBSP}`).replace(UNIT_CURRENCY, `$1${NBSP}`);
}

/** wtyczka hast dla `satteri({ hastPlugins: [...] })` */
export const nbspNumbersPlugin = {
  name: "nbsp-numbers",
  text(node) {
    const value = withNbsp(node.value);
    if (value !== node.value) return { ...node, value };
  },
};
