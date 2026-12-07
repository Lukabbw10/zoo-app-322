# Zooh! Karten- und Event-Prototyp

## Starten

Voraussetzung: Node.js 22.13 oder neuer.

```bash
npm install
npx expo start
```

Mit `w` öffnet sich die Browseransicht. Alternativ den QR-Code mit einer zum SDK passenden Expo-Go-Version öffnen. Für die Karte ist eine Internetverbindung nötig.

## Funktionen und Grenzen

- Beim Start kannst du als Gast fortfahren oder dich mit einer E-Mail-Adresse für ein Demo-Profil anmelden. Im Profil kannst du dich auch nachträglich anmelden oder zur Startauswahl zurückkehren, indem du dich abmeldest. Die Demo erstellt kein Konto, sendet keine E-Mail und speichert die Adresse nicht dauerhaft. Beim Neuladen oder Neustart erscheint die Startauswahl erneut.

- Die Karte zeigt OpenStreetMap im Browser und die native Kartenansicht auf dem Smartphone. Für den Prototyp zeigt der Standortknopf einen festen Testpunkt im Zoo; der echte Standort wird nicht abgefragt.
- Auf den Unterseiten führt «Zur Karte» direkt zur Hauptseite. Die Navigationsleiste bleibt unverändert. Von der Demo-Anmeldung aus kannst du auch ohne Anmeldung als Gast zur Karte wechseln.
- Orte und Events an denselben Koordinaten teilen sich einen Kartenmarker. Beim Antippen werden die Namen der aktuell gefilterten Einträge angezeigt.
- Suche und Kategorien filtern eine Auswahl an Zoo-Orten auf Karte und Liste. Die Suche berücksichtigt kleinere Tippfehler und zeigt passende Orte zur Auswahl an; Vorschläge beziehen sich auf die gewählte Kategorie. Die Ortskoordinaten stammen von [OpenStreetMap](https://www.openstreetmap.org/copyright); Tiernamen basieren auf den Lebensraum-Seiten des [Zoo Zürich](https://www.zoo.ch/de/zoobesuch/lebensraeume). Bei den Tieranlagen markieren wir kartierte Eingänge oder Aussichtspunkte. Die Auswahl ist nicht vollständig und keine Live-Auskunft.
- Bei der Suche und in einzelnen Kategorien erscheint eine Trefferbestätigung. Bei mehreren Treffern wählst du zuerst einen Ort aus; über «Fussroute anzeigen» gelangst du direkt zur Route auf der Karte.
- Eventzeiten und Fütterungen sind ein Beispielprogramm und keine Live-Daten des Zoos.
- Event-Erinnerungen werden 15 Minuten vor Beginn eingerichtet, beziehungsweise sofort, wenn weniger als 15 Minuten verbleiben. Im Browser erscheint beim Aktivieren eine Bestätigung; mit Freigabe erscheinen auch Browser-Benachrichtigungen. Ohne Freigabe oder bei fehlender Unterstützung erscheint die Erinnerung auf der Website. Im Browser funktioniert sie nur, solange die Seite geöffnet ist; Benachrichtigungen bei geschlossener Seite benötigen einen Push-Dienst. Smartphone-Benachrichtigungen benötigen eine Freigabe und können durch das Betriebssystem verzögert werden.
- Fussrouten werden vom Teststandort über den öffentlichen [OpenStreetMap-Fussroutingdienst](https://routing.openstreetmap.de/) berechnet und benötigen eine Internetverbindung. Sie enden am nächstgelegenen kartierten Weg; gesperrte Wege und Zugänge können von den Kartendaten abweichen. Es gibt keine laufende Standortverfolgung. Tickets sind in der Navigation deaktiviert.

## Prüfung

```bash
npx expo lint
npx tsc --noEmit
node --experimental-strip-types --test
```

Die Gruppe muss den Expert Review und den Hallway-Test mit tatsächlichen Personen durchführen und die Beobachtungen anonym dokumentieren.
