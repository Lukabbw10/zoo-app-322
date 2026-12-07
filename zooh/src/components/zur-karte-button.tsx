import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";
import { useBesuch } from "@/components/besuch";
import { abstand, farben } from "@/theme";

export function ZurKarteButton() {
  const router = useRouter();
  const { besuch, alsGastWeiter } = useBesuch();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Zur Karte"
      accessibilityHint={besuch ? undefined : "Öffnet die Karte als Gast."}
      onPress={() => {
        if (!besuch) alsGastWeiter();
        router.dismissTo("/");
      }}
      style={({ pressed }) => [styles.button, pressed && styles.gedrueckt]}
    >
      <Ionicons name="arrow-back-outline" size={20} color={farben.primaer} />
      <Text style={styles.text}>Zur Karte</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: abstand.s,
    minHeight: 44,
    paddingHorizontal: abstand.s,
  },
  text: { fontSize: 16, fontWeight: "600", color: farben.primaer },
  gedrueckt: { opacity: 0.7 },
});
