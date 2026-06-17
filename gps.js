// ─── GPS.JS — Tracciamento posizione GPS durante il trek ──────────────────────
// Raccoglie i punti del percorso in un array `path[]`.
// Al termine chiama analyzeTrack() (analytics.js) e saveTrek() (app.js).

let tracking  = false;
let path      = [];
let watchId   = null;

/**
 * Avvia il tracciamento. Chiamata dal pulsante "▶ Start Trek" in index.html.
 */
function startTracking() {
  if (tracking) return; // evita doppio avvio

  tracking = true;
  path     = [];

  document.getElementById("liveStats").innerHTML = "📍 Tracciamento avviato…";

  watchId = navigator.geolocation.watchPosition(
    (pos) => {
      if (!tracking) return;

      const point = {
        lat:  pos.coords.latitude,
        lng:  pos.coords.longitude,
        alt:  pos.coords.altitude,
        time: Date.now()
      };

      path.push(point);

      // Aggiorna stats live usando i dati parziali finora raccolti
      if (path.length >= 2) {
        const partial = analyzeTrack(path);
        document.getElementById("liveStats").innerHTML =
          `📏 ${partial.distance} km | ⬆️ D+ ${partial.gain} m`;
      }
    },
    (err) => {
      console.error("GPS error:", err);
      document.getElementById("liveStats").innerHTML = "⚠️ Errore GPS: " + err.message;
    },
    { enableHighAccuracy: true, maximumAge: 1000 }
  );
}

/**
 * Ferma il tracciamento. Chiamata dal pulsante "⛔ Stop Trek" in index.html.
 * Passa il risultato ad analytics.js (analyzeTrack) e poi a app.js (saveTrek).
 */
function endTrek() {
  if (!tracking) return;

  tracking = false;

  if (watchId !== null) {
    navigator.geolocation.clearWatch(watchId);
    watchId = null;
  }

  if (path.length < 2) {
    document.getElementById("liveStats").innerHTML = "⚠️ Percorso troppo corto per essere salvato.";
    return;
  }

  const result = analyzeTrack(path); // da analytics.js

  document.getElementById("liveStats").innerHTML =
    `✅ Trek salvato — ${result.distance} km | D+ ${result.gain} m`;

  saveTrek(result); // da app.js → aggiorna log e carico settimanale
}
