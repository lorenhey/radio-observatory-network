/**
 * app.js — Interfaz operativa local para radio-observatory-network.
 * Pure vanilla JS, sin dependencias CDN ni librerías externas.
 */

const THEME_STORAGE_KEY = "ron-theme";

const CANVAS_PALETTES = {
  light: {
    bg: "#ffffff",
    ocean: "#f7f7f7",
    landFill: "#e2e2e2",
    landStroke: "#8c8c8c",
    nightShade: "rgba(0, 0, 0, 0.14)",
    terminator: "#111111",
    grid: "#e0e0e0",
    gridMajor: "#9e9e9e",
    gridMinor: "rgba(130, 130, 130, 0.35)",
    axis: "#111111",
    text: "#111111",
    textMuted: "#4d4d4d",
    maskLine: "#b01818",
    sunRing: "#111111",
    sunFill: "#ffffff",
    dotEligible: "#b01818",
    dotOnline: "#14632b",
    dotBlocked: "#6a2c70",
    dotStroke: "#ffffff",
    stationCurves: ["#111111", "#0b4a91", "#14632b", "#b01818", "#6a2c70", "#0d6e7a", "#5c5c5c"]
  },
  dark: {
    bg: "#0a0a0a",
    ocean: "#141414",
    landFill: "#2e2e2e",
    landStroke: "#6e6e6e",
    nightShade: "rgba(0, 0, 0, 0.56)",
    terminator: "#e0e0e0",
    grid: "#242424",
    gridMajor: "#555555",
    gridMinor: "rgba(105, 105, 105, 0.35)",
    axis: "#d8d8d8",
    text: "#f2f2f2",
    textMuted: "#a8a8a8",
    maskLine: "#f06c6c",
    sunRing: "#ffffff",
    sunFill: "#000000",
    dotEligible: "#f06c6c",
    dotOnline: "#66cc82",
    dotBlocked: "#d494dc",
    dotStroke: "#000000",
    stationCurves: ["#f2f2f2", "#7cb5f7", "#66cc82", "#f06c6c", "#d494dc", "#6ec2cc", "#a8a8a8"]
  }
};

function getSystemPrefersDark() {
  return Boolean(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
}

function getCanvasPalette() {
  return document.documentElement.dataset.theme === "dark" ? CANVAS_PALETTES.dark : CANVAS_PALETTES.light;
}

function applyThemeMode(mode, persist = true) {
  const validMode = mode === "dark" || mode === "light" || mode === "system" ? mode : "system";
  const effective = validMode === "system" ? (getSystemPrefersDark() ? "dark" : "light") : validMode;

  document.documentElement.dataset.themeMode = validMode;
  document.documentElement.dataset.theme = effective;

  if (persist) {
    try {
      if (validMode === "system") {
        localStorage.removeItem(THEME_STORAGE_KEY);
      } else {
        localStorage.setItem(THEME_STORAGE_KEY, validMode);
      }
    } catch {
      // Ignorar si almacenamiento local no está disponible
    }
  }

  document.querySelectorAll(".theme-btn[data-theme-choice]").forEach((btn) => {
    const isActive = btn.getAttribute("data-theme-choice") === validMode;
    btn.setAttribute("aria-pressed", isActive ? "true" : "false");
  });

  if (state.request) {
    renderElevationChart();
    renderGeoMap();
  }
}

function initThemeSwitcher() {
  let saved = "system";
  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === "dark" || raw === "light" || raw === "system") {
      saved = raw;
    }
  } catch {
    saved = "system";
  }

  applyThemeMode(saved, false);

  document.querySelectorAll(".theme-btn[data-theme-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyThemeMode(btn.getAttribute("data-theme-choice"), true);
    });
  });

  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = () => {
      if (document.documentElement.dataset.themeMode === "system") {
        applyThemeMode("system", false);
      }
    };
    if (mq.addEventListener) mq.addEventListener("change", onSystemChange);
    else if (mq.addListener) mq.addListener(onSystemChange);
  }
}

const INITIAL_NODES = [
  {
    id: "AR-BUE-01",
    name: "Buenos Aires Edu Node",
    organization: "UNLP",
    country: "Argentina",
    configEpoch: "2026-01",
    locationPrivacy: "PUBLIC_EXACT",
    latitude: -34.9,
    longitude: -57.9,
    freqMinMhz: 1000,
    freqMaxMhz: 1600,
    minElevationDeg: 15,
    dishM: 3.0,
    modes: ["tracking", "drift_scan"],
    status: "ONLINE",
    clockPrecisionMs: 0.5,
    knownRfiBandsMhz: [{ minMhz: 1400, maxMhz: 1404, source: "enlace fijo local" }],
    localControls: {
      weatherInterlock: false,
      maintenanceLock: false,
      allowPublicData: true,
      maxDurationMin: 180,
      networkLink: "CONNECTED"
    }
  },
  {
    id: "ZA-CPT-01",
    name: "Cape Town Regional Node",
    organization: "SARAO Partner",
    country: "Sudáfrica",
    configEpoch: "2025-11",
    locationPrivacy: "PUBLIC_EXACT",
    latitude: -33.9,
    longitude: 18.4,
    freqMinMhz: 1200,
    freqMaxMhz: 1500,
    minElevationDeg: 15,
    dishM: 2.5,
    modes: ["tracking"],
    status: "ONLINE",
    clockPrecisionMs: 1.0,
    knownRfiBandsMhz: [{ minMhz: 1226, maxMhz: 1230, source: "armónico GNSS L2" }],
    localControls: {
      weatherInterlock: true, // Activo por defecto para demostrar rechazo soberano local
      maintenanceLock: false,
      allowPublicData: true,
      maxDurationMin: 360,
      networkLink: "CONNECTED"
    }
  },
  {
    id: "AU-PKS-01",
    name: "Parkes Regional Edu Node",
    organization: "Regional Radio Lab",
    country: "Australia",
    configEpoch: "2026-02",
    locationPrivacy: "PUBLIC_APPROXIMATE",
    latitude: -33.0,
    longitude: 148.2,
    freqMinMhz: 1200,
    freqMaxMhz: 1600,
    minElevationDeg: 15,
    dishM: 4.5,
    modes: ["tracking", "drift_scan"],
    status: "ONLINE",
    clockPrecisionMs: 0.4,
    knownRfiBandsMhz: [],
    localControls: {
      weatherInterlock: false,
      maintenanceLock: false,
      allowPublicData: true,
      maxDurationMin: 360,
      networkLink: "OFFLINE_STORE_FORWARD" // Enlace caído por defecto para demostrar Store-and-Forward
    }
  },
  {
    id: "CL-ATA-01",
    name: "Atacama High Plateau",
    organization: "Red Universitaria Andina",
    country: "Chile",
    configEpoch: "2026-01",
    locationPrivacy: "PUBLIC_EXACT",
    latitude: -23.0,
    longitude: -67.7,
    freqMinMhz: 1000,
    freqMaxMhz: 5000,
    minElevationDeg: 10,
    dishM: 6.0,
    modes: ["tracking", "drift_scan"],
    status: "ONLINE",
    clockPrecisionMs: 0.2,
    knownRfiBandsMhz: [],
    localControls: {
      weatherInterlock: false,
      maintenanceLock: false,
      allowPublicData: true,
      maxDurationMin: 360,
      networkLink: "CONNECTED"
    }
  },
  {
    id: "ES-MAD-01",
    name: "Madrid Independent SDR",
    organization: "Estación Independiente",
    country: "España",
    configEpoch: "2025-04",
    locationPrivacy: "PRIVATE",
    latitude: 40.4,
    longitude: -3.7,
    freqMinMhz: 100,
    freqMaxMhz: 300,
    minElevationDeg: 20,
    dishM: 1.8,
    modes: ["drift_scan", "solar_patrol"],
    status: "ONLINE",
    clockPrecisionMs: null, // Precisión de reloj no certificada (DESCONOCIDO)
    knownRfiBandsMhz: [{ minMhz: 144, maxMhz: 148, source: "banda radioaficionados 2 m" }],
    localControls: {
      weatherInterlock: false,
      maintenanceLock: false,
      allowPublicData: true,
      maxDurationMin: 90,
      networkLink: "CONNECTED"
    }
  },
  {
    id: "IN-PUN-01",
    name: "Pune VHF Solar Patrol",
    organization: "Consorcio Solar",
    country: "India",
    configEpoch: "2025-09",
    locationPrivacy: "PUBLIC_EXACT",
    latitude: 18.5,
    longitude: 73.9,
    freqMinMhz: 40,
    freqMaxMhz: 300,
    minElevationDeg: 15,
    dishM: 2.0,
    modes: ["solar_patrol", "drift_scan"],
    status: "ONLINE",
    clockPrecisionMs: 5.0,
    knownRfiBandsMhz: [{ minMhz: 148, maxMhz: 152, source: "transmisiones VHF urbanas" }],
    localControls: {
      weatherInterlock: false,
      maintenanceLock: false,
      allowPublicData: true,
      maxDurationMin: 180,
      networkLink: "CONNECTED"
    }
  },
  {
    id: "US-GVB-01",
    name: "Green Bank Edu Station",
    organization: "Programa Educativo",
    country: "EE. UU.",
    configEpoch: "2026-01",
    locationPrivacy: "PUBLIC_EXACT",
    latitude: 38.4,
    longitude: -79.8,
    freqMinMhz: 100,
    freqMaxMhz: 1600,
    minElevationDeg: 15,
    dishM: 3.0,
    modes: ["tracking", "solar_patrol", "drift_scan"],
    status: "ONLINE",
    clockPrecisionMs: 1.0,
    knownRfiBandsMhz: [],
    localControls: {
      weatherInterlock: false,
      maintenanceLock: false,
      allowPublicData: true,
      maxDurationMin: 30, // Límite educativo de política local
      networkLink: "CONNECTED"
    }
  }
];

const CAMPAIGNS = {
  hi_21cm: {
    id: "CAMP_HI_21CM",
    name: "Sondeo de hidrógeno neutro (HI 21 cm — 1420.4 MHz)",
    description:
      "Observación espectral independiente de la línea HI de 1420.405 MHz en el plano galáctico (región Sgr A*) para contraste multi-sitio y cobertura longitudinal.",
    dataPolicy: "PUBLIC",
    target: {
      name: "Plano Galáctico (Sgr A*)",
      frequencyMhz: 1420.4,
      raHours: 17.76,
      decDeg: -29.0,
      mode: "tracking",
      durationMin: 60,
      maxClockUncertaintyMs: 10.0
    }
  },
  solar_vhf: {
    id: "CAMP_SOLAR_VHF",
    name: "Patrulla solar continua 24 h (VHF 150 MHz)",
    description:
      "Seguimiento distribuido de ráfagas solares tipo II/III en 150 MHz rotando custodia entre estaciones en luz diurna y discriminando RFI local.",
    dataPolicy: "CAMPAIGN",
    target: {
      name: "Sol (ráfagas VHF)",
      frequencyMhz: 150.0,
      raHours: 16.5,
      decDeg: -21.8,
      mode: "solar_patrol",
      durationMin: 30,
      maxClockUncertaintyMs: 50.0
    }
  },
  pulsar_timing: {
    id: "CAMP_TIMING_L",
    name: "Temporización independiente en banda L (PSR B0329+54)",
    description:
      "Plegado de pulsos independiente en cada estación (sin correlación interferométrica) con marca de tiempo ≤ 2 ms para comparar perfiles y deriva de dispersión.",
    dataPolicy: "NETWORK",
    target: {
      name: "PSR B0329+54",
      frequencyMhz: 1400.0,
      raHours: 3.55,
      decDeg: 54.6,
      mode: "tracking",
      durationMin: 45,
      maxClockUncertaintyMs: 2.0
    }
  }
};

// Polígonos simplificados de masas continentales (coordenadas geográficas aproximadas, obra propia)
const CONTINENT_OUTLINES = [
  // América del Norte
  [[-165, 65], [-145, 70], [-125, 70], [-95, 68], [-82, 62], [-64, 52], [-55, 47], [-67, 44], [-75, 35], [-81, 25], [-88, 21], [-97, 22], [-97, 16], [-84, 9], [-78, 8], [-85, 11], [-105, 20], [-112, 29], [-124, 40], [-125, 49], [-136, 58], [-152, 60], [-165, 65]],
  // Groenlandia
  [[-52, 60], [-42, 65], [-20, 76], [-25, 82], [-50, 82], [-66, 76], [-56, 67], [-52, 60]],
  // América del Sur
  [[-78, 9], [-72, 11], [-62, 10], [-50, 1], [-35, -6], [-39, -15], [-42, -23], [-53, -34], [-65, -42], [-68, -54], [-74, -52], [-73, -38], [-71, -18], [-81, -5], [-78, 9]],
  // Europa
  [[-10, 36], [-9, 43], [-2, 43], [-4, 48], [2, 51], [8, 54], [10, 58], [5, 61], [16, 69], [30, 70], [42, 66], [42, 50], [32, 46], [26, 40], [22, 37], [16, 40], [12, 44], [5, 43], [-5, 36], [-10, 36]],
  // África
  [[-17, 15], [-13, 28], [-6, 36], [10, 37], [12, 33], [25, 32], [33, 31], [43, 12], [51, 12], [41, -2], [40, -15], [33, -26], [26, -34], [18, -34], [12, -18], [9, -2], [9, 4], [-5, 5], [-16, 11], [-17, 15]],
  // Asia
  [[32, 46], [42, 50], [42, 66], [68, 72], [105, 76], [140, 72], [172, 66], [162, 56], [141, 53], [135, 43], [129, 35], [122, 37], [121, 31], [114, 22], [108, 16], [104, 1], [98, 16], [90, 22], [80, 13], [77, 8], [68, 23], [60, 25], [56, 26], [49, 30], [44, 13], [35, 29], [27, 37], [32, 46]],
  // Australia
  [[114, -22], [122, -17], [131, -12], [136, -12], [142, -11], [146, -19], [153, -28], [150, -37], [141, -38], [131, -32], [115, -34], [113, -26], [114, -22]],
  // Antártida (borde norte esquemático)
  [[-180, -72], [-120, -73], [-60, -64], [-20, -71], [30, -70], [80, -67], [140, -67], [180, -72], [180, -89], [-180, -89], [-180, -72]]
];

// Estado de la aplicación
const state = {
  nodes: structuredClone(INITIAL_NODES),
  activeCampaignKey: "hi_21cm",
  selectedUtc: new Date(),
  request: null,
  matchResults: [],
  jobsByNode: {},
  cycleStage: "IDLE", // IDLE -> EVALUATED -> EXECUTED
  eventLog: []
};

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatUtcInputValue(date) {
  const d = new Date(date);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
}

function parseUtcInputValue(val) {
  if (!val) return new Date();
  const parsed = new Date(`${val}:00Z`);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

function formatHoursHms(hours) {
  if (hours === null || hours === undefined || Number.isNaN(hours)) return "DESCONOCIDO";
  const sign = hours < 0 ? "-" : "";
  const abs = Math.abs(hours);
  const h = Math.floor(abs);
  const m = Math.round((abs - h) * 60);
  if (m === 60) {
    return `${sign}${String(h + 1).padStart(2, "0")}h 00m`;
  }
  return `${sign}${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m`;
}

function formatSignedDeg(deg, digits = 1) {
  if (deg === null || deg === undefined || Number.isNaN(deg)) return "DESCONOCIDO";
  return `${deg >= 0 ? "+" : ""}${deg.toFixed(digits)}°`;
}

function appendLog(actor, message) {
  const stamp = new Date().toISOString().slice(11, 19) + "Z";
  state.eventLog.unshift({ stamp, actor, message });
  if (state.eventLog.length > 60) {
    state.eventLog.length = 60;
  }
  renderEventLog();
}

function buildCurrentCampaignObject() {
  const base = CAMPAIGNS[state.activeCampaignKey];
  const clockRaw = document.getElementById("target-clock-input").value.trim();
  const maxClock = clockRaw === "" ? null : Number(clockRaw);
  const durationMin = Math.max(5, Number(document.getElementById("target-duration-input").value) || 30);

  return {
    id: base.id,
    name: base.name,
    description: base.description,
    dataPolicy: document.getElementById("target-policy-select").value,
    target: {
      name: document.getElementById("target-name-input").value.trim() || base.target.name,
      frequencyMhz: Number(document.getElementById("target-freq-input").value) || base.target.frequencyMhz,
      raHours: Number(document.getElementById("target-ra-input").value),
      decDeg: Number(document.getElementById("target-dec-input").value),
      mode: document.getElementById("target-mode-select").value,
      durationMin,
      integrationSec: durationMin * 60,
      maxClockUncertaintyMs: Number.isNaN(maxClock) ? null : maxClock
    }
  };
}

function loadCampaignIntoForm(key) {
  state.activeCampaignKey = key;
  const camp = CAMPAIGNS[key];
  document.getElementById("camp-desc").textContent = camp.description;
  document.getElementById("target-name-input").value = camp.target.name;
  document.getElementById("target-ra-input").value = camp.target.raHours;
  document.getElementById("target-dec-input").value = camp.target.decDeg;
  document.getElementById("target-freq-input").value = camp.target.frequencyMhz;
  document.getElementById("target-mode-select").value = camp.target.mode;
  document.getElementById("target-duration-input").value = camp.target.durationMin;
  document.getElementById("target-clock-input").value = camp.target.maxClockUncertaintyMs ?? "";
  document.getElementById("target-policy-select").value = camp.dataPolicy;

  resetCycleState(false);
  recomputeAll();
  appendLog("COORDINATOR", `Campaña seleccionada: ${camp.id} (${camp.target.frequencyMhz} MHz, ${camp.target.mode}).`);
}

function resetCycleState(logAction = true) {
  state.jobsByNode = {};
  state.cycleStage = "IDLE";
  updateActionButtons();
  if (logAction) {
    appendLog("COORDINATOR", "Ciclo reiniciado; pendientes nuevas propuestas de coordinación.");
  }
}

function recomputeAll() {
  const campaign = buildCurrentCampaignObject();
  state.request = campaign;

  state.matchResults = state.nodes.map((node) =>
    FederationCoordinator.matchNodeForTarget(node, campaign.target, state.selectedUtc)
  );

  renderEphemerisSidebar();
  renderMatchingTable();
  renderElevationChart();
  renderGeoMap();
  renderSeparationTable();
  renderNodesTable();
  renderManifestPreview();
  updateActionButtons();
}

function updateActionButtons() {
  const jobs = Object.values(state.jobsByNode);
  const acceptedCount = jobs.filter((j) => j.status === "ACCEPTED").length;
  const queuedCount = jobs.filter((j) => j.status === "QUEUED_LOCAL").length;

  const execBtn = document.getElementById("btn-execute");
  const syncBtn = document.getElementById("btn-sync");

  execBtn.disabled = acceptedCount === 0;
  execBtn.textContent =
    acceptedCount > 0
      ? `2. Ejecutar localmente y validar QC (${acceptedCount})`
      : "2. Ejecutar localmente y validar QC";

  syncBtn.disabled = queuedCount === 0;
  syncBtn.textContent =
    queuedCount > 0
      ? `3. Sincronizar cola Store-and-Forward (${queuedCount})`
      : "3. Sincronizar cola Store-and-Forward";
}

function handleProposeAndEvaluate() {
  const campaign = buildCurrentCampaignObject();
  state.request = campaign;
  state.matchResults = state.nodes.map((node) =>
    FederationCoordinator.matchNodeForTarget(node, campaign.target, state.selectedUtc)
  );

  const proposals = FederationCoordinator.scheduleCampaign(state.nodes, campaign, state.selectedUtc);
  state.jobsByNode = {};

  if (proposals.length === 0) {
    appendLog("COORDINATOR", `Sin estaciones elegibles para ${campaign.target.name} en esta época UTC.`);
  } else {
    appendLog(
      "COORDINATOR",
      `Propuestas emitidas (${proposals.length}): ${proposals.map((p) => p.nodeId).join(", ")}.`
    );
  }

  proposals.forEach((proposal) => {
    const node = state.nodes.find((n) => n.id === proposal.nodeId);
    const evaluated = NodeAgentEngine.evaluateProposal(node, proposal);
    state.jobsByNode[node.id] = evaluated;

    if (evaluated.status === "ACCEPTED") {
      const offlineSuffix =
        node.localControls.networkLink === "OFFLINE_STORE_FORWARD"
          ? " (enlace caído: pasará a cola local)"
          : "";
      appendLog(node.id, `ACCEPTED — propuesta aceptada localmente${offlineSuffix}.`);
    } else {
      appendLog(node.id, `DECLINED — ${evaluated.declineReason}.`);
    }
  });

  state.cycleStage = "EVALUATED";
  recomputeAll();
}

function handleExecuteLocal() {
  const jobs = Object.values(state.jobsByNode);
  let executedCount = 0;

  jobs.forEach((job) => {
    if (job.status !== "ACCEPTED") return;
    const node = state.nodes.find((n) => n.id === job.nodeId);
    const updated = NodeAgentEngine.executeLocalJob(node, job);
    state.jobsByNode[node.id] = updated;
    executedCount += 1;

    if (updated.status === "PUBLISHED") {
      appendLog(node.id, `PUBLISHED — observación completada, QC=${updated.qcResult}, sincronizada con archivo.`);
    } else if (updated.status === "QUEUED_LOCAL") {
      appendLog(
        node.id,
        `QUEUED_LOCAL — ejecutada sin red (QC=${updated.qcResult}); retenida en cola Store-and-Forward.`
      );
    } else if (updated.status === "CANCELLED") {
      appendLog(node.id, `CANCELLED — ${updated.declineReason}.`);
    }
  });

  if (executedCount === 0) {
    appendLog("COORDINATOR", "No hay tareas en estado ACCEPTED para ejecutar.");
  }

  state.cycleStage = "EXECUTED";
  recomputeAll();
}

function handleSyncStoreForward() {
  const nodesById = Object.fromEntries(state.nodes.map((n) => [n.id, n]));
  const currentJobs = Object.values(state.jobsByNode);
  const result = NodeAgentEngine.syncQueuedJobs(nodesById, currentJobs);

  result.jobs.forEach((j) => {
    state.jobsByNode[j.nodeId] = j;
  });

  result.syncedIds.forEach((id) => {
    appendLog(id, "PUBLISHED — cola Store-and-Forward sincronizada tras recuperar enlace.");
  });

  result.stillOfflineIds.forEach((id) => {
    appendLog(
      id,
      "QUEUED_LOCAL — sigue sin enlace de red; cambie el enlace a 'Conectado' en la sección 4 para sincronizar."
    );
  });

  recomputeAll();
}

function renderEphemerisSidebar() {
  const utc = state.selectedUtc;
  const jd = AstroPosEngine.dateToJulianDate(utc);
  const gmstDeg = AstroPosEngine.calculateGMST(utc);
  const gmstHours = gmstDeg / 15.0;
  const subsolar = AstroPosEngine.calculateSubsolarPoint(utc);
  const queued = Object.values(state.jobsByNode).filter((j) => j.status === "QUEUED_LOCAL").length;

  document.getElementById("eph-utc").textContent = utc.toISOString().slice(0, 16).replace("T", " ") + " Z";
  document.getElementById("eph-jd").textContent = jd.toFixed(4);
  document.getElementById("eph-gmst").textContent = `${formatHoursHms(gmstHours)} (${gmstDeg.toFixed(1)}°)`;
  document.getElementById("eph-subsolar").textContent = `${formatSignedDeg(subsolar.latitudeDeg)}, ${formatSignedDeg(subsolar.longitudeDeg)}`;
  document.getElementById("eph-counts").textContent = `${state.nodes.length} nodos · ${queued} en cola`;
}

function renderMatchingTable() {
  const tbody = document.getElementById("matching-tbody");
  const summary = document.getElementById("match-summary");

  let matchCount = 0;
  let condCount = 0;
  let noMatchCount = 0;
  let acceptedCount = 0;
  let declinedCount = 0;
  let queuedCount = 0;
  let publishedCount = 0;

  const rowsHtml = state.matchResults
    .map((m) => {
      if (m.matchType === "MATCH") matchCount += 1;
      else if (m.matchType === "CONDITIONAL") condCount += 1;
      else noMatchCount += 1;

      const node = state.nodes.find((n) => n.id === m.nodeId);
      const job = state.jobsByNode[m.nodeId];

      if (job) {
        if (job.status === "ACCEPTED") acceptedCount += 1;
        if (job.status === "DECLINED" || job.status === "CANCELLED") declinedCount += 1;
        if (job.status === "QUEUED_LOCAL") queuedCount += 1;
        if (job.status === "PUBLISHED") publishedCount += 1;
      }

      const coordClass =
        m.matchType === "MATCH" ? "st-ok" : m.matchType === "CONDITIONAL" ? "st-warn" : "st-muted";

      let localStatusText = m.eligible ? "Sin evaluar" : "—";
      let localStatusClass = "st-muted";
      if (job) {
        localStatusText = job.status;
        if (job.status === "ACCEPTED" || job.status === "PUBLISHED") localStatusClass = "st-ok";
        else if (job.status === "QUEUED_LOCAL") localStatusClass = "st-info";
        else if (job.status === "DECLINED" || job.status === "CANCELLED") localStatusClass = "st-err";
        else localStatusClass = "st-warn";
      }

      let qcText = job ? job.qcResult : "—";
      let qcClass = "st-muted";
      if (job) {
        if (job.qcResult === "PASS") qcClass = "st-ok";
        else if (job.qcResult === "WARN_LOCAL_RFI") qcClass = "st-warn";
      }

      const notes = [];
      m.issues.forEach((txt) => notes.push(txt));
      m.warnings.forEach((txt) => notes.push(`Advertencia: ${txt}`));
      if (job && job.declineReason) {
        notes.push(`Decisión local: ${job.declineReason}`);
      } else if (job && job.status === "QUEUED_LOCAL") {
        notes.push("Validada localmente sin red; pendiente de sincronización Store-and-Forward.");
      } else if (job && job.status === "PUBLISHED") {
        notes.push("Sincronizada con el archivo federado.");
      } else if (job && job.status === "ACCEPTED") {
        const netHint =
          node.localControls.networkLink === "OFFLINE_STORE_FORWARD"
            ? "Aceptada localmente (sin red; ejecutará offline)."
            : "Aceptada por política e interlocks locales.";
        notes.push(netHint);
      } else if (m.eligible && !job) {
        if (node.localControls.weatherInterlock) {
          notes.push("Interlock meteorológico local activo (rechazará al proponer).");
        } else if (node.localControls.maintenanceLock) {
          notes.push("Mantenimiento local activo (rechazará al proponer).");
        } else if (node.localControls.maxDurationMin < state.request.target.durationMin) {
          notes.push(`Política local limitada a ${node.localControls.maxDurationMin} min.`);
        } else if (node.localControls.networkLink === "OFFLINE_STORE_FORWARD") {
          notes.push("Enlace de red caído (operará en Store-and-Forward).");
        } else {
          notes.push("Capacidades compatibles; listo para recibir propuesta.");
        }
      }

      const lstStr = m.lstHours !== null ? `${formatHoursHms(m.lstHours)}` : "—";
      const haStr = m.haHours !== null ? `H ${m.haHours >= 0 ? "+" : ""}${m.haHours.toFixed(1)}h` : "";
      const altStr = m.altitudeDeg !== null ? `${formatSignedDeg(m.altitudeDeg)}` : "—";
      const azStr = m.azimuthDeg !== null ? `Az ${m.azimuthDeg.toFixed(1)}°` : "";

      return `
        <tr>
          <td>
            <span class="station-id">${escapeHtml(node.id)}</span>
            <span class="station-sub">${escapeHtml(node.name)} (${escapeHtml(node.country)})</span>
          </td>
          <td class="num-right">
            ${escapeHtml(lstStr)}<br>
            <span class="st-muted">${escapeHtml(haStr)}</span>
          </td>
          <td class="num-right">
            ${escapeHtml(altStr)}<br>
            <span class="st-muted">${escapeHtml(azStr)}</span>
          </td>
          <td><span class="st ${coordClass}">${escapeHtml(m.matchType)}</span></td>
          <td><span class="st ${localStatusClass}">${escapeHtml(localStatusText)}</span></td>
          <td><span class="st ${qcClass}">${escapeHtml(qcText)}</span></td>
          <td>
            <ul class="reason-list">
              ${notes.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}
            </ul>
          </td>
        </tr>
      `;
    })
    .join("");

  tbody.innerHTML = rowsHtml;

  summary.innerHTML = `
    <span>Coordinador: <strong>${matchCount}</strong> MATCH · <strong>${condCount}</strong> CONDITIONAL · <strong>${noMatchCount}</strong> NO_MATCH</span>
    <span>Nodos: <strong>${acceptedCount}</strong> aceptadas · <strong>${declinedCount}</strong> rechazadas · <strong>${queuedCount}</strong> en cola local · <strong>${publishedCount}</strong> publicadas</span>
  `;
}

function renderEventLog() {
  const ol = document.getElementById("event-log");
  const countEl = document.getElementById("log-count");
  countEl.textContent = String(state.eventLog.length);

  if (state.eventLog.length === 0) {
    ol.innerHTML = "<li>Sin eventos registrados todavía.</li>";
    return;
  }

  ol.innerHTML = state.eventLog
    .map(
      (ev) =>
        `<li><span class="log-time">[${escapeHtml(ev.stamp)}]</span> <span class="log-actor">${escapeHtml(ev.actor)}</span> — ${escapeHtml(ev.message)}</li>`
    )
    .join("");
}

function setupHiDpiCanvas(canvas, logicalW, logicalH) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(logicalW * dpr);
  canvas.height = Math.round(logicalH * dpr);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

function renderElevationChart() {
  const canvas = document.getElementById("elevationCanvas");
  const legendEl = document.getElementById("elevation-legend");
  if (!canvas) return;

  const W = 900;
  const H = 310;
  const ctx = setupHiDpiCanvas(canvas, W, H);
  const pal = getCanvasPalette();

  const pad = { left: 54, right: 20, top: 20, bottom: 40 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  // Fondo
  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, W, H);

  // Grilla horizontal (0° a 90° cada 15°)
  ctx.font = '11px "DejaVu Sans Mono", Consolas, monospace';
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let alt = 0; alt <= 90; alt += 15) {
    const y = pad.top + plotH * (1 - alt / 90);
    ctx.strokeStyle = alt === 15 ? pal.maskLine : pal.grid;
    ctx.lineWidth = alt === 15 ? 1.1 : 1;
    ctx.setLineDash(alt === 15 ? [5, 4] : []);
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(pad.left + plotW, y);
    ctx.stroke();

    ctx.fillStyle = alt === 15 ? pal.maskLine : pal.textMuted;
    ctx.fillText(`${alt}°`, pad.left - 8, y);
  }
  ctx.setLineDash([]);

  // Grilla vertical (00h a 24h UTC cada 2h)
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  for (let hr = 0; hr <= 24; hr += 2) {
    const x = pad.left + (hr / 24) * plotW;
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, pad.top);
    ctx.lineTo(x, pad.top + plotH);
    ctx.stroke();

    ctx.fillStyle = pal.textMuted;
    ctx.fillText(`${String(hr).padStart(2, "0")}h`, x, pad.top + plotH + 8);
  }

  // Etiquetas de ejes
  ctx.fillStyle = pal.text;
  ctx.font = '11.5px "DejaVu Sans Mono", Consolas, monospace';
  ctx.fillText("Hora UTC (00:00 – 24:00)", pad.left + plotW / 2, H - 15);

  ctx.save();
  ctx.translate(15, pad.top + plotH / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("Altura (°)", 0, 0);
  ctx.restore();

  // Marco del gráfico
  ctx.strokeStyle = pal.axis;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(pad.left, pad.top, plotW, plotH);

  // Filtrar estaciones que cubren la frecuencia solicitada
  const fReq = state.request.target.frequencyMhz;
  const bandNodes = state.nodes.filter((n) => fReq >= n.freqMinMhz && fReq <= n.freqMaxMhz);

  const legendItems = [];

  if (bandNodes.length === 0) {
    ctx.fillStyle = pal.textMuted;
    ctx.font = '13px "Palatino Linotype", Georgia, serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      `Ninguna estación registrada cubre ${fReq} MHz en esta red.`,
      pad.left + plotW / 2,
      pad.top + plotH / 2
    );
  } else {
    bandNodes.forEach((node, idx) => {
      const color = pal.stationCurves[idx % pal.stationCurves.length];
      const vis = AstroPosEngine.compute24hVisibility(node, state.request.target, state.selectedUtc, 20);

      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      let penDown = false;

      vis.samples.forEach((pt) => {
        if (pt.altitudeDeg < 0) {
          penDown = false;
          return;
        }
        const x = pad.left + (pt.hourUtc / 24) * plotW;
        const y = pad.top + plotH * (1 - Math.min(90, pt.altitudeDeg) / 90);
        if (!penDown) {
          ctx.moveTo(x, y);
          penDown = true;
        } else {
          ctx.lineTo(x, y);
        }
      });
      ctx.stroke();

      const maxLabel = vis.maxAltitudeDeg > 0 ? `máx ${vis.maxAltitudeDeg.toFixed(0)}°` : "no visible";
      legendItems.push(
        `<span class="legend-item"><span class="legend-swatch" style="background:${color}"></span>${escapeHtml(node.id)} (${vis.visibleHours.toFixed(1)} h ≥ ${node.minElevationDeg}°, ${maxLabel})</span>`
      );
    });
  }

  // Marcador vertical de la época UTC actual
  const utcHours = state.selectedUtc.getUTCHours() + state.selectedUtc.getUTCMinutes() / 60;
  const markerX = pad.left + (utcHours / 24) * plotW;
  ctx.strokeStyle = pal.text;
  ctx.lineWidth = 1.4;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(markerX, pad.top);
  ctx.lineTo(markerX, pad.top + plotH);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = pal.text;
  ctx.font = '11px "DejaVu Sans Mono", Consolas, monospace';
  ctx.textAlign = utcHours > 20 ? "right" : "left";
  ctx.textBaseline = "top";
  ctx.fillText(
    `UTC ${String(state.selectedUtc.getUTCHours()).padStart(2, "0")}:${String(state.selectedUtc.getUTCMinutes()).padStart(2, "0")}`,
    utcHours > 20 ? markerX - 5 : markerX + 5,
    pad.top + 5
  );

  legendEl.innerHTML = legendItems.length
    ? legendItems.join("")
    : `<span class="st-muted">Sin estaciones en banda para ${escapeHtml(fReq)} MHz.</span>`;
}

function renderGeoMap() {
  const canvas = document.getElementById("geoCanvas");
  const privacyNote = document.getElementById("geo-privacy-note");
  if (!canvas) return;

  const W = 900;
  const H = 390;
  const ctx = setupHiDpiCanvas(canvas, W, H);
  const pal = getCanvasPalette();

  const pad = { left: 42, right: 16, top: 16, bottom: 28 };
  const mapW = W - pad.left - pad.right;
  const mapH = H - pad.top - pad.bottom;

  const projX = (lon) => pad.left + ((lon + 180) / 360) * mapW;
  const projY = (lat) => pad.top + ((90 - lat) / 180) * mapH;

  // Fondo marino neutro
  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = pal.ocean;
  ctx.fillRect(pad.left, pad.top, mapW, mapH);

  // Continentes esquemáticos
  ctx.fillStyle = pal.landFill;
  ctx.strokeStyle = pal.landStroke;
  ctx.lineWidth = 1;
  CONTINENT_OUTLINES.forEach((poly) => {
    ctx.beginPath();
    poly.forEach(([lon, lat], i) => {
      const x = projX(lon);
      const y = projY(lat);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });

  // Sombreado de hemisferio nocturno y curva de terminador solar real
  const term = AstroPosEngine.calculateTerminatorCurve(state.selectedUtc, 3);
  const subLat = term.subsolar.latitudeDeg;

  ctx.save();
  ctx.beginPath();
  ctx.rect(pad.left, pad.top, mapW, mapH);
  ctx.clip();

  ctx.fillStyle = pal.nightShade;
  ctx.beginPath();
  const nightPoleY = subLat >= 0 ? projY(-90) : projY(90);
  ctx.moveTo(projX(-180), nightPoleY);
  term.points.forEach((pt) => {
    ctx.lineTo(projX(pt.lon), projY(pt.lat));
  });
  ctx.lineTo(projX(180), nightPoleY);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = pal.terminator;
  ctx.lineWidth = 1.2;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  term.points.forEach((pt, idx) => {
    const x = projX(pt.lon);
    const y = projY(pt.lat);
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // Graticula de meridianos y paralelos cada 30°
  ctx.font = '10.5px "DejaVu Sans Mono", Consolas, monospace';
  for (let lon = -180; lon <= 180; lon += 30) {
    const x = projX(lon);
    ctx.strokeStyle = lon === 0 ? pal.gridMajor : pal.gridMinor;
    ctx.lineWidth = lon === 0 ? 1 : 0.8;
    ctx.beginPath();
    ctx.moveTo(x, pad.top);
    ctx.lineTo(x, pad.top + mapH);
    ctx.stroke();

    if (lon % 60 === 0) {
      ctx.fillStyle = pal.textMuted;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      const lbl = lon === 0 ? "0°" : `${lon > 0 ? "+" : ""}${lon}°`;
      ctx.fillText(lbl, x, pad.top + mapH + 6);
    }
  }

  for (let lat = -60; lat <= 60; lat += 30) {
    const y = projY(lat);
    ctx.strokeStyle = lat === 0 ? pal.gridMajor : pal.gridMinor;
    ctx.lineWidth = lat === 0 ? 1 : 0.8;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(pad.left + mapW, y);
    ctx.stroke();

    ctx.fillStyle = pal.textMuted;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    const lbl = lat === 0 ? "0°" : `${lat > 0 ? "+" : ""}${lat}°`;
    ctx.fillText(lbl, pad.left - 6, y);
  }

  // Marco exterior del mapa
  ctx.strokeStyle = pal.axis;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(pad.left, pad.top, mapW, mapH);

  // Punto subsolar
  const sunX = projX(term.subsolar.longitudeDeg);
  const sunY = projY(term.subsolar.latitudeDeg);
  ctx.strokeStyle = pal.sunRing;
  ctx.fillStyle = pal.sunFill;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = pal.sunRing;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = '10.5px "DejaVu Sans Mono", Consolas, monospace';
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("Sol", sunX + 8, sunY);

  // Estaciones públicas (respetando LocationPrivacy.PRIVATE)
  const privateIds = [];
  const matchById = Object.fromEntries(state.matchResults.map((m) => [m.nodeId, m]));

  state.nodes.forEach((node) => {
    if (node.locationPrivacy === "PRIVATE") {
      privateIds.push(node.id);
      return;
    }

    const lat = node.locationPrivacy === "PUBLIC_APPROXIMATE" ? Math.round(node.latitude * 2) / 2 : node.latitude;
    const lon = node.locationPrivacy === "PUBLIC_APPROXIMATE" ? Math.round(node.longitude * 2) / 2 : node.longitude;
    const x = projX(lon);
    const y = projY(lat);

    const match = matchById[node.id];
    const hasLocalBlock =
      node.localControls.weatherInterlock ||
      node.localControls.maintenanceLock ||
      node.localControls.networkLink === "OFFLINE_STORE_FORWARD";

    let dotColor = pal.dotOnline;
    if (hasLocalBlock) dotColor = pal.dotBlocked;
    else if (match && match.eligible) dotColor = pal.dotEligible;

    if (node.locationPrivacy === "PUBLIC_APPROXIMATE") {
      ctx.strokeStyle = dotColor;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = dotColor;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = pal.dotStroke;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Posición de etiqueta sin colisión entre AR-BUE-01 y CL-ATA-01
    let dx = 8;
    let dy = 0;
    let align = "left";
    if (node.id === "CL-ATA-01") {
      dx = -8;
      dy = -4;
      align = "right";
    } else if (node.id === "AR-BUE-01") {
      dx = 8;
      dy = 6;
      align = "left";
    } else if (node.id === "AU-PKS-01") {
      dx = -8;
      dy = -6;
      align = "right";
    }

    ctx.font = 'bold 11px "DejaVu Sans Mono", Consolas, monospace';
    ctx.fillStyle = pal.text;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    const tag = node.locationPrivacy === "PUBLIC_APPROXIMATE" ? `${node.id} (≈)` : node.id;
    ctx.fillText(tag, x + dx, y + dy);
  });

  privacyNote.textContent = privateIds.length
    ? `Omitidas por privacidad PRIVATE: ${privateIds.join(", ")}`
    : "";
}

function renderSeparationTable() {
  const tbody = document.getElementById("separation-tbody");
  const eligibleIds = state.matchResults.filter((m) => m.eligible).map((m) => m.nodeId);

  if (eligibleIds.length < 2) {
    tbody.innerHTML = `<tr><td colspan="4" class="st-muted">Se requieren al menos 2 estaciones elegibles en esta época UTC para comparar separaciones multi-sitio (actualmente: ${eligibleIds.length}). Pruebe avanzar/retroceder la hora UTC con los botones -3 h / +3 h.</td></tr>`;
    return;
  }

  const pairs = FederationCoordinator.computeSiteSeparations(state.nodes, eligibleIds);
  tbody.innerHTML = pairs
    .map((p) => {
      const distCell = p.redacted
        ? `<span class="st-muted">OMITIDA</span>`
        : `${p.approximate ? "≈ " : ""}${p.distanceKm.toLocaleString("es-AR")} km`;
      const dLonCell = p.redacted ? `<span class="st-muted">OMITIDA</span>` : `${p.deltaLonDeg.toFixed(1)}°`;
      return `
        <tr>
          <td class="mono">${escapeHtml(p.nodeA)} ↔ ${escapeHtml(p.nodeB)}</td>
          <td class="num-right">${distCell}</td>
          <td class="num-right">${dLonCell}</td>
          <td>${escapeHtml(p.note)}</td>
        </tr>
      `;
    })
    .join("");
}

function renderNodesTable() {
  const tbody = document.getElementById("nodes-tbody");

  tbody.innerHTML = state.nodes
    .map((n) => {
      let locDisplay;
      if (n.locationPrivacy === "PRIVATE") {
        locDisplay = `<span class="st-muted mono">PRIVATE</span><br><span class="station-sub">redactada en público</span>`;
      } else if (n.locationPrivacy === "PUBLIC_APPROXIMATE") {
        const latR = Math.round(n.latitude * 2) / 2;
        const lonR = Math.round(n.longitude * 2) / 2;
        locDisplay = `<span class="mono">APPROX (±0.5°)</span><br><span class="num">≈ ${formatSignedDeg(latR)}, ${formatSignedDeg(lonR)}</span>`;
      } else {
        locDisplay = `<span class="mono">PUBLIC_EXACT</span><br><span class="num">${formatSignedDeg(n.latitude)}, ${formatSignedDeg(n.longitude)}</span>`;
      }

      const clockStr = n.clockPrecisionMs === null ? `<span class="st st-warn">DESCONOCIDO</span>` : `±${n.clockPrecisionMs} ms`;
      const rfiStr =
        n.knownRfiBandsMhz.length > 0
          ? n.knownRfiBandsMhz.map((b) => `${b.minMhz}–${b.maxMhz} MHz (${b.source})`).join("; ")
          : "Ninguno";

      return `
        <tr>
          <td>
            <span class="station-id">${escapeHtml(n.id)}</span>
            <span class="station-sub">${escapeHtml(n.name)} (${escapeHtml(n.country)})</span>
            <span class="station-sub mono">${escapeHtml(n.configEpoch)} · ${n.dishM.toFixed(1)} m</span>
          </td>
          <td>${locDisplay}</td>
          <td>
            <span class="num">${n.freqMinMhz}–${n.freqMaxMhz} MHz</span><br>
            <span class="station-sub mono">${escapeHtml(n.modes.join(", "))} · el ≥ ${n.minElevationDeg}°</span>
          </td>
          <td class="num-right">
            ${clockStr}<br>
            <span class="station-sub">máx. ${n.localControls.maxDurationMin} min</span>
          </td>
          <td>${escapeHtml(rfiStr)}</td>
          <td>
            <div class="control-stack">
              <label for="ctrl-weather-${escapeHtml(n.id)}">
                <input id="ctrl-weather-${escapeHtml(n.id)}" name="weather_${escapeHtml(n.id)}" type="checkbox" data-node="${escapeHtml(n.id)}" data-ctrl="weatherInterlock" ${n.localControls.weatherInterlock ? "checked" : ""}>
                Interlock clima
              </label>
              <label for="ctrl-maint-${escapeHtml(n.id)}">
                <input id="ctrl-maint-${escapeHtml(n.id)}" name="maint_${escapeHtml(n.id)}" type="checkbox" data-node="${escapeHtml(n.id)}" data-ctrl="maintenanceLock" ${n.localControls.maintenanceLock ? "checked" : ""}>
                Mantenimiento
              </label>
              <select id="ctrl-net-${escapeHtml(n.id)}" name="net_${escapeHtml(n.id)}" class="inline-select" aria-label="Enlace de red de ${escapeHtml(n.id)}" data-node="${escapeHtml(n.id)}" data-ctrl="networkLink">
                <option value="CONNECTED" ${n.localControls.networkLink === "CONNECTED" ? "selected" : ""}>Red: Conectada</option>
                <option value="OFFLINE_STORE_FORWARD" ${n.localControls.networkLink === "OFFLINE_STORE_FORWARD" ? "selected" : ""}>Red: Sin enlace</option>
              </select>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

function renderManifestPreview() {
  const pre = document.getElementById("manifest-preview");
  const manifest = FederationCoordinator.buildPublicManifest(
    state.request,
    state.nodes,
    state.matchResults,
    Object.values(state.jobsByNode),
    state.selectedUtc
  );
  pre.textContent = JSON.stringify(manifest, null, 2);
}

function exportCampaignManifest() {
  const manifest = FederationCoordinator.buildPublicManifest(
    state.request,
    state.nodes,
    state.matchResults,
    Object.values(state.jobsByNode),
    state.selectedUtc
  );
  const blob = new Blob([JSON.stringify(manifest, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `ron_manifest_${state.request.id}_${state.selectedUtc.toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  appendLog("COORDINATOR", `Manifiesto público exportado (${a.download}).`);
}

async function copyManifestToClipboard() {
  const feedback = document.getElementById("copy-feedback");
  const text = document.getElementById("manifest-preview").textContent;
  try {
    await navigator.clipboard.writeText(text);
    feedback.textContent = "JSON copiado al portapapeles.";
    setTimeout(() => {
      feedback.textContent = "";
    }, 2500);
  } catch {
    feedback.textContent = "No fue posible acceder al portapapeles en este contexto.";
  }
}

function attachEventListeners() {
  const campaignSelect = document.getElementById("campaign-selector");
  campaignSelect.innerHTML = Object.keys(CAMPAIGNS)
    .map((k) => `<option value="${escapeHtml(k)}">${escapeHtml(CAMPAIGNS[k].name)}</option>`)
    .join("");

  campaignSelect.addEventListener("change", (e) => {
    loadCampaignIntoForm(e.target.value);
  });

  const utcInput = document.getElementById("utc-input");
  utcInput.value = formatUtcInputValue(state.selectedUtc);
  utcInput.addEventListener("change", (e) => {
    state.selectedUtc = parseUtcInputValue(e.target.value);
    resetCycleState(false);
    recomputeAll();
  });

  document.getElementById("utc-minus-btn").addEventListener("click", () => {
    state.selectedUtc = new Date(state.selectedUtc.getTime() - 3 * 3600000);
    utcInput.value = formatUtcInputValue(state.selectedUtc);
    resetCycleState(false);
    recomputeAll();
  });

  document.getElementById("utc-now-btn").addEventListener("click", () => {
    state.selectedUtc = new Date();
    utcInput.value = formatUtcInputValue(state.selectedUtc);
    resetCycleState(false);
    recomputeAll();
  });

  document.getElementById("utc-plus-btn").addEventListener("click", () => {
    state.selectedUtc = new Date(state.selectedUtc.getTime() + 3 * 3600000);
    utcInput.value = formatUtcInputValue(state.selectedUtc);
    resetCycleState(false);
    recomputeAll();
  });

  document.getElementById("solar-sync-btn").addEventListener("click", () => {
    const sun = AstroPosEngine.calculateSubsolarPoint(state.selectedUtc);
    document.getElementById("target-ra-input").value = sun.raHours.toFixed(2);
    document.getElementById("target-dec-input").value = sun.decDeg.toFixed(1);
    resetCycleState(false);
    recomputeAll();
    appendLog("COORDINATOR", `Coordenadas actualizadas a efeméride solar UTC (α=${sun.raHours.toFixed(2)}h, δ=${formatSignedDeg(sun.decDeg)}).`);
  });

  const editableIds = [
    "target-name-input",
    "target-ra-input",
    "target-dec-input",
    "target-freq-input",
    "target-mode-select",
    "target-duration-input",
    "target-clock-input",
    "target-policy-select"
  ];
  editableIds.forEach((id) => {
    document.getElementById(id).addEventListener("change", () => {
      resetCycleState(false);
      recomputeAll();
    });
  });

  document.getElementById("btn-propose").addEventListener("click", handleProposeAndEvaluate);
  document.getElementById("btn-execute").addEventListener("click", handleExecuteLocal);
  document.getElementById("btn-sync").addEventListener("click", handleSyncStoreForward);
  document.getElementById("btn-reset").addEventListener("click", () => {
    resetCycleState(true);
    recomputeAll();
  });

  document.getElementById("export-campaign-btn").addEventListener("click", exportCampaignManifest);
  document.getElementById("copy-manifest-btn").addEventListener("click", copyManifestToClipboard);

  // Delegación de eventos para los controles soberanos locales en la tabla de estaciones
  document.getElementById("nodes-tbody").addEventListener("change", (e) => {
    const target = e.target;
    const nodeId = target.getAttribute("data-node");
    const ctrl = target.getAttribute("data-ctrl");
    if (!nodeId || !ctrl) return;

    const node = state.nodes.find((n) => n.id === nodeId);
    if (!node) return;

    if (ctrl === "weatherInterlock" || ctrl === "maintenanceLock") {
      node.localControls[ctrl] = Boolean(target.checked);
      const label = ctrl === "weatherInterlock" ? "Interlock meteorológico" : "Bloqueo de mantenimiento";
      appendLog(node.id, `${label} ${target.checked ? "ACTIVADO" : "desactivado"} localmente.`);
    } else if (ctrl === "networkLink") {
      node.localControls.networkLink = target.value;
      appendLog(
        node.id,
        target.value === "CONNECTED"
          ? "Enlace de red restablecido (listo para sincronizar cola Store-and-Forward)."
          : "Enlace de red desconectado (modo Store-and-Forward activo)."
      );
    }

    recomputeAll();
  });

  window.addEventListener("resize", () => {
    renderElevationChart();
    renderGeoMap();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeSwitcher();
  attachEventListeners();
  loadCampaignIntoForm(state.activeCampaignKey);
});
