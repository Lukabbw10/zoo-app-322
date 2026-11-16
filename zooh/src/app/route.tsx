import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { abstand, farben } from "@/theme";
import { Kartenansicht } from "@/components/kartenansicht";
import { PrimaerButton } from "@/components/primaer-button";
import { orte, teststandort } from "@/daten/karte";
import { fussrouteLaden } from "@/daten/route";
import type { Fussroute } from "@/daten/route";

export default function RouteScreen() {
  const router = useRouter();
  const { ziel, erinnerung } = useLocalSearchParams<{
    ziel?: string;
    erinnerung?: string;
  }>();
  const zielName = typeof ziel === "string" ? ziel : undefined;
  const zielOrt = orte.find((ort) => ort.name === zielName);
  const [versuch, setVersuch] = useState(0);
  const [ergebnis, setErgebnis] = useState<{
    ziel: string;
    versuch: number;
    route?: Fussroute;
    fehler?: string;
  }>();
  const aktuellesErgebnis =
    ergebnis?.ziel === zielOrt?.name && ergebnis?.versuch === versuch
      ? ergebnis
      : undefined;
  const route = aktuellesErgebnis?.route;
  const fehler = aktuellesErgebnis?.fehler;

  useEffect(() => {
    if (!zielOrt) return;

    let aktiv = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    fussrouteLaden(teststandort, zielOrt.standort, controller.signal)
      .then((route) => {
        if (aktiv) setErgebnis({ ziel: zielOrt.name, versuch, route });
      })
      .catch((grund: unknown) => {
        if (!aktiv) return;
        let meldung: string;
        if (controller.signal.aborted) {
          meldung = "Die Routenberechnung hat zu lange gedauert.";
        } else if (grund instanceof TypeError) {
          meldung =
            "Der Routingdienst ist nicht erreichbar. Prüfe deine Internetverbindung.";
        } else {
          meldung =
            grund instanceof Error
              ? grund.message
              : "Die Route konnte nicht geladen werden.";
        }
        setErgebnis({ ziel: zielOrt.name, versuch, fehler: meldung });
      })
      .finally(() => clearTimeout(timeout));

    return () => {
      aktiv = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [zielOrt, versuch]);

  return (
    <ScrollView contentContainerStyle={styles.inhalt}>
      <Text style={styles.zielText}>
        {zielName ? `Ziel: ${zielName}` : "Navigation"}
      </Text>
      {zielOrt ? (
        <>
          {route ? (
            <>
              <Kartenansicht
                standort={teststandort}
                orte={[zielOrt]}
                route={route.punkte}
              />
              <Text style={styles.text}>
                {Math.round(route.entfernung)} m · ca.{" "}
                {Math.max(1, Math.ceil(route.dauer / 60))} Min. zu Fuss
              </Text>
              <Text style={styles.text}>
                Start: Teststandort im Zoo. Es wird kein echter Standort
                abgefragt.
              </Text>
              <Text style={styles.text}>
                {route.zielAbstand >= 2
                  ? `Die Route endet am nächsten kartierten Fussweg, etwa ${Math.round(route.zielAbstand)} m vom Ziel entfernt.`
                  : "Die Route endet am Ziel auf einem kartierten Fussweg."}{" "}
                Wege und Zugänge können abweichen.
              </Text>
            </>
          ) : fehler ? (
            <>
              <Text style={styles.text} accessibilityLiveRegion="polite">
                {fehler}
              </Text>
              <PrimaerButton
                titel="Erneut versuchen"
                onPress={() => setVersuch((wert) => wert + 1)}
              />
            </>
          ) : (
            <Text style={styles.text} accessibilityLiveRegion="polite">
              Fussweg wird berechnet ...
            </Text>
          )}
          {erinnerung === "aktiv" || erinnerung === "aus" ? (
            <Text style={styles.text}>Erinnerung: {erinnerung}</Text>
          ) : null}
        </>
      ) : (
        <Text style={styles.text}>
          {zielName
            ? "Für dieses Ziel ist noch kein Standort hinterlegt."
            : "Wähle zuerst ein Ziel auf der Karte."}
        </Text>
      )}
      <PrimaerButton titel="Zur Karte" onPress={() => router.replace("/")} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: {
    padding: abstand.m,
    gap: abstand.m,
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
  },
  zielText: { fontSize: 20, fontWeight: "700", color: farben.primaer },
  text: { fontSize: 16, color: farben.text },
});
