import { Platzhalter } from "@/components/platzhalter";
import type { KartenOrt, Standort } from "@/daten/karte";

export function Kartenansicht({
  standort,
  orte,
  route,
}: {
  standort?: Standort;
  orte: KartenOrt[];
  route?: Standort[];
}) {
  return <Platzhalter label="Online-Karte Zoo Zürich" hoehe={270} />;
}
