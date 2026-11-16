import { Pressable, StyleSheet, Text } from "react-native";
import { abstand, farben } from "@/theme";

type Props = { titel: string; onPress: () => void; deaktiviert?: boolean };

export function PrimaerButton(props: Props) {
  const { titel, onPress, deaktiviert = false } = props;
  return (
    <Pressable
      onPress={onPress}
      disabled={deaktiviert}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        deaktiviert ? styles.aus : null,
        pressed && !deaktiviert ? styles.gedrueckt : null,
      ]}
    >
      <Text style={styles.text}>{titel}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: farben.primaer,
    paddingHorizontal: abstand.m,
    paddingVertical: 12,
    minHeight: 48,
    justifyContent: "center",
    borderRadius: 4,
  },
  gedrueckt: { opacity: 0.8 },
  aus: { backgroundColor: farben.rahmen },
  text: {
    color: farben.primaerText,
    fontSize: 16,
    textAlign: "center",
    fontWeight: "600",
  },
});
