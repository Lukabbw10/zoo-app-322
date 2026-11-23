import { Stack } from "expo-router";
import { BesuchProvider, useBesuch } from "@/components/besuch";
import { ErinnerungenProvider } from "@/components/erinnerungen";

export const unstable_settings = { anchor: "index" };

export default function RootLayout() {
  return (
    <BesuchProvider>
      <ErinnerungenProvider>
        <AppStack />
      </ErinnerungenProvider>
    </BesuchProvider>
  );
}

function AppStack() {
  const { besuch } = useBesuch();

  return (
    <Stack>
      <Stack.Protected guard={besuch === null} redirectTo="/">
        <Stack.Screen name="willkommen" options={{ title: "Willkommen" }} />
      </Stack.Protected>
      <Stack.Screen name="login" options={{ title: "Demo-Anmeldung" }} />
      <Stack.Protected guard={besuch !== null} redirectTo="/willkommen">
        <Stack.Screen
          name="index"
          options={{ title: "Karte", headerShown: false }}
        />
        <Stack.Screen
          name="karte"
          options={{ title: "Karte", headerShown: false }}
        />
        <Stack.Screen
          name="events"
          options={{ title: "Events & Fütterungen", headerShown: false }}
        />
        <Stack.Screen name="route" options={{ title: "Navigation" }} />
        <Stack.Screen name="profil" options={{ title: "Profil" }} />
        <Stack.Screen name="tickets" options={{ title: "Eintrittstickets" }} />
        <Stack.Screen name="warenkorb" options={{ title: "Warenkorb" }} />
        <Stack.Screen name="zahlung" options={{ title: "Zahlung" }} />
        <Stack.Screen name="bestaetigung" options={{ title: "Bestätigung" }} />
      </Stack.Protected>
    </Stack>
  );
}
