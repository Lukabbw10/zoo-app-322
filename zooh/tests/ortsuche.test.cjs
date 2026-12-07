const assert = require("node:assert/strict");
const { test } = require("node:test");
const { orteSuchen } = require("../src/daten/ortsuche.ts");
const { orte } = require("../src/daten/karte.ts");

test("findet Tiernamen trotz Tippfehlern und Buchstabendrehern", () => {
  for (const suche of ["elefnt", "eleafnt", "elefand"]) {
    assert.ok(
      orteSuchen(orte, suche).some((ort) => ort.name === "Kaeng Krachan Elefantenpark"),
      suche,
    );
  }
});

test("berücksichtigt Umlaute, Teilbegriffe und Suchbegriffe", () => {
  assert.ok(orteSuchen(orte, "schildkrote").some((ort) => ort.name === "Masoala Regenwald"));
  assert.ok(orteSuchen(orte, "elef").some((ort) => ort.name === "Kaeng Krachan Elefantenpark"));
  assert.ok(orteSuchen(orte, "pantanal restaurant").some((ort) => ort.name === "Restaurant Pantanal"));
});

test("bevorzugt genaue Treffer und hält kurze oder unpassende Eingaben begrenzt", () => {
  const beispiele = [
    { name: "Tigar", kategorie: "Tiere" },
    { name: "Tiger", kategorie: "Tiere" },
  ];
  assert.equal(orteSuchen(beispiele, "tiger")[0].name, "Tiger");
  assert.deepEqual(orteSuchen(orte, "xyz"), []);
  assert.deepEqual(orteSuchen(orte, " "), orte);
  const tiere = orte.filter((ort) => ort.kategorie === "Tiere");
  assert.ok(orteSuchen(tiere, "elefnt").every((ort) => ort.kategorie === "Tiere"));
});
