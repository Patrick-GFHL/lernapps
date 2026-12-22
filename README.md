# Lern-Hub

Lern-Apps mit Sternen, XP und Erfolgen. Läuft über GitHub Pages: https://patrick-gfhl.github.io/lernapps/

Neue App: eigenen Ordner anlegen, in `index.html` (Liste `APPS`) eintragen und in `sw.js` (Liste `FILES`) ergänzen, Cache-Version hochzählen. Jede App hat eigenen Rang/Sterne/Erfolge. `shared/profil.js` einbinden, mit `LernHub.registerApp({id,name,icon,fach,klasse,achTotal,maxStars,stars})` anmelden und Erfolge per `LernHub.unlock(...)` melden – daraus entstehen automatisch Meta-Erfolge (z. B. „Klasse 9 komplett“, „Chemie-Meister“).

Neue App mit eigenem Spielstand: den localStorage-Schlüssel in `shared/sync.js` (Funktion `tracked`) ergänzen, sonst wird sie nicht zwischen Geräten abgeglichen.

## Wortschmiede (`vokabeln/`)

Dauerhafter Vokabeltrainer für Englisch (`vokabeln/en.js`) und Latein (`vokabeln/la.js`). Der Aufbau ist jeweils oben in der Datei erklärt. Pakete mit `an: 1` sind sichtbar, alle anderen warten.

- **Neue Lektion oder Unit freischalten:** beim Paket `an: 1` setzen. In Latein kommt die neueste Lektion automatisch zuerst dran (`rueckwaerts: 1`). Danach in `index.html` (Hub) Beschreibung und `maxStars` der Kachel anpassen (3 Sterne je sichtbarem Paket) und in `sw.js` die Cache-Nummer erhöhen.
- **Arbeit eintragen:** oben im Kurs `arbeit: {name, datum, neuBis}` und bei den Paketen, die drankommen, `arbeit: 1`. Der Tagesplan verteilt die neuen Wörter dann so, dass bis `neuBis` alles einmal dran war. Die Sprache mit der nächsten Arbeit ist an jedem neuen Tag vorausgewählt.
- **Latein** wird nur in Richtung Deutsch abgefragt (`nurDeutsch: 1`). Statt eines Beispielsatzes stehen dort die Lernformen.
- Kennungen der Wörter nicht ändern, sonst geht deren Lernstand verloren.
