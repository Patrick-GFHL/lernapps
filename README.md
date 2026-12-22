# Lern-Hub

Lern-Apps mit Sternen, XP und Erfolgen. Läuft über GitHub Pages: https://patrick-gfhl.github.io/lernapps/

Neue App: eigenen Ordner anlegen, in `index.html` (Liste `APPS`) eintragen und in `sw.js` (Liste `FILES`) ergänzen, Cache-Version hochzählen. Jede App hat eigenen Rang/Sterne/Erfolge. `shared/profil.js` einbinden, mit `LernHub.registerApp({id,name,icon,fach,klasse,achTotal,maxStars,stars})` anmelden und Erfolge per `LernHub.unlock(...)` melden – daraus entstehen automatisch Meta-Erfolge (z. B. „Klasse 9 komplett“, „Chemie-Meister“).

Neue App mit eigenem Spielstand: den localStorage-Schlüssel in `shared/sync.js` (Funktion `tracked`) ergänzen, sonst wird sie nicht zwischen Geräten abgeglichen.

## Wortschmiede (`vokabeln/`)

Dauerhafter Vokabeltrainer. Die Wörter stehen in `vokabeln/en.js` (Aufbau oben in der Datei erklärt). Pakete mit `an: 1` sind sichtbar, alle anderen warten. `arbeit: 1` heißt: gehört zur nächsten Arbeit, Datum steht oben unter `arbeit`. Eine weitere Sprache (z. B. Latein) kommt als eigene Datei `la.js` mit `window.VOK.la = {…, nurDeutsch: 1}` dazu, dann wird nur in Richtung Deutsch abgefragt. Kennungen der Wörter nicht ändern, sonst geht deren Lernstand verloren.
