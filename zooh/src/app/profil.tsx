import { router } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useBesuch } from "@/components/besuch";
import { Navigation } from "@/components/navigation";
import { PrimaerButton } from "@/components/primaer-button";
import { ZurKarteButton } from "@/components/zur-karte-button";
import { abstand, farben } from "@/theme";

export default function ProfilScreen() {
  const { besuch, abmelden } = useBesuch();

  return (
    <View style={styles.seite}>
      <ScrollView contentContainerStyle={styles.inhalt}>
        <ZurKarteButton />
        {besuch?.art === "demo" ? (
          <>
            <Text accessibilityRole="header" style={styles.titel}>
              Demo-Profil
            </Text>
            <Text style={styles.text}>E-Mail-Adresse: {besuch.email}</Text>
            <PrimaerButton titel="Abmelden" onPress={abmelden} />
          </>
        ) : (
          <>
            <Text accessibilityRole="header" style={styles.titel}>
              Gastprofil
            </Text>
            <Text style={styles.text}>Du nutzt Zooh! ohne Konto.</Text>
            <PrimaerButton
              titel="Anmelden"
              onPress={() => router.push("/login")}
            />
          </>
        )}
      </ScrollView>
      <Navigation aktiv="profil" />
    </View>
  );
}

const styles = StyleSheet.create({
  seite: { flex: 1, backgroundColor: farben.hintergrund },
  inhalt: {
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    padding: abstand.m,
    gap: abstand.l,
  },
  titel: { fontSize: 24, fontWeight: "700", color: farben.text },
  text: { fontSize: 16, color: farben.text },
});
