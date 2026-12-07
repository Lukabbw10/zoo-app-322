import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { abstand, farben } from "@/theme";
import { useErinnerungen } from "@/components/erinnerungen";
import { Navigation } from "@/components/navigation";
import { PrimaerButton } from "@/components/primaer-button";
import { ZurKarteButton } from "@/components/zur-karte-button";
import { eventBeginn, programm } from "@/daten/programm";

export default function EventsScreen() {
  const router = useRouter();
  const { aktiv, ausstehend, umstellen } = useErinnerungen();
  const [jetzt, setJetzt] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setJetzt(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <View style={styles.seite}>
      <ScrollView contentContainerStyle={styles.inhalt}>
        <ZurKarteButton />
        <Text style={styles.titel}>Events & Fütterungen</Text>
        <Text style={styles.hinweis}>
          Beispielprogramm · Erinnerung 15 Minuten vor Beginn
        </Text>
        {Platform.OS === "web" ? (
          <Text style={styles.hinweis}>
            Im Browser funktioniert die Erinnerung, solange die Seite geöffnet
            ist.
          </Text>
        ) : null}
        {programm.map((event) => {
          const istAktiv = Boolean(aktiv[event.id]);
          const vorbei = eventBeginn(event, jetzt) <= jetzt;
          return (
            <View style={styles.card} key={event.id}>
              <Text style={styles.zeit}>{event.zeit} Uhr</Text>
              <Text style={styles.cardTitel}>{event.titel}</Text>
              <Text style={styles.text}>{event.ziel}</Text>
              <View style={styles.zeile}>
                <Text style={styles.erinnerungText}>
                  {vorbei && !istAktiv
                    ? "Heute bereits begonnen"
                    : `Erinnerung ${istAktiv ? "aktiv" : "aus"}`}
                </Text>
                <Switch
                  accessibilityLabel={`Erinnerung für ${event.titel}`}
                  disabled={Boolean(ausstehend) || (vorbei && !istAktiv)}
                  value={istAktiv}
                  onValueChange={(wert) => void umstellen(event, wert)}
                />
              </View>
              <PrimaerButton
                titel="Route starten"
                onPress={() =>
                  router.push({
                    pathname: "/route",
                    params: {
                      ziel: event.ziel,
                      erinnerung: istAktiv ? "aktiv" : "aus",
                    },
                  })
                }
              />
            </View>
          );
        })}
      </ScrollView>
      <Navigation aktiv="events" />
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
  titel: {
    fontSize: 26,
    fontWeight: "700",
    color: farben.text,
    paddingTop: abstand.s,
  },
  text: { fontSize: 16, lineHeight: 23, color: farben.textSekundaer },
  hinweis: { fontSize: 14, lineHeight: 20, color: farben.textSekundaer },
  zeit: { fontSize: 14, fontWeight: "600", color: farben.primaer },
  erinnerungText: { flex: 1, fontSize: 14, lineHeight: 20, color: farben.text },
  zeile: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: abstand.m,
    minHeight: 48,
  },
  card: {
    borderTopWidth: 1,
    borderColor: farben.rahmen,
    paddingVertical: abstand.l,
    gap: abstand.s,
  },
  cardTitel: {
    fontSize: 18,
    lineHeight: 25,
    fontWeight: "600",
    color: farben.text,
  },
});
