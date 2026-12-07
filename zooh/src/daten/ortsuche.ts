import type { KartenOrt } from "./karte";

function normalisieren(text: string) {
  return text
    .toLowerCase()
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .replace(/\s+/g, " ");
}

function abstand(a: string, b: string) {
  const matrix = Array.from({ length: a.length + 1 }, () =>
    Array<number>(b.length + 1).fill(0),
  );
  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        matrix[i][j] = Math.min(matrix[i][j], matrix[i - 2][j - 2] + 1);
      }
    }
  }
  return matrix[a.length][b.length];
}

function wortAbstand(suche: string, wort: string) {
  if (wort.includes(suche)) return 0;
  const toleranz = suche.length >= 7 ? 2 : suche.length >= 4 ? 1 : 0;
  if (!toleranz) return Infinity;

  let bester = Infinity;
  for (
    let laenge = Math.max(1, suche.length - toleranz);
    laenge <= Math.min(wort.length, suche.length + toleranz);
    laenge++
  ) {
    bester = Math.min(bester, abstand(suche, wort.slice(0, laenge)));
  }
  return bester <= toleranz ? bester : Infinity;
}

function relevanz(ort: KartenOrt, suche: string) {
  let beste = Infinity;
  for (const begriff of [ort.name, ...(ort.suchbegriffe ?? [])]) {
    const text = normalisieren(begriff);
    if (text.includes(suche)) return 0;
    const woerter = text.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    const abstaende = suche.split(" ").map((teil) =>
      Math.min(...woerter.map((wort) => wortAbstand(teil, wort))),
    );
    beste = Math.min(beste, 1 + abstaende.reduce((summe, wert) => summe + wert, 0));
  }
  return beste;
}

export function orteSuchen(orte: KartenOrt[], eingabe: string) {
  const suche = normalisieren(eingabe);
  if (!suche) return orte;
  return orte
    .map((ort, index) => ({ ort, index, relevanz: relevanz(ort, suche) }))
    .filter((eintrag) => Number.isFinite(eintrag.relevanz))
    .sort((a, b) => a.relevanz - b.relevanz || a.index - b.index)
    .map((eintrag) => eintrag.ort);
}
