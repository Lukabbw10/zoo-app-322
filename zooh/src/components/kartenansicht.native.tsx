import { useEffect, useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";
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
  const karte = useRef<MapView>(null);
  const [bereit, setBereit] = useState(false);

  useEffect(() => {
    if (bereit && route && route.length >= 2) {
      karte.current?.fitToCoordinates(route, {
        edgePadding: { top: 40, right: 40, bottom: 40, left: 40 },
        animated: false,
      });
    }
  }, [bereit, route]);

  return (
    <View>
      <MapView
        ref={karte}
        accessibilityLabel="Online-Karte Zoo Zürich"
        style={styles.karte}
        onMapReady={() => setBereit(true)}
        initialRegion={{
          latitude: 47.3863,
          longitude: 8.5764,
          latitudeDelta: 0.008,
          longitudeDelta: 0.012,
        }}
      >
        {route && route.length >= 2 ? (
          <Polyline coordinates={route} strokeColor="#1768bd" strokeWidth={5} />
        ) : null}
        {orte.map((ort) => (
          <Marker
            key={ort.name}
            coordinate={ort.standort}
            title={ort.name}
            pinColor="#287A4B"
          />
        ))}
        {standort ? (
          <Marker
            coordinate={standort}
            title="Teststandort"
            pinColor="#1768bd"
          />
        ) : null}
      </MapView>
      <Text style={styles.quelle}>
        Ortsdaten: © OpenStreetMap-Mitwirkende (ODbL)
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  karte: { height: 270, width: "100%" },
  quelle: { fontSize: 12, color: "#555555" },
});
