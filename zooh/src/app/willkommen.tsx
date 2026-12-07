import { router } from "expo-router";
import { ScrollView, StyleSheet, Text } from "react-native";
import { useBesuch } from "@/components/besuch";
import { PrimaerButton } from "@/components/primaer-button";
import { abstand, farben } from "@/theme";

export default function WillkommenScreen() {
  const { alsGastWeiter } = useBesuch();

  return (
    <ScrollView contentContainerStyle={styles.inhalt}>
      <Text accessibilityRole="header" style={styles.titel}>
        Willkommen bei Zooh!
      </Text>
      <Text style={styles.text}>
        Entdecke die Karte und die Events als Gast oder melde dich für ein
        Demo-Profil an.
      </Text>
      <PrimaerButton titel="Als Gast zur Karte" onPress={alsGastWeiter} />
      <PrimaerButton titel="Anmelden" onPress={() => router.push("/login")} />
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
  titel: { fontSize: 24, fontWeight: "700", color: farben.text },
  text: { fontSize: 16, color: farben.text },
});
