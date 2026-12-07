import "leaflet/dist/leaflet.css";
import { createElement, useEffect, useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import type { Map as LeafletMap } from "leaflet";
import { orteNachStandort } from "@/daten/karte";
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
  const element = useRef<HTMLDivElement>(null);
  const aktiveKarte = useRef<LeafletMap | null>(null);
  const [karte, setKarte] = useState<{
    instanz: LeafletMap;
    leaflet: typeof import("leaflet");
  } | null>(null);
  const [fehler, setFehler] = useState(false);

  useEffect(() => {
    let aktiv = true;
    let instanz: LeafletMap | undefined;
    let beobachter: ResizeObserver | undefined;

    void import("leaflet")
      .then((leaflet) => {
        if (!aktiv || !element.current) return;
        instanz = leaflet
          .map(element.current, { zoomControl: false })
          .setView([47.3863, 8.5764], 15);
        leaflet
          .tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
            maxZoom: 19,
            attribution:
              '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap-Mitwirkende</a>',
          })
          .addTo(instanz);
        leaflet.control
          .zoom({ zoomInTitle: "Vergrössern", zoomOutTitle: "Verkleinern" })
          .addTo(instanz);
        if (typeof ResizeObserver !== "undefined") {
          beobachter = new ResizeObserver(() => instanz?.invalidateSize());
          beobachter.observe(element.current);
        }
        aktiveKarte.current = instanz;
        setKarte({ instanz, leaflet });
      })
      .catch(() => {
        if (aktiv) setFehler(true);
      });

    return () => {
      aktiv = false;
      beobachter?.disconnect();
      if (aktiveKarte.current === instanz) aktiveKarte.current = null;
      instanz?.remove();
    };
  }, []);

  useEffect(() => {
    if (!karte || karte.instanz !== aktiveKarte.current) return;
    // Gemeinsame Marker bleiben auch neben einem nahen Einzelmarker sichtbar.
    const punkte = orteNachStandort(orte).sort(
      (a, b) => a.namen.length - b.namen.length,
    );
    const marker = punkte.map(({ standort, namen }) =>
      karte.leaflet
        .circleMarker([standort.latitude, standort.longitude], {
          radius: 7,
          color: "#FFFFFF",
          weight: 2,
          fillColor: "#287A4B",
          fillOpacity: 1,
        })
        .addTo(karte.instanz)
        .bindTooltip(namen[0])
        .bindPopup(() => {
          const inhalt = document.createElement("div");
          inhalt.style.whiteSpace = "pre-line";
          inhalt.textContent = namen.join("\n");
          return inhalt;
        }),
    );
    return () => {
      marker.forEach((eintrag) => eintrag.remove());
    };
  }, [karte, orte]);

  useEffect(() => {
    if (
      !karte ||
      karte.instanz !== aktiveKarte.current ||
      !route ||
      route.length < 2
    )
      return;
    const linie = karte.leaflet
      .polyline(
        route.map((punkt) => [punkt.latitude, punkt.longitude]),
        { color: "#1768bd", weight: 5 },
      )
      .addTo(karte.instanz);
    karte.instanz.fitBounds(linie.getBounds(), {
      padding: [30, 30],
      maxZoom: 18,
    });
    return () => {
      linie.remove();
    };
  }, [karte, route]);

  useEffect(() => {
    if (!karte || karte.instanz !== aktiveKarte.current || !standort) return;
    const marker = karte.leaflet
      .circleMarker([standort.latitude, standort.longitude], {
        radius: 8,
        color: "#FFFFFF",
        weight: 3,
        fillColor: "#1768bd",
        fillOpacity: 1,
      })
      .addTo(karte.instanz)
      .bindTooltip("Teststandort");
    return () => {
      marker.remove();
    };
  }, [karte, standort]);

  return (
    <View>
      <View style={styles.karte}>
        {createElement("div", {
          ref: element,
          role: "region",
          "aria-label": "Online-Karte Zoo Zürich",
          style: { width: "100%", height: "100%" },
        })}
      </View>
      {fehler ? (
        <Text style={styles.fehler}>
          Die Karte konnte nicht geladen werden.
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  karte: {
    width: "100%",
    aspectRatio: 1.5,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#9E9E9E",
  },
  fehler: { fontSize: 14, color: "#B71C1C", paddingVertical: 6 },
});
