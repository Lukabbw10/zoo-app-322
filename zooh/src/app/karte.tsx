import { Link, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feld } from "@/components/feld";
import { Kartenansicht } from "@/components/kartenansicht";
import { Navigation } from "@/components/navigation";
import { PrimaerButton } from "@/components/primaer-button";
import { eventBeginn, naechstesEvent } from "@/daten/programm";
import { orte, teststandort } from "@/daten/karte";
import type { Standort } from "@/daten/karte";
import { abstand, farben } from "@/theme";

const kategorien = ["Alle", "Tiere", "Events", "Gastro", "WC"] as const;

export default function KarteScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [suche, setSuche] = useState("");
  const [standort, setStandort] = useState<Standort>();
  const [jetzt, setJetzt] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setJetzt(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);
  const naechstes = naechstesEvent(jetzt);
  const [kategorie, setKategorie] =
    useState<(typeof kategorien)[number]>("Alle");
  const treffer = useMemo(
    () =>
      orte.filter(
        (ort) =>
          (kategorie === "Alle" || ort.kategorie === kategorie) &&
          [ort.name, ...(ort.suchbegriffe ?? [])].some((begriff) =>
            begriff
              .toLocaleLowerCase()
              .includes(suche.trim().toLocaleLowerCase()),
          ),
      ),
    [kategorie, suche],
  );

  return (
    <View style={styles.seite}>
      <ScrollView
        contentContainerStyle={[
          styles.inhalt,
          { paddingTop: Math.max(insets.top, abstand.m) },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.kopf}>
          <Text style={styles.titel}>Zoo Zürich</Text>
          <Text style={styles.hinweis}>Karte & Besuchsplanung</Text>
        </View>
        <Feld
          label="Ort suchen"
          placeholder="Tier, Event oder WC"
          value={suche}
          onChangeText={setSuche}
        />
        <View style={styles.filter}>
          {kategorien.map((eintrag) => (
            <Pressable
              key={eintrag}
              accessibilityRole="button"
              accessibilityState={{ selected: kategorie === eintrag }}
              onPress={() => setKategorie(eintrag)}
              style={({ pressed }) => [
                styles.filterKnopf,
                kategorie === eintrag && styles.gewaehlt,
                pressed && styles.gedrueckt,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  kategorie === eintrag && styles.filterTextAktiv,
                ]}
              >
                {eintrag}
              </Text>
            </Pressable>
          ))}
        </View>
        <Kartenansicht standort={standort} orte={treffer} />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Teststandort anzeigen"
          onPress={() => setStandort(teststandort)}
          style={styles.standortKnopf}
        >
          <Ionicons name="locate-outline" size={20} color={farben.primaer} />
          <Text style={styles.aktion}>Teststandort anzeigen</Text>
        </Pressable>
        <View style={styles.event}>
          <Text style={styles.untertitel}>Nächstes Event</Text>
          {naechstes ? (
            <>
              <Text style={styles.text}>
                {naechstes.zeit} - {naechstes.titel}
              </Text>
              <Text style={styles.hinweis}>
                In {Math.ceil((eventBeginn(naechstes, jetzt) - jetzt) / 60000)}{" "}
                Min. · Beispielprogramm
              </Text>
              <PrimaerButton
                titel="Route starten"
                onPress={() =>
                  router.push({
                    pathname: "/route",
                    params: { ziel: naechstes.ziel },
                  })
                }
              />
            </>
          ) : (
            <Text style={styles.text}>
              Heute keine weiteren Beispiel-Events.
            </Text>
          )}
        </View>
        <Text style={styles.untertitel}>Orte</Text>
        {treffer.length === 0 ? (
          <Text style={styles.text}>Keine Orte gefunden.</Text>
        ) : null}
        {treffer.map((ort) => (
          <Pressable
            key={ort.name}
            accessibilityRole="button"
            accessibilityLabel={`Route starten: ${ort.name}`}
            onPress={() =>
              router.push({ pathname: "/route", params: { ziel: ort.name } })
            }
            style={({ pressed }) => [styles.ort, pressed && styles.gedrueckt]}
          >
            <View style={styles.ortText}>
              <Text style={styles.text}>{ort.name}</Text>
              <Text style={styles.hinweis}>{ort.kategorie}</Text>
            </View>
            <Ionicons
              name="arrow-forward-outline"
              size={20}
              color={farben.primaer}
            />
          </Pressable>
        ))}
        <Link href="/events" style={styles.link}>
          Alle Events und Fütterungen
        </Link>
      </ScrollView>
      <Navigation aktiv="karte" />
    </View>
  );
}

const styles = StyleSheet.create({
  seite: { flex: 1, backgroundColor: farben.hintergrund },
  inhalt: {
    padding: abstand.m,
    gap: abstand.m,
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
  },
  kopf: { gap: 4, paddingVertical: abstand.s },
  titel: { fontSize: 28, fontWeight: "700", color: farben.text },
  untertitel: { fontSize: 18, fontWeight: "600", color: farben.text },
  text: { fontSize: 16, lineHeight: 23, color: farben.text },
  hinweis: { fontSize: 14, lineHeight: 20, color: farben.textSekundaer },
  event: {
    paddingVertical: abstand.l,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: farben.rahmen,
    gap: abstand.s,
  },
  filter: {
    flexDirection: "row",
    backgroundColor: farben.flaeche,
    padding: 3,
    borderRadius: 4,
  },
  filterKnopf: {
    flex: 1,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 3,
  },
  filterText: { fontSize: 14, color: farben.textSekundaer },
  filterTextAktiv: { color: farben.primaerText, fontWeight: "600" },
  gewaehlt: { backgroundColor: farben.primaer },
  gedrueckt: { opacity: 0.7 },
  ort: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: farben.rahmen,
    flexDirection: "row",
    alignItems: "center",
    gap: abstand.m,
  },
  ortText: { flex: 1, gap: 4 },
  aktion: { fontSize: 14, color: farben.primaer },
  standortKnopf: {
    flexDirection: "row",
    alignItems: "center",
    gap: abstand.s,
    minHeight: 44,
  },
  link: { fontSize: 16, color: farben.primaer, paddingVertical: abstand.s },
});
