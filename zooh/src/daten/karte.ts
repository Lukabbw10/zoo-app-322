export type Standort = { latitude: number; longitude: number };
export type KartenOrt = {
  name: string;
  kategorie: "Tiere" | "Events" | "Gastro" | "WC";
  standort: Standort;
  suchbegriffe?: string[];
};

export const teststandort: Standort = {
  latitude: 47.384634,
  longitude: 8.573807,
};

export const orte: KartenOrt[] = [
  {
    name: "Kaeng Krachan Elefantenpark",
    kategorie: "Tiere",
    standort: { latitude: 47.3881548, longitude: 8.5769436 },
    suchbegriffe: ["Elefant", "Elefanten-Gehege"],
  },
  {
    name: "Lewa Savanne",
    kategorie: "Tiere",
    standort: { latitude: 47.3881035, longitude: 8.5784382 },
    suchbegriffe: ["Giraffen", "Zebras", "Nashörner", "Nashorn", "Erdmännchen"],
  },
  {
    name: "Masoala Regenwald",
    kategorie: "Tiere",
    standort: { latitude: 47.3843675, longitude: 8.5774779 },
    suchbegriffe: ["Roter Vari", "Schildkröte", "Chamäleon"],
  },
  {
    name: "Panthera",
    kategorie: "Tiere",
    standort: { latitude: 47.3872488, longitude: 8.5730531 },
    suchbegriffe: ["Löwen", "Tiger", "Schneeleopard", "Raubtier"],
  },
  {
    name: "Elefanten-Fütterung (Beispiel)",
    kategorie: "Events",
    standort: { latitude: 47.3881548, longitude: 8.5769436 },
  },
  {
    name: "Restaurant Masoala",
    kategorie: "Gastro",
    standort: { latitude: 47.3843369, longitude: 8.5779392 },
  },
  {
    name: "Restaurant Pantanal",
    kategorie: "Gastro",
    standort: { latitude: 47.3843493, longitude: 8.5739787 },
  },
  {
    name: "WC beim Elefantenpark",
    kategorie: "WC",
    standort: { latitude: 47.3882674, longitude: 8.5769109 },
  },
  {
    name: "WC beim Restaurant Pantanal",
    kategorie: "WC",
    standort: { latitude: 47.3843389, longitude: 8.5740902 },
  },
];

export function orteNachStandort(orte: KartenOrt[]) {
  const punkte = new Map<
    string,
    { schluessel: string; standort: Standort; namen: string[] }
  >();

  for (const { standort, name } of orte) {
    const schluessel = `${standort.latitude},${standort.longitude}`;
    const punkt = punkte.get(schluessel);
    if (punkt) {
      punkt.namen.push(name);
    } else {
      punkte.set(schluessel, { schluessel, standort, namen: [name] });
    }
  }

  return [...punkte.values()];
}

export function kartenPosition(standort: Standort) {
  const breite = ((standort.longitude + 180) / 360) * 2 ** 15;
  const bogen = (standort.latitude * Math.PI) / 180;
  const hoehe = ((1 - Math.asinh(Math.tan(bogen)) / Math.PI) / 2) * 2 ** 15;
  return {
    links: ((breite - 17163) / 3) * 100,
    oben: ((hoehe - 11473) / 2) * 100,
  };
}

export function istImKartenausschnitt(standort: Standort) {
  const position = kartenPosition(standort);
  return (
    position.links >= 0 &&
    position.links <= 100 &&
    position.oben >= 0 &&
    position.oben <= 100
  );
}
