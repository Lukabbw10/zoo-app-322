const assert = require("node:assert/strict");
const { test } = require("node:test");
const { orte, orteNachStandort } = require("../src/daten/karte.ts");

const park = "Kaeng Krachan Elefantenpark";
const fuetterung = "Elefanten-Fütterung (Beispiel)";

test("zeigt Elefantenpark und Fütterung unter Alle am selben Kartenpunkt", () => {
  const punkte = orteNachStandort(orte);
  const elefantenpunkt = punkte.find(({ namen }) => namen.includes(park));
  assert.deepEqual(elefantenpunkt?.namen, [park, fuetterung]);
  assert.ok(punkte.some(({ namen }) => namen.includes("WC beim Elefantenpark")));
});

test("zeigt bei Events nur die Fütterung am Kartenpunkt", () => {
  const punkte = orteNachStandort(orte.filter((ort) => ort.kategorie === "Events"));
  assert.deepEqual(punkte.map(({ namen }) => namen), [[fuetterung]]);
});
