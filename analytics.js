// ─── ANALYTICS.JS — Calcolo km/D+, log trek, carico settimanale ───────────────

// ─── HAVERSINE (tua implementazione, più precisa — restituisce metri) ──────────

function haversine(a, b) {
  const R    = 6371000;
  const toRad = x => x * Math.PI / 180;

  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);

  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.sin(dLng / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);

  return 2 * R * Math.asin(Math.sqrt(x));
}

/**
 * Analizza un array di punti GPS e restituisce distanza (km) e D+ (m).
 * Chiamata da gps.js → endTrek() e anche live durante il tracking.
 * @param {{ lat, lng, alt, time }[]} path
 * @returns {{ distance: string, gain: number }}
 */
function analyzeTrack(path) {
  let distance = 0;
  let gain     = 0;

  for (let i = 1; i < path.length; i++) {
    distance += haversine(path[i - 1], path[i]);

    const diffAlt = (path[i].alt || 0) - (path[i - 1].alt || 0);
    if (diffAlt > 0) gain += diffAlt;
  }

  return {
    distance: (distance / 1000).toFixed(2),
    gain:     Math.round(gain)
  };
}

// ─── LOG & STORICO ────────────────────────────────────────────────────────────

let log = JSON.parse(localStorage.getItem("log") || "[]");

/**
 * Salva un trek nel log e aggiorna carico settimanale + readiness.
 * Chiamata da gps.js → endTrek(), dopo analyzeTrack().
 * @param {{ distance: string, gain: number }} result
 */
function saveTrek(result) {
  const entry = {
    date:  new Date().toISOString(),
    km:    result.distance,
    dplus: result.gain
  };

  log.push(entry);
  localStorage.setItem("log", JSON.stringify(log));

  updateWeeklyLoad();
  manasluReadiness();
}

/**
 * Calcola e mostra il D+ totale degli ultimi 7 giorni.
 */
function updateWeeklyLoad() {
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const weekly  = log.filter(x => new Date(x.date).getTime() > weekAgo);
  const load    = weekly.reduce((acc, x) => acc + Number(x.dplus), 0);

  const el = document.getElementById("weeklyLoad");
  if (el) el.innerHTML = `🔥 Carico settimanale: <b>${load} m D+</b>`;
}

/**
 * Valuta la forma attuale in base al carico degli ultimi 7 giorni
 * e aggiorna il box Coach (solo se il coach non sta già mostrando suggerimenti).
 */
function manasluReadiness() {
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const weekly  = log
    .filter(x => new Date(x.date).getTime() > weekAgo)
    .reduce((acc, x) => acc + Number(x.dplus), 0);

  let status;
  if      (weekly < 3000) status = "⚠️ Base aerobica da costruire";
  else if (weekly < 6000) status = "💪 Buona forma trekking";
  else if (weekly < 9000) status = "🔥 Pronta per Manaslu base";
  else                    status = "🏔 Livello trekking avanzato";

  const el = document.getElementById("coach");
  if (el && !el.dataset.suggestions) el.innerText = status;
}

// Inizializza al caricamento pagina
updateWeeklyLoad();
manasluReadiness();
