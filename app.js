// ─── DATI TREKKING ────────────────────────────────────────────────────────────

const trekking = [
  { nome:"Monte Stivo da Malga Campo",        zona:"Garda Trentino", dislivello:700,  km:8.5, tempo:"4 h",      quota:2059, difficolta:"E",  auto:"25 min",  gpx:"da aggiungere", tag:["inizio stagione","salita continua"] },
  { nome:"Monte Stivo da Santa Barbara",       zona:"Garda Trentino", dislivello:850,  km:12,  tempo:"5 h",      quota:2059, difficolta:"E",  auto:"30 min",  gpx:"da aggiungere", tag:["allenamento","Manaslu base"] },
  { nome:"Monte Altissimo di Nago da San Giacomo", zona:"Monte Baldo", dislivello:1050, km:15, tempo:"6 h",     quota:2079, difficolta:"E",  auto:"30 min",  gpx:"da aggiungere", tag:["resistenza","ottimo per agosto"] },
  { nome:"Monte Altissimo da Navene",          zona:"Monte Baldo",    dislivello:1400, km:18,  tempo:"7 h",      quota:2079, difficolta:"EE", auto:"45 min",  tag:["Manaslu specifico","zaino"] },
  { nome:"Cima Valdritta da Prada",            zona:"Monte Baldo",    dislivello:1200, km:17,  tempo:"7 h",      quota:2218, difficolta:"E",  auto:"55 min",  tag:["lungo","quota"] },
  { nome:"Sentiero della Pace Monte Baldo",    zona:"Monte Baldo",    dislivello:900,  km:16,  tempo:"5 h",      quota:2000, difficolta:"E",  auto:"50 min",  tag:["cammino veloce"] },
  { nome:"Monte Casale da Comano",             zona:"Garda Trentino", dislivello:950,  km:14,  tempo:"5 h",      quota:1632, difficolta:"E",  auto:"35 min",  tag:["primavera","allenamento"] },
  { nome:"Monte Brento da San Giovanni",       zona:"Garda Trentino", dislivello:900,  km:11,  tempo:"4h 30",    quota:1544, difficolta:"E",  auto:"15 min",  tag:["vicino casa","ripetute salita"] },
  { nome:"Cima Capi e Punta Larici",           zona:"Garda Trentino", dislivello:700,  km:12,  tempo:"4 h",      quota:907,  difficolta:"E",  auto:"35 min",  tag:["recupero domenica"] },
  { nome:"Monte Bondone da Vaneze",            zona:"Bondone",        dislivello:850,  km:13,  tempo:"5 h",      quota:2180, difficolta:"E",  auto:"45 min",  tag:["estate","quota"] },
  { nome:"Cima Tosa da Rifugio Brentei",       zona:"Brenta",         dislivello:1400, km:16,  tempo:"7 h",      quota:3173, difficolta:"EE", auto:"1h15",    gpx:"da aggiungere", tag:["alta quota","Manaslu training","impegnativo"] },
  { nome:"Rifugio Brentei da Vallesinella",    zona:"Brenta",         dislivello:900,  km:12,  tempo:"4 h 30",   quota:2182, difficolta:"E",  auto:"1h15",    gpx:"da aggiungere", tag:["base Brenta","volume"] },
  { nome:"Rifugio Tuckett da Vallesinella",    zona:"Brenta",         dislivello:800,  km:10,  tempo:"4 h",      quota:2272, difficolta:"E",  auto:"1h15",    gpx:"da aggiungere", tag:["recupero attivo","tecnica"] },
  { nome:"Giro dei 5 Laghi Madonna di Campiglio", zona:"Brenta",      dislivello:600,  km:14,  tempo:"4 h 30",   quota:2650, difficolta:"E",  auto:"1h15",    gpx:"da aggiungere", tag:["cardio","giornata facile"] },
  { nome:"Strada delle 52 Gallerie (Pasubio)", zona:"Pasubio",        dislivello:850,  km:12,  tempo:"5 h",      quota:2233, difficolta:"E",  auto:"1h20",    gpx:"da aggiungere", tag:["Manaslu specifico","endurance mentale"] },
  { nome:"Cima Palon da Pian delle Fugazze",  zona:"Pasubio",        dislivello:1100, km:14,  tempo:"6 h",      quota:2232, difficolta:"E",  auto:"1h20",    gpx:"da aggiungere", tag:["salita continua","allenamento serio"] },
  { nome:"Monte Zugna da Brentonico",          zona:"Lessinia",       dislivello:900,  km:15,  tempo:"5 h",      quota:1865, difficolta:"E",  auto:"50 min",  gpx:"da aggiungere", tag:["resistenza","colline lunghe"] },
  { nome:"Corno d'Aquilio da Fosse",           zona:"Lessinia",       dislivello:850,  km:12,  tempo:"4 h 30",   quota:1545, difficolta:"E",  auto:"1h15",    gpx:"da aggiungere", tag:["facile medio","recupero"] },
  { nome:"Monte Baldo traversata nord-sud",    zona:"Monte Baldo",    dislivello:1800, km:28,  tempo:"9 h",      quota:2218, difficolta:"EE", auto:"1h",      gpx:"da aggiungere", tag:["simulazione Manaslu","lungo"] },
  { nome:"Cima Presanella da Val Nambrone",    zona:"Adamello",       dislivello:1600, km:18,  tempo:"8 h",      quota:3558, difficolta:"EE", auto:"1h30",    gpx:"da aggiungere", tag:["alta quota","test finale"] },
  { nome:"Rifugio Mandrone da Val Genova",     zona:"Adamello",       dislivello:1000, km:14,  tempo:"5 h",      quota:2442, difficolta:"E",  auto:"1h30",    gpx:"da aggiungere", tag:["ghiacciaio","resistenza"] },
  { nome:"Monte Bondone traversata",           zona:"Bondone",        dislivello:1200, km:20,  tempo:"6 h 30",   quota:2180, difficolta:"E",  auto:"40 min",  gpx:"da aggiungere", tag:["casa base","allenamento continuo"] },
  { nome:"Doss Trento + Monte Marzola",        zona:"Bondone",        dislivello:900,  km:13,  tempo:"4 h 30",   quota:1738, difficolta:"E",  auto:"20 min",  gpx:"da aggiungere", tag:["ripetute salita","vicino casa"] },
  { nome:"Val di Gresta traversata alta",      zona:"Garda Trentino", dislivello:1000, km:18,  tempo:"5 h 30",   quota:1500, difficolta:"E",  auto:"40 min",  gpx:"da aggiungere", tag:["vallone lungo","resistenza"] },
  { nome:"Lagorai: Cima d'Asta da Malga Sorgazza", zona:"Lagorai",   dislivello:1450, km:17,  tempo:"7 h",      quota:2847, difficolta:"EE", auto:"1h30",    gpx:"da aggiungere", tag:["selvaggio","Manaslu vibe","lungo"] },
  { nome:"Lagorai: Lago di Caldenave + Rifugio", zona:"Lagorai",      dislivello:900,  km:14,  tempo:"5 h",      quota:2300, difficolta:"E",  auto:"1h20",    gpx:"da aggiungere", tag:["tecnico","resistenza"] },
  { nome:"Val di Fiemme: Cornon da Pampeago",  zona:"Lagorai",        dislivello:800,  km:11,  tempo:"4 h",      quota:2189, difficolta:"E",  auto:"1h20",    gpx:"da aggiungere", tag:["veloce","salita continua"] },
  { nome:"Cima d'Uomo da Rovereto",            zona:"Lessinia",       dislivello:1000, km:16,  tempo:"5 h 30",   quota:1610, difficolta:"E",  auto:"40 min",  gpx:"da aggiungere", tag:["allenamento","vicino casa"] },
  { nome:"Monte Stivo + cresta integrale",     zona:"Garda Trentino", dislivello:1200, km:15,  tempo:"6 h",      quota:2059, difficolta:"EE", auto:"25 min",  gpx:"da aggiungere", tag:["ripetuta salita","Manaslu base"] },
  { nome:"Monte Baldo: sentiero delle creste integrale", zona:"Monte Baldo", dislivello:1700, km:26, tempo:"8 h 30", quota:2218, difficolta:"EE", auto:"1h", gpx:"da aggiungere", tag:["simulazione Manaslu","top training"] },
  { nome:"Adamello: Rifugio Garibaldi",        zona:"Adamello",       dislivello:1200, km:15,  tempo:"6 h",      quota:2550, difficolta:"E",  auto:"1h30",    gpx:"da aggiungere", tag:["quota","lungo"] },
  { nome:"Bondone: giro completo delle tre cime", zona:"Bondone",     dislivello:1100, km:18,  tempo:"6 h",      quota:2090, difficolta:"E",  auto:"40 min",  gpx:"da aggiungere", tag:["casa base","resistenza"] },

  // ── NUOVI ITINERARI ──────────────────────────────────────────────────────────

  // 12 APOSTOLI – Brenta
  { nome:"Rifugio XII Apostoli da Malga Movlina", zona:"Brenta", dislivello:1050, km:14, tempo:"5 h", quota:2489, difficolta:"EE", auto:"1h20", gpx:"da aggiungere", tag:["Scala Santa","Manaslu vibe","selvaggio"] },
  { nome:"Rifugio XII Apostoli da Val Algone", zona:"Brenta", dislivello:1300, km:18, tempo:"7 h", quota:2489, difficolta:"EE", auto:"1h20", gpx:"da aggiungere", tag:["lungo","Manaslu training","Brenta profondo"] },

  // SETTE SELLE – Lagorai / Valle dei Mocheni
  { nome:"Rifugio Sette Selle + Lago Erdemolo (anello)", zona:"Lagorai", dislivello:900, km:13, tempo:"5 h", quota:2200, difficolta:"E", auto:"1h", gpx:"da aggiungere", tag:["autunno","foliage","resistenza"] },
  { nome:"Cima di Sette Selle da Palu del Fersina", zona:"Lagorai", dislivello:1100, km:16, tempo:"6 h", quota:2396, difficolta:"EE", auto:"1h", gpx:"da aggiungere", tag:["cresta","Lagorai selvaggio","Manaslu training"] },
  { nome:"Lago Ezze + Rifugio Sette Selle da Passo Manghen", zona:"Lagorai", dislivello:1180, km:18, tempo:"7 h", quota:2270, difficolta:"E", auto:"1h20", gpx:"da aggiungere", tag:["allenamento serio","lungo","quota"] },

  // ALTA VIA DI DOBBIACO – Alto Adige / Pusteria
  { nome:"Alta Via di Dobbiaco - percorso completo", zona:"Dolomiti Orientali", dislivello:1645, km:29, tempo:"11 h", quota:2663, difficolta:"EE", auto:"2h", gpx:"da aggiungere", tag:["simulazione Manaslu","top training","cresta confine"] },
  { nome:"Alta Via di Dobbiaco - tappa 1 fino al Rifugio Bonner", zona:"Dolomiti Orientali", dislivello:1100, km:15, tempo:"6 h", quota:2663, difficolta:"E", auto:"2h", gpx:"da aggiungere", tag:["panorama Tre Cime","alta quota","volume"] },

  // ANTELAO CON NOTTE AL GALASSI – Cadore
  { nome:"Antelao: Rifugio Galassi da San Vito di Cadore", zona:"Dolomiti Orientali", dislivello:1000, km:16, tempo:"5 h", quota:2018, difficolta:"E", auto:"2h", gpx:"da aggiungere", tag:["notte in rifugio","Cadore","avvicinamento Antelao"] },
  { nome:"Antelao via normale con notte al Galassi (2 giorni)", zona:"Dolomiti Orientali", dislivello:2200, km:20, tempo:"2 giorni", quota:3264, difficolta:"EE", auto:"2h", gpx:"da aggiungere", tag:["Re delle Dolomiti","test alta quota","Manaslu specifico"] },

  // RIFUGIO BOLZANO DA UMES
  { nome:"Rifugio Bolzano da Umes via dei Tronchi", zona:"Alto Adige / Sciliar", dislivello:1550, km:20, tempo:"5 h", quota:2457, difficolta:"E", auto:"1h45", gpx:"da aggiungere", tag:["salita continua","Sciliar","allenamento serio"] },

  // VAL D AMBIEZ + CACCIATORE + AGOSTINI
  { nome:"Val d Ambiez: Ristoro Dolomiti - Rifugio Cacciatore (a piedi)", zona:"Brenta", dislivello:950, km:16, tempo:"5 h", quota:1821, difficolta:"E", auto:"1h10", gpx:"da aggiungere", tag:["valle lunga","resistenza","Brenta meridionale"] },
  { nome:"Val d Ambiez: Rifugio Cacciatore - Rifugio Agostini (anello)", zona:"Brenta", dislivello:600, km:10, tempo:"4 h", quota:2410, difficolta:"E", auto:"1h10", gpx:"da aggiungere", tag:["alta quota Brenta","bellissimo","navetta disponibile"] },
  { nome:"Val d Ambiez completa a piedi: Ristoro Dolomiti - Agostini", zona:"Brenta", dislivello:1650, km:22, tempo:"8 h", quota:2410, difficolta:"EE", auto:"1h10", gpx:"da aggiungere", tag:["Manaslu specifico","lungo","top training"] },

  // LAGO VEDRETTA – Val Nambrone / Presanella
  { nome:"Lago Vedretta da Rifugio Cornisello (Val Nambrone)", zona:"Adamello", dislivello:670, km:9, tempo:"4 h", quota:2612, difficolta:"E", auto:"1h20", gpx:"da aggiungere", tag:["lago glaciale","alta quota","recupero attivo"] },
  { nome:"Lago Vedretta + Lago Nero anello (Val Nambrone)", zona:"Adamello", dislivello:900, km:14, tempo:"5 h 30", quota:2612, difficolta:"E", auto:"1h20", gpx:"da aggiungere", tag:["colori Brenta","resistenza","volume"] },
];


// ─── STATO ────────────────────────────────────────────────────────────────────

let fatti     = JSON.parse(localStorage.getItem("fatti")     || "[]");
let preferiti = JSON.parse(localStorage.getItem("preferiti") || "[]");

function salva() {
  localStorage.setItem("fatti",     JSON.stringify(fatti));
  localStorage.setItem("preferiti", JSON.stringify(preferiti));
}


// ─── TOGGLE ───────────────────────────────────────────────────────────────────

function toggleFatto(nome) {
  fatti = fatti.includes(nome)
    ? fatti.filter(x => x !== nome)
    : [...fatti, nome];
  salva();
  applicaFiltri();
}

function togglePreferito(nome) {
  preferiti = preferiti.includes(nome)
    ? preferiti.filter(x => x !== nome)
    : [...preferiti, nome];
  salva();
  applicaFiltri();
}


// ─── BADGE AUTOMATICI ─────────────────────────────────────────────────────────

function badge(t) {
  const badges = [];
  if (t.dislivello >= 1300) badges.push("🔥 Manaslu training");
  if (t.dislivello >= 1500) badges.push("🏔 alta quota simulata");
  if (t.km >= 18)           badges.push("🚶 lunga distanza");
  if (t.tag.includes("Manaslu vibe")) badges.push("🎒 zaino test");
  if (t.difficolta === "EE") badges.push("⚠️ tecnico");
  return badges.map(b => `<span class="tag badge">${b}</span>`).join("");
}


// ─── MODAL DETTAGLIO ──────────────────────────────────────────────────────────

function apriDettaglio(nome) {
  const t = trekking.find(x => x.nome === nome);
  if (!t) return;

  const note = getNota(nome);

  const komootQuery = encodeURIComponent(t.nome + " " + t.zona);
  const outdoorQuery = encodeURIComponent(t.nome + " " + t.zona);

  document.getElementById("modal-titolo").textContent   = t.nome;
  document.getElementById("modal-zona").textContent     = t.zona;
  document.getElementById("modal-dislivello").textContent = t.dislivello + " m";
  document.getElementById("modal-km").textContent       = t.km + " km";
  document.getElementById("modal-tempo").textContent    = t.tempo;
  document.getElementById("modal-quota").textContent    = t.quota + " m";
  document.getElementById("modal-diff").textContent     = t.difficolta;
  document.getElementById("modal-auto").textContent     = t.auto;

  document.getElementById("modal-tags").innerHTML =
    t.tag.map(tag => `<span class="tag">${tag}</span>`).join("") + badge(t);

  document.getElementById("modal-note").value = note;
  document.getElementById("modal-note").dataset.nome = nome;

  const gpxEl = document.getElementById("modal-gpx");
  if (t.gpx && t.gpx !== "da aggiungere") {
    gpxEl.innerHTML = `<a href="${t.gpx}" target="_blank">📥 Scarica traccia GPX</a>`;
  } else {
    gpxEl.innerHTML = `<span style="color:#aaa">📍 Traccia GPX non ancora disponibile</span>`;
  }

  document.getElementById("modal-komoot").href =
    `https://www.komoot.com/it-it/discover/search#q=${komootQuery}`;
  document.getElementById("modal-outdoor").href =
    `https://www.outdooractive.com/it/routes/#!q=${outdoorQuery}&ch=activitytype_hiking`;

  document.getElementById("modal-fatto").textContent =
    fatti.includes(nome) ? "✅ Fatto" : "Mark fatto";
  document.getElementById("modal-fatto").dataset.nome = nome;

  document.getElementById("modal-preferito").textContent =
    preferiti.includes(nome) ? "⭐ Preferito" : "Preferito";
  document.getElementById("modal-preferito").dataset.nome = nome;

  document.getElementById("dettaglio-modal").style.display = "flex";
}

function chiudiDettaglio() {
  document.getElementById("dettaglio-modal").style.display = "none";
}

function getNota(nome) {
  const note = JSON.parse(localStorage.getItem("note") || "{}");
  return note[nome] || "";
}

function salvaNota() {
  const el   = document.getElementById("modal-note");
  const nome = el.dataset.nome;
  const note = JSON.parse(localStorage.getItem("note") || "{}");
  note[nome] = el.value;
  localStorage.setItem("note", JSON.stringify(note));
  const fb = document.getElementById("nota-feedback");
  fb.textContent = "✅ Nota salvata";
  setTimeout(() => fb.textContent = "", 2000);
}

// chiude il modal cliccando fuori
document.addEventListener("click", (e) => {
  const modal = document.getElementById("dettaglio-modal");
  if (e.target === modal) chiudiDettaglio();
});


// ─── RENDER CARDS ─────────────────────────────────────────────────────────────

function render(lista) {
  const cards = document.getElementById("cards");
  cards.innerHTML = "";

  lista.forEach(t => {
    const card = document.createElement("div");
    card.className = "card" + (t.dislivello >= 1200 ? " manaslu" : "");

    card.innerHTML = `
      <h3>${t.nome}</h3>
      <p><b>Zona:</b> ${t.zona}</p>
      <p>⬆️ ${t.dislivello} m | 📏 ${t.km} km | ⏱ ${t.tempo}</p>
      <p>🏔 quota max: ${t.quota} m</p>
      <p>🥾 difficoltà: ${t.difficolta} | 🚗 ${t.auto}</p>
      <div class="tags">
        ${t.tag.map(tag => `<span class="tag">${tag}</span>`).join("")}
        ${badge(t)}
      </div>
      <div class="buttons">
        <button class="btn-dettaglio" onclick="apriDettaglio('${t.nome.replace(/'/g,"\'")}')">
          🔍 Dettaglio
        </button>
        <button onclick="toggleFatto('${t.nome.replace(/'/g,"\'")}')">
          ${fatti.includes(t.nome) ? "✅ Fatto" : "Mark fatto"}
        </button>
        <button onclick="togglePreferito('${t.nome.replace(/'/g,"\'")}')">
          ${preferiti.includes(t.nome) ? "⭐ Preferito" : "Preferito"}
        </button>
      </div>
    `;

    cards.appendChild(card);
  });

  aggiornaStatistiche();
  aggiornaCoach();
}


// ─── STATISTICHE ──────────────────────────────────────────────────────────────

function totaleDplus() {
  return fatti.reduce((acc, nome) => {
    const t = trekking.find(x => x.nome === nome);
    return t ? acc + t.dislivello : acc;
  }, 0);
}

function aggiornaStatistiche() {
  document.getElementById("doneCount").textContent = fatti.length;
  document.getElementById("favCount").textContent  = preferiti.length;
  document.getElementById("dplusBox").innerHTML =
    "⛰ Dislivello totale completato: <b>" + totaleDplus() + " m</b>";
}


// ─── COACH / SUGGERIMENTI ─────────────────────────────────────────────────────

function suggerisciTrekking() {
  const fattoTot = fatti.reduce((acc, nome) => {
    const t = trekking.find(x => x.nome === nome);
    return t ? acc + t.dislivello : acc;
  }, 0);

  let target;
  if      (fattoTot < 5000)  target = trekking.filter(t => t.dislivello <= 900);
  else if (fattoTot < 15000) target = trekking.filter(t => t.dislivello <= 1200);
  else                        target = trekking.filter(t => t.dislivello >= 1200);

  return target.slice(0, 3);
}

function aggiornaCoach() {
  const sug = suggerisciTrekking();
  document.getElementById("coach").innerHTML =
    sug.map(t => "➡️ " + t.nome).join("<br>");
}


// ─── FILTRI ───────────────────────────────────────────────────────────────────

function applicaFiltri() {
  let filtered = [...trekking];

  const search     = document.getElementById("search").value.toLowerCase();
  const zona       = document.getElementById("zona").value;
  const diff       = document.getElementById("difficolta").value;
  const dislivello = document.getElementById("dislivello").value;
  const sort       = document.getElementById("sort").value;

  if (search)     filtered = filtered.filter(t => t.nome.toLowerCase().includes(search));
  if (zona)       filtered = filtered.filter(t => t.zona === zona);
  if (diff)       filtered = filtered.filter(t => t.difficolta === diff);

  if (dislivello) {
    const [min, max] = dislivello.split("-").map(Number);
    filtered = filtered.filter(t =>
      max ? t.dislivello >= min && t.dislivello <= max : t.dislivello >= min
    );
  }

  filtered.sort((a, b) =>
    sort === "asc" ? a.dislivello - b.dislivello : b.dislivello - a.dislivello
  );

  render(filtered);
}


// ─── EVENTI ───────────────────────────────────────────────────────────────────

document.querySelectorAll("input, select").forEach(el => {
  el.addEventListener("input", applicaFiltri);
});

// PWA install prompt
let deferredPrompt;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
});
document.getElementById("installBtn").addEventListener("click", async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    deferredPrompt = null;
  }
});

// Mappa Leaflet
const map = L.map("map").setView([45.9, 10.9], 10);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "OSM"
}).addTo(map);


// ─── AVVIO ────────────────────────────────────────────────────────────────────

applicaFiltri();
