import type { Standort } from "./karte";

export type Fussroute = {
  punkte: Standort[];
  entfernung: number;
  dauer: number;
  zielAbstand: number;
};

export async function fussrouteLaden(
  start: Standort,
  ziel: Standort,
  signal: AbortSignal,
): Promise<Fussroute> {
  const koordinaten = `${start.longitude},${start.latitude};${ziel.longitude},${ziel.latitude}`;
  const antwort = await fetch(
    `https://routing.openstreetmap.de/routed-foot/route/v1/driving/${koordinaten}?overview=full&geometries=geojson&steps=false`,
    { signal },
  );
  if (!antwort.ok) throw new Error("Der Routingdienst ist nicht erreichbar.");

  const daten = await antwort.json();
  const route = daten.routes?.[0];
  const startAbstand = daten.waypoints?.[0]?.distance;
  const zielAbstand = daten.waypoints?.[1]?.distance;
  if (
    daten.code !== "Ok" ||
    !Array.isArray(route?.geometry?.coordinates) ||
    route.geometry.coordinates.length < 2 ||
    !Number.isFinite(route.distance) ||
    !Number.isFinite(route.duration) ||
    !Number.isFinite(startAbstand) ||
    !Number.isFinite(zielAbstand)
  ) {
    throw new Error("Für dieses Ziel wurde kein Fussweg gefunden.");
  }
  if (startAbstand > 50 || zielAbstand > 50) {
    throw new Error(
      "Start oder Ziel liegen zu weit von einem kartierten Fussweg entfernt.",
    );
  }

  const punkte = route.geometry.coordinates.map((punkt: number[]) => ({
    latitude: punkt[1],
    longitude: punkt[0],
  }));
  if (
    punkte.some(
      (punkt: Standort) =>
        !Number.isFinite(punkt.latitude) || !Number.isFinite(punkt.longitude),
    )
  ) {
    throw new Error("Die Wegdaten sind ungültig.");
  }
  return {
    punkte,
    entfernung: route.distance,
    dauer: route.duration,
    zielAbstand,
  };
}
