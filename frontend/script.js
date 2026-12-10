// Dataset 3 Kategori Studi Kasus Gunung Api (Pulau, Darat Pesisir, & Bawah Laut)
const VOLCANO_DATA = {
  "anak-krakatau": {
    id: "anak-krakatau",
    name: "G. Anak Krakatau",
    category: "ISLAND",
    categoryLabel: "GUNUNG API PULAU",
    region: "SELAT SUNDA • LAMPUNG / BANTEN",
    lat: -6.1021,
    lon: 105.4230,
    zoom: 10,
    defaultLevel: 3,
    defaultDir: 75,
    defaultReach: 22,
    corridors: [
      {
        id: "merak-bakauheni",
        name: "Koridor Feri Merak – Bakauheni",
        type: "Jalur Penyeberangan Utama (LineString)",
        rerouteClass: "Koridor Sekunder Terpetakan (TSS Utara)",
        geometryType: "Line",
        coords: [
          [-5.9320, 105.9980],
          [-5.9050, 105.8450],
          [-5.8780, 105.6900],
          [-5.8650, 105.7520]
        ],
        reroute: [
          [-5.9320, 105.9980],
          [-5.8350, 105.9350],
          [-5.8150, 105.8100],
          [-5.8650, 105.7520]
        ]
      },
      {
        id: "sebesi-cilegon",
        name: "Jalur Logistik P. Sebesi – Cilegon",
        type: "Kapal Logistik Antar-Pulau (LineString)",
        rerouteClass: "Koridor Sekunder Terpetakan (Lintas Utara)",
        geometryType: "Line",
        coords: [
          [-5.9520, 105.5050],
          [-6.0120, 105.6750],
          [-6.0200, 105.9550]
        ],
        reroute: [
          [-5.9520, 105.5050],
          [-5.8550, 105.6100],
          [-5.8900, 105.8800],
          [-6.0200, 105.9550]
        ]
      },
      {
        id: "nelayan-krakatau",
        name: "Zona Tangkap Nelayan Perairan Krakatau",
        type: "Area Tangkap Tradisional (Polygon)",
        rerouteClass: "Deviasi Darurat Zona Tangkap Selatan",
        geometryType: "Polygon",
        coords: [
          [-6.0550, 105.4650],
          [-6.0400, 105.5750],
          [-6.1250, 105.5950],
          [-6.1450, 105.4850]
        ],
        reroute: [
          [-6.1450, 105.4850],
          [-6.2400, 105.5400],
          [-6.2650, 105.6600]
        ]
      }
    ]
  },
  "lewotobi": {
    id: "lewotobi",
    name: "G. Lewotobi Laki-laki",
    category: "COASTAL",
    categoryLabel: "DARAT PESISIR • DEKAT PELABUHAN",
    region: "FLORES TIMUR • NUSA TENGGARA TIMUR",
    lat: -8.5419,
    lon: 122.7750,
    zoom: 10,
    defaultLevel: 3,
    defaultDir: 45,
    defaultReach: 25,
    corridors: [
      {
        id: "pelabuhan-larantuka",
        name: "Pelabuhan Penyeberangan Larantuka",
        type: "Titik Sandar Dermaga Utama (Point Geofence)",
        rerouteClass: "Pengalihan Sandar ke Pelabuhan Cadangan Waiwerang",
        geometryType: "Point",
        coords: [[-8.3440, 122.9810]],
        reroute: [
          [-8.3440, 122.9810],
          [-8.3650, 123.0950],
          [-8.3880, 123.1620]
        ]
      },
      {
        id: "feri-larantuka-adonara",
        name: "Koridor Feri Larantuka – Adonara",
        type: "Jalur Penyeberangan Selat Gonzales (LineString)",
        rerouteClass: "Koridor Sekunder Terpetakan (Selat Boleng Timur)",
        geometryType: "Line",
        coords: [
          [-8.3440, 122.9810],
          [-8.3480, 123.0150],
          [-8.3520, 123.0480]
        ],
        reroute: [
          [-8.3440, 122.9810],
          [-8.2850, 123.0550],
          [-8.3520, 123.0480]
        ]
      },
      {
        id: "nelayan-selat-lewotobi",
        name: "Zona Tangkap Nelayan Teluk Oka",
        type: "Area Tangkap Pesisir Timur (Polygon)",
        rerouteClass: "Deviasi Darurat Perairan Utara Adonara",
        geometryType: "Polygon",
        coords: [
          [-8.4100, 122.8800],
          [-8.3950, 122.9550],
          [-8.4650, 122.9700],
          [-8.4800, 122.8950]
        ],
        reroute: [
          [-8.3950, 122.9550],
          [-8.2700, 123.0200],
          [-8.2450, 123.1100]
        ]
      }
    ]
  },
  "banua-wuhu": {
    id: "banua-wuhu",
    name: "G. Banua Wuhu",
    category: "SUBMARINE",
    categoryLabel: "GUNUNG API BAWAH LAUT",
    region: "KEPULAUAN SANGIHE • SULAWESI UTARA",
    lat: 3.1380,
    lon: 125.4910,
    zoom: 11,
    defaultLevel: 2,
    defaultDir: 0,
    defaultReach: 0,
    corridors: [
      {
        id: "pelni-tahuna-siau",
        name: "Koridor Kapal Tahuna – Siau (Mahengetang)",
        type: "Jalur Pelayaran Antar-Pulau (LineString)",
        rerouteClass: "Koridor Sekunder Terpetakan (Lintas Barat P. Kahakitang)",
        geometryType: "Line",
        coords: [
          [3.2450, 125.5150],
          [3.1420, 125.4930],
          [3.0150, 125.4750]
        ],
        reroute: [
          [3.2450, 125.5150],
          [3.1650, 125.3950],
          [3.0450, 125.3900],
          [3.0150, 125.4750]
        ]
      },
      {
        id: "nelayan-mahengetang",
        name: "Zona Tangkap Nelayan Karang Mahengetang",
        type: "Area Tangkap Tradisional (Polygon)",
        rerouteClass: "Deviasi Darurat Zona Tangkap Timur Laut",
        geometryType: "Polygon",
        coords: [
          [3.1550, 125.4700],
          [3.1550, 125.5150],
          [3.1180, 125.5150],
          [3.1180, 125.4700]
        ],
        reroute: [
          [3.1550, 125.5150],
          [3.2100, 125.5750],
          [3.2550, 125.6100]
        ]
      }
    ]
  }
};

const LEVEL_META = {
  1: { label: "LEVEL I (NORMAL)", vona: "GREEN", krbKm: 2.0, badgeClass: "badge-safe" },
  2: { label: "LEVEL II (WASPADA)", vona: "YELLOW", krbKm: 3.5, badgeClass: "badge-warn" },
  3: { label: "LEVEL III (SIAGA)", vona: "ORANGE", krbKm: 5.0, badgeClass: "badge-warn" },
  4: { label: "LEVEL IV (AWAS)", vona: "RED", krbKm: 8.0, badgeClass: "badge-danger" }
};

// State Aplikasi
let state = {
  volcanoId: "anak-krakatau",
  level: 3,
  ashDir: 75,
  ashReach: 22,
  activeReroutes: new Set(),
  checkedPoint: null
};

// Inisialisasi Peta Leaflet dengan OpenStreetMap (Bebas Watermark API Key)
const map = L.map("map", {
  zoomControl: true,
  attributionControl: true
}).setView([-6.1021, 105.4230], 10);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
  attribution: "&copy; OpenStreetMap contributors | SEGARA-NAV",
  className: "ocean-dark-tiles"
}).addTo(map);

const layerGroup = L.layerGroup().addTo(map);
let vesselMarker = null;

// Utilitas Geospasial Lokal (Kilometer)
function toLocalKm(lat, lon, refLat, refLon) {
  const kmLat = (lat - refLat) * 111.32;
  const kmLon = (lon - refLon) * (111.32 * Math.cos((refLat * Math.PI) / 180));
  return { x: kmLon, y: kmLat };
}

function fromLocalKm(xKm, yKm, refLat, refLon) {
  const lat = refLat + yKm / 111.32;
  const lon = refLon + xKm / (111.32 * Math.cos((refLat * Math.PI) / 180));
  return [lat, lon];
}

function distPointToSegmentKm(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  if (dx === 0 && dy === 0) return Math.hypot(px - ax, py - ay);
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

function compassDirectionLabel(deg) {
  const dirs = ["Utara", "Timur Laut", "Timur", "Tenggara", "Selatan", "Barat Daya", "Barat", "Barat Laut"];
  return dirs[Math.round(deg / 45) % 8];
}

function buildAshPolygonLatLngs(volcano, dirDeg, reachKm) {
  if (volcano.category === "SUBMARINE" || reachKm <= 0) return [];
  const spread = 45;
  const start = dirDeg - spread / 2;
  const end = dirDeg + spread / 2;
  const pts = [[volcano.lat, volcano.lon]];
  const steps = 20;
  for (let i = 0; i <= steps; i++) {
    const az = ((start + ((end - start) * i) / steps) * Math.PI) / 180;
    const x = reachKm * Math.sin(az);
    const y = reachKm * Math.cos(az);
    pts.push(fromLocalKm(x, y, volcano.lat, volcano.lon));
  }
  return pts;
}

function isPointInAshSector(volcano, xKm, yKm, dirDeg, reachKm) {
  if (volcano.category === "SUBMARINE" || reachKm <= 0) return false;
  const dist = Math.hypot(xKm, yKm);
  if (dist > reachKm) return false;
  let angle = (Math.atan2(xKm, yKm) * 180) / Math.PI;
  if (angle < 0) angle += 360;
  let diff = Math.abs(angle - dirDeg);
  if (diff > 180) diff = 360 - diff;
  return diff <= 22.5;
}

function evaluateCorridor(volcano, corridor) {
  const meta = LEVEL_META[state.level];
  const localPts = corridor.coords.map(([lat, lon]) => toLocalKm(lat, lon, volcano.lat, volcano.lon));

  let minDist = Infinity;
  let hitsAsh = false;

  for (let i = 0; i < localPts.length; i++) {
    const p = localPts[i];
    minDist = Math.min(minDist, Math.hypot(p.x, p.y));
    if (isPointInAshSector(volcano, p.x, p.y, state.ashDir, state.ashReach)) hitsAsh = true;

    if (i < localPts.length - 1) {
      const q = localPts[i + 1];
      minDist = Math.min(minDist, distPointToSegmentKm(0, 0, p.x, p.y, q.x, q.y));
      for (let s = 1; s <= 10; s++) {
        const mx = p.x + ((q.x - p.x) * s) / 10;
        const my = p.y + ((q.y - p.y) * s) / 10;
        if (isPointInAshSector(volcano, mx, my, state.ashDir, state.ashReach)) hitsAsh = true;
      }
    }
  }

  const hitsKrb = minDist <= meta.krbKm;

  if (hitsKrb || (hitsAsh && state.level >= 4)) {
    const subReason =
      volcano.category === "SUBMARINE"
        ? "DILARANG MELINTAS. Rute melewati zona eksklusi kawah bawah laut (risiko bualan gas beracun, penurunan daya apung kapal, & batu apung)."
        : corridor.geometryType === "Point"
        ? "PELABUHAN TERPAPAR ZONA BAHAYA / ABU PADAT. Tunda aktivitas sandar dan alihkan kapal ke pelabuhan cadangan."
        : "DILARANG MELINTAS. Rute memotong radius KRB atau jalur abu padat Level IV. Gunakan jalur alternatif terpetakan.";

    return {
      status: "DANGER",
      badge: "BAHAYA • TUNDA",
      badgeClass: "badge-danger",
      color: "#ef4444",
      advice: subReason
    };
  }
  if (hitsAsh) {
    const portWarn =
      corridor.geometryType === "Point"
        ? "PELABUHAN DALAM SEKTOR HUJAN ABU. Siagakan protokol pembersihan dermaga & pandu kapal dengan radar kabut."
        : "POTENSI HUJAN ABU. Tutup ventilasi ruang mesin & filter udara, nyalakan radar navigasi dan lampu kabut.";
    return {
      status: "WARNING",
      badge: "WASPADA ABU",
      badgeClass: "badge-warn",
      color: "#f59e0b",
      advice: portWarn
    };
  }
  return {
    status: "SAFE",
    badge: "AMAN BERLAYAR",
    badgeClass: "badge-safe",
    color: "#10b981",
    advice: "Berada di luar radius KRB/eksklusi maupun sektor sebaran abu vulkanik."
  };
}

function updatePositionCheck(lat, lon, sourceLabel) {
  state.checkedPoint = { lat, lon, sourceLabel };
  const volcano = VOLCANO_DATA[state.volcanoId];
  const meta = LEVEL_META[state.level];
  const { x, y } = toLocalKm(lat, lon, volcano.lat, volcano.lon);
  const distKm = Math.hypot(x, y);
  const inKrb = distKm <= meta.krbKm;
  const inAsh = isPointInAshSector(volcano, x, y, state.ashDir, state.ashReach);

  const badgeEl = document.getElementById("posStatusBadge");
  const distEl = document.getElementById("posDistanceText");
  const coordEl = document.getElementById("posCoordText");

  distEl.textContent = `${distKm.toFixed(1)} km`;

  if (inKrb) {
    badgeEl.className = "badge badge-danger";
    badgeEl.textContent =
      volcano.category === "SUBMARINE" ? "BAHAYA • ZONA EKSKLUSI BAWAH LAUT" : "BAHAYA • DI DALAM ZONA KRB";
    coordEl.innerHTML = `${sourceLabel}: <b>${lat.toFixed(4)}°, ${lon.toFixed(4)}°</b><br>Segera menjauh keluar radius bahaya (${meta.krbKm.toFixed(1)} km)!`;
  } else if (inAsh) {
    badgeEl.className = "badge badge-warn";
    badgeEl.textContent = "WASPADA • DI DALAM SEKTOR ABU";
    coordEl.innerHTML = `${sourceLabel}: <b>${lat.toFixed(4)}°, ${lon.toFixed(4)}°</b><br>Berada di jalur sebaran abu. Tutup intake mesin & kurangi kecepatan.`;
  } else {
    badgeEl.className = "badge badge-safe";
    badgeEl.textContent = "AMAN • DI LUAR ZONA BAHAYA";
    coordEl.innerHTML = `${sourceLabel}: <b>${lat.toFixed(4)}°, ${lon.toFixed(4)}°</b><br>Posisi berada ${distKm.toFixed(1)} km dari kawah ${volcano.name}, di luar zona bahaya.`;
  }

  if (vesselMarker) map.removeLayer(vesselMarker);
  vesselMarker = L.circleMarker([lat, lon], {
    radius: 8,
    color: "#ffffff",
    weight: 2,
    fillColor: inKrb ? "#ef4444" : inAsh ? "#f59e0b" : "#00ffde",
    fillOpacity: 1
  })
    .addTo(map)
    .bindPopup(`<b>${sourceLabel}</b><br>Jarak ke Kawah: <b>${distKm.toFixed(1)} km</b>`)
    .openPopup();
}

function renderAll() {
  const volcano = VOLCANO_DATA[state.volcanoId];
  const meta = LEVEL_META[state.level];
  const isSubmarine = volcano.category === "SUBMARINE";

  // Update Kartu Telemetri
  document.getElementById("volcanoRegion").textContent = volcano.region;
  document.getElementById("volcanoName").textContent = volcano.name;
  document.getElementById("volcanoTypePill").textContent = volcano.categoryLabel;

  const lvlBadge = document.getElementById("volcanoLevelBadge");
  lvlBadge.className = `badge ${meta.badgeClass}`;
  lvlBadge.textContent = meta.label;

  document.getElementById("vonaCodeVal").textContent = isSubmarine ? "MARINE-ALERT" : meta.vona;
  document.getElementById("krbRadiusVal").textContent = `${meta.krbKm.toFixed(1)} km`;
  document.getElementById("ashMetricTitle").textContent = isSubmarine ? "Tipe Ancaman" : "Arah & Jarak Abu";
  document.getElementById("ashVectorVal").textContent = isSubmarine
    ? "Gas & Batu Apung"
    : `${String(state.ashDir).padStart(3, "0")}° / ${state.ashReach} km`;

  if (isSubmarine) {
    document.getElementById("volcanoSummary").textContent =
      `Gunung api bawah laut terpantau pada ${meta.label}. Radius eksklusi permukaan ${meta.krbKm.toFixed(1)} km diberlakukan untuk menghindari bualan gas asam, penurunan daya apung kapal, dan material batu apung.`;
  } else {
    document.getElementById("volcanoSummary").textContent =
      state.ashReach > 0
        ? `Kolom abu teramati condong ke arah ${compassDirectionLabel(state.ashDir)} (${String(state.ashDir).padStart(3, "0")}°) sejauh ±${state.ashReach} km. Radius KRB ${meta.krbKm.toFixed(1)} km steril dari aktivitas pelayaran.`
        : `Aktivitas vulkanik terpantau kondusif tanpa sebaran abu signifikan. Tetap patuhi radius aman KRB ${meta.krbKm.toFixed(1)} km.`;
  }

  // Bersihkan & Gambar Ulang Layer Peta
  layerGroup.clearLayers();

  // 1. Lingkaran KRB / Zona Eksklusi Bawah Laut
  L.circle([volcano.lat, volcano.lon], {
    radius: meta.krbKm * 1000,
    color: "#ef4444",
    weight: 2,
    dashArray: "6, 6",
    fillColor: "#ef4444",
    fillOpacity: 0.22
  }).addTo(layerGroup);

  // 2. Poligon Sektor Sebaran Abu VONA (Khusus Non-Submarine)
  const ashCoords = buildAshPolygonLatLngs(volcano, state.ashDir, state.ashReach);
  if (ashCoords.length > 0) {
    L.polygon(ashCoords, {
      color: state.level >= 4 ? "#ef4444" : "#f59e0b",
      weight: 1.8,
      fillColor: state.level >= 4 ? "#ef4444" : "#f59e0b",
      fillOpacity: 0.24
    }).addTo(layerGroup);
  }

  // 3. Marker Pusat Kawah
  const craterIcon = L.divIcon({
    className: "",
    html: '<div class="crater-marker"></div>',
    iconSize: [18, 18],
    iconAnchor: [9, 9]
  });
  L.marker([volcano.lat, volcano.lon], { icon: craterIcon })
    .addTo(layerGroup)
    .bindPopup(`<b>${volcano.name}</b> (${volcano.categoryLabel})<br>Status: ${meta.label}<br>Radius Bahaya: ${meta.krbKm.toFixed(1)} km`);

  // 4. Render Pelabuhan, Koridor Pelayaran & Daftar UI
  const routeListEl = document.getElementById("routeList");
  routeListEl.innerHTML = "";
  document.getElementById("routeCountLabel").textContent = `${volcano.corridors.length} Objek`;

  volcano.corridors.forEach((corridor) => {
    const evalRes = evaluateCorridor(volcano, corridor);
    const isRerouteOn = state.activeReroutes.has(corridor.id) && evalRes.status !== "SAFE";

    if (corridor.geometryType === "Point") {
      const portIcon = L.divIcon({
        className: "",
        html: `<div class="port-marker" style="background:${evalRes.color};"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7]
      });
      L.marker(corridor.coords[0], { icon: portIcon })
        .addTo(layerGroup)
        .bindPopup(`<b>${corridor.name}</b><br>Status: ${evalRes.badge}`);
    } else if (corridor.geometryType === "Line") {
      L.polyline(corridor.coords, {
        color: evalRes.color,
        weight: 4.5,
        opacity: isRerouteOn ? 0.35 : 0.92
      })
        .addTo(layerGroup)
        .bindPopup(`<b>${corridor.name}</b><br>Status: ${evalRes.badge}`);
    } else {
      L.polygon(corridor.coords, {
        color: evalRes.color,
        weight: 2,
        fillColor: evalRes.color,
        fillOpacity: isRerouteOn ? 0.08 : 0.2
      })
        .addTo(layerGroup)
        .bindPopup(`<b>${corridor.name}</b><br>Status: ${evalRes.badge}`);
    }

    if (isRerouteOn && corridor.reroute) {
      L.polyline(corridor.reroute, {
        color: "#00ffde",
        weight: 4.5,
        dashArray: "9, 7"
      })
        .addTo(layerGroup)
        .bindPopup(`<b>${corridor.rerouteClass}</b><br>${corridor.name}`);
    }

    const item = document.createElement("div");
    item.className = "route-item";
    item.style.borderLeftColor = evalRes.color;
    item.innerHTML = `
      <div class="route-top">
        <div>
          <div class="route-name">${corridor.name}</div>
          <div class="route-type">${corridor.type}</div>
          <div class="route-class-tag">↳ ${corridor.rerouteClass}</div>
        </div>
        <span class="badge ${evalRes.badgeClass}">${evalRes.badge}</span>
      </div>
      <div class="route-advice">${evalRes.advice}</div>
    `;

    if (evalRes.status !== "SAFE") {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `btn-reroute ${isRerouteOn ? "active" : ""}`;
      btn.textContent = isRerouteOn ? "✓ Jalur Alternatif Aktif" : "Tampilkan Jalur Alternatif";
      btn.addEventListener("click", () => {
        if (state.activeReroutes.has(corridor.id)) {
          state.activeReroutes.delete(corridor.id);
        } else {
          state.activeReroutes.add(corridor.id);
        }
        renderAll();
      });
      item.appendChild(btn);
    }

    routeListEl.appendChild(item);
  });

  if (state.checkedPoint) {
    updatePositionCheck(state.checkedPoint.lat, state.checkedPoint.lon, state.checkedPoint.sourceLabel);
  }

  syncSimulatorUI();
}

// Sinkronisasi Kontrol Simulator (Desktop & Mobile)
function mountSimulatorControls(targetEl) {
  const tpl = document.getElementById("simulatorControlsTemplate");
  targetEl.appendChild(tpl.content.cloneNode(true));
}

mountSimulatorControls(document.getElementById("desktopSimMount"));
mountSimulatorControls(document.getElementById("mobileSimMount"));

// Cegah sentuhan di panel simulator desktop menggeser peta
const desktopSimBox = document.getElementById("desktopFloatingSim");
L.DomEvent.disableClickPropagation(desktopSimBox);
L.DomEvent.disableScrollPropagation(desktopSimBox);

function syncSimulatorUI() {
  const volcano = VOLCANO_DATA[state.volcanoId];
  const isSubmarine = volcano.category === "SUBMARINE";
  const meta = LEVEL_META[state.level];

  document.querySelectorAll("[data-ash-controls]").forEach((el) => {
    el.style.display = isSubmarine ? "none" : "flex";
  });
  document.querySelectorAll("[data-submarine-note]").forEach((el) => {
    el.style.display = isSubmarine ? "block" : "none";
  });

  document.querySelectorAll("[data-sim-level]").forEach((el) => (el.value = state.level));
  document.querySelectorAll("[data-sim-level-text]").forEach((el) => (el.textContent = meta.label));
  document.querySelectorAll("[data-sim-dir]").forEach((el) => (el.value = state.ashDir));
  document.querySelectorAll("[data-sim-dir-text]").forEach(
    (el) => (el.textContent = `${String(state.ashDir).padStart(3, "0")}° (${compassDirectionLabel(state.ashDir)})`)
  );
  document.querySelectorAll("[data-sim-reach]").forEach((el) => (el.value = state.ashReach));
  document.querySelectorAll("[data-sim-reach-text]").forEach((el) => (el.textContent = `${state.ashReach} km`));
}

document.querySelectorAll("[data-sim-level]").forEach((el) => {
  el.addEventListener("input", (e) => {
    state.level = Number(e.target.value);
    renderAll();
  });
});

document.querySelectorAll("[data-sim-dir]").forEach((el) => {
  el.addEventListener("input", (e) => {
    state.ashDir = Number(e.target.value);
    renderAll();
  });
});

document.querySelectorAll("[data-sim-reach]").forEach((el) => {
  el.addEventListener("input", (e) => {
    state.ashReach = Number(e.target.value);
    renderAll();
  });
});

document.querySelectorAll("[data-sim-reset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.level = 1;
    state.ashReach = 0;
    state.activeReroutes.clear();
    renderAll();
  });
});

document.querySelectorAll("[data-sim-erupt]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const v = VOLCANO_DATA[state.volcanoId];
    state.level = 4;
    state.ashDir = v.defaultDir;
    state.ashReach = v.category === "SUBMARINE" ? 0 : 30;
    v.corridors.forEach((c) => state.activeReroutes.add(c.id));
    renderAll();
  });
});

// Toggle Collapse Panel Simulator Desktop
const btnToggleDesktopSim = document.getElementById("btnToggleDesktopSim");
btnToggleDesktopSim.addEventListener("click", () => {
  desktopSimBox.classList.toggle("collapsed");
  btnToggleDesktopSim.textContent = desktopSimBox.classList.contains("collapsed") ? "Buka Panel" : "Ciutkan";
});

// Tab Navigasi Mobile/Tablet
const tabMonitor = document.getElementById("tabMonitor");
const tabSimulator = document.getElementById("tabSimulator");
const monitorSection = document.getElementById("monitorSection");
const simSection = document.getElementById("simulatorSidebarSection");

tabMonitor.addEventListener("click", () => {
  tabMonitor.classList.add("active");
  tabSimulator.classList.remove("active");
  monitorSection.classList.remove("hidden-mobile");
  simSection.classList.add("hidden-mobile");
});

tabSimulator.addEventListener("click", () => {
  tabSimulator.classList.add("active");
  tabMonitor.classList.remove("active");
  simSection.classList.remove("hidden-mobile");
  monitorSection.classList.add("hidden-mobile");
});

// Ganti Gunung Api
document.getElementById("volcanoSelect").addEventListener("change", (e) => {
  state.volcanoId = e.target.value;
  const v = VOLCANO_DATA[state.volcanoId];
  state.level = v.defaultLevel;
  state.ashDir = v.defaultDir;
  state.ashReach = v.defaultReach;
  state.activeReroutes.clear();
  state.checkedPoint = null;
  if (vesselMarker) {
    map.removeLayer(vesselMarker);
    vesselMarker = null;
  }
  document.getElementById("posStatusBadge").className = "badge badge-safe";
  document.getElementById("posStatusBadge").textContent = "AMAN • DI LUAR ZONA BAHAYA";
  document.getElementById("posDistanceText").textContent = "-- km";
  document.getElementById("posCoordText").innerHTML =
    "Klik titik mana saja di perairan pada peta atau tekan tombol <b>Cek GPS</b> di atas.";

  map.setView([v.lat, v.lon], v.zoom);
  renderAll();
});

// Klik Peta untuk Cek Keamanan Posisi
map.on("click", (e) => {
  updatePositionCheck(e.latlng.lat, e.latlng.lng, "Titik Klik Peta");
});

// Tombol Cek GPS Perangkat
document.getElementById("btnCheckGps").addEventListener("click", () => {
  if (!navigator.geolocation) {
    alert("Browser tidak mendukung HTML5 Geolocation.");
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      map.setView([latitude, longitude], 10);
      updatePositionCheck(latitude, longitude, "Posisi GPS Kapal");
    },
    () => {
      const v = VOLCANO_DATA[state.volcanoId];
      const demoLat = v.lat + 0.04;
      const demoLon = v.lon + 0.05;
      map.setView([demoLat, demoLon], 11);
      updatePositionCheck(demoLat, demoLon, "Simulasi GPS Kapal");
    },
    { enableHighAccuracy: true, timeout: 6000 }
  );
});

// Render Awal
renderAll();