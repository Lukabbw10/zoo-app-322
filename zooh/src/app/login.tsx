import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { abstand, farben } from "@/theme";
import { useBesuch } from "@/components/besuch";
import { Feld } from "@/components/feld";
import { PrimaerButton } from "@/components/primaer-button";
import { ZurKarteButton } from "@/components/zur-karte-button";

export default function LoginScreen() {
  const { besuch, demoAnmelden } = useBesuch();
  const [email, setEmail] = useState("");
  const gueltig = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const ungueltig = email.length > 0 && !gueltig;
  const fehler = ungueltig
    ? "Bitte eine gültige E-Mail-Adresse eingeben, z. B. name@beispiel.ch."
    : undefined;

  return (
    <ScrollView contentContainerStyle={styles.inhalt}>
      <ZurKarteButton />
      <Text style={styles.text}>
        Die Demo benötigt kein Passwort und erstellt kein Konto. Die
        E-Mail-Adresse bleibt nur bis zum Abmelden oder Neustart in der App.
        {!besuch && " Über «Zur Karte» kannst du als Gast fortfahren."}
      </Text>

      <Feld
        label="E-Mail-Adresse"
        placeholder="name@beispiel.ch"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
        fehler={fehler}
      />

      <PrimaerButton
        titel="Demo-Anmeldung starten"
        deaktiviert={!gueltig}
        onPress={() => {
          demoAnmelden(email.trim());
          if (besuch?.art === "gast") {
            router.dismissTo("/profil");
          } else {
            router.replace("/profil");
          }
        }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: {
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    padding: abstand.m,
    gap: abstand.l,
  },
  text: { fontSize: 16, color: farben.text },
});
