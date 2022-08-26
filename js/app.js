/**
 * app.js — Interfaz operativa local para radio-observatory-network.
 * Pure vanilla JS, sin dependencias CDN ni librerías externas.
 */

const THEME_STORAGE_KEY = "ron-theme";
const LANG_STORAGE_KEY = "ron-lang";

const I18N = {
  es: {
    page_title: "radio-observatory-network — Registro y planificador federado de observatorios",
    kicker: "REGISTRO FEDERADO Y PLANIFICADOR DE CAMPAÑAS RADIOASTRONÓMICAS",
    lang_group_aria: "Idioma",
    theme_group_aria: "Tema de color",
    theme_system: "Sistema",
    theme_dark: "Oscuro",
    theme_light: "Claro",
    meta_offline: "Sin dependencias externas (offline)",
    subtitle: "Coordinación distribuida de observatorios radioastronómicos independientes mediante perfiles de capacidad versionados, soberanía local de ejecución y sincronización Store-and-Forward.",
    scope_note: "<strong>Principio de diseño:</strong> una red de radiotelescopios independientes <strong>no constituye un interferómetro</strong> ni requiere coherencia de fase ni correlador VLBI. El coordinador propone; cada observatorio evalúa sus interlocks, clima y política local antes de aceptar o ejecutar.",
    sidebar_aria: "Índice y efeméride UTC",
    toc_aria: "Índice de secciones",
    toc_heading: "Índice",
    toc_1: "Campaña y solicitud",
    toc_2: "Emparejamiento y ciclo local",
    toc_3: "Cobertura 24 h y geografía",
    toc_4: "Registro y control local",
    toc_5: "Manifiesto público JSON",
    toc_6: "Arquitectura y CLI",
    eph_heading: "Referencia astrométrica",
    eph_utc_label: "Época UTC",
    eph_jd_label: "Fecha Juliana (JD)",
    eph_subsolar_label: "Punto subsolar",
    eph_counts_label: "Nodos / Cola local",
    sec1_title: "Campaña y parámetros de solicitud",
    sec1_lead: "Seleccione una campaña de referencia o modifique los parámetros de solicitud y la época UTC para comprobar en tiempo real qué estaciones cubren frecuencia, modo, visibilidad sobre el horizonte y tolerancia temporal.",
    req_legend: "Parámetros de ObservationRequest",
    lbl_preset: "Campaña predefinida",
    lbl_utc: "Época de planificación (UTC)",
    btn_minus_title: "Retroceder 3 horas UTC",
    btn_now: "Ahora",
    btn_now_title: "Fijar a la hora UTC actual",
    btn_plus_title: "Avanzar 3 horas UTC",
    lbl_target: "Radiofuente / objetivo",
    lbl_ra: "Ascensión recta α (h)",
    lbl_dec: "Declinación δ (°)",
    lbl_freq: "Frecuencia central (MHz)",
    lbl_mode: "Modo requerido",
    lbl_duration: "Duración solicitada (min)",
    lbl_clock: "Reloj máx. (ms)",
    ph_no_req: "Sin requisito",
    lbl_policy: "Política de datos",
    lbl_solar_eph: "Efeméride solar",
    btn_solar_sync: "Cargar α/δ solar UTC",
    btn_propose: "1. Proponer y evaluar soberanía local",
    btn_execute: "2. Ejecutar localmente y validar QC",
    btn_sync: "3. Sincronizar cola Store-and-Forward",
    btn_reset: "Reiniciar ciclo",
    sec2_title: "Evaluación de capacidades y ciclo Store-and-Forward",
    sec2_lead: 'Cada fila muestra la evaluación auditable del coordinador (<code class="mono">MATCH</code>, <code class="mono">CONDITIONAL</code>, <code class="mono">NO_MATCH</code>) y la decisión independiente del agente local (<code class="mono">ron-node</code>). Las estaciones desconectadas de Internet ejecutan y validan localmente reteniendo su manifiesto en <code class="mono">QUEUED_LOCAL</code>.',
    th_station: "Estación",
    th_coordinator: "Coordinador",
    th_agent: "Agente local",
    th_qc: "QC local",
    th_notes: "Motivo / observaciones",
    log_summary_prefix: "Bitácora de decisiones de federación (",
    log_summary_suffix: " eventos)",
    sec3_title: "Cobertura longitudinal 24 h y diversidad geográfica",
    sec3_lead: "Visibilidad sobre el horizonte durante las 24 horas UTC del día seleccionado para todas las estaciones cuya banda de frecuencia cubre la solicitud, distribución geográfica pública con terminador solar real y separación geodésica entre sitios para contrastar interferencia local (RFI).",
    elev_canvas_aria: "Curvas de elevación 24 horas UTC por estación",
    fig31_cap: "<strong>Figura 3.1.</strong> Altura sobre el horizonte (0°–90°) durante 24 h UTC para los nodos cuya cobertura espectral incluye la frecuencia solicitada. La línea horizontal punteada marca la máscara de horizonte nominal (15°) y la línea vertical señala la época UTC seleccionada.",
    geo_canvas_aria: "Mapa equirectangular de estaciones públicas y terminador solar UTC",
    leg_eligible: "Elegible / Condicional",
    leg_online: "En línea (no elegible en esta época)",
    leg_blocked: "Interlock local / Sin red",
    leg_terminator: "Terminador solar UTC (zona sombreada: noche)",
    fig32_cap: '<strong>Figura 3.2.</strong> Proyección equirectangular de estaciones con privacidad <code class="mono">PUBLIC_EXACT</code> o <code class="mono">PUBLIC_APPROXIMATE</code>. Las estaciones con política <code class="mono">PRIVATE</code> no se representan en el mapa público. No se trazan líneas de base interferométricas porque la red opera con observaciones independientes.',
    sep_heading: "Separación geodésica entre estaciones participantes (discriminación de RFI local)",
    th_pair: "Par de estaciones",
    th_dist: "Distancia de gran círculo",
    th_dlon: "Separación longitudinal Δλ",
    th_priv_note: "Observación de privacidad / alcance",
    sep_footnote: "Una detección coincidente en estaciones separadas por miles de kilómetros reduce la hipótesis de RFI local, pero la correlación multi-sitio <strong>no demuestra automáticamente origen astronómico</strong> ni constituye interferometría coherente en fase.",
    sec4_title: "Registro de estaciones y controles locales soberanos",
    sec4_lead: "Cada observatorio mantiene sus propios interlocks físicos, límites de política, bandas de RFI local y estado de enlace a Internet. Modifique los controles locales de cualquier estación para comprobar que su agente local prevalece sobre la propuesta del coordinador.",
    th_station_epoch: "Estación / Época",
    th_priv_loc: "Privacidad / Ubicación",
    th_band_modes: "Banda y modos",
    th_clock_max: "Reloj / Máx.",
    th_rfi: "RFI local",
    th_local_ctrl: "Control local",
    sec5_title: "Manifiesto público de campaña (JSON)",
    sec5_lead: 'Exportación reproducible del estado actual de campaña y nodos. Las ubicaciones <code class="mono">PRIVATE</code> se omiten explícitamente (<code class="mono">null</code> + <code class="mono">location_redacted: true</code>) y las <code class="mono">PUBLIC_APPROXIMATE</code> se redondean a 0.5°.',
    btn_export: "Descargar manifiesto JSON",
    btn_copy: "Copiar JSON",
    sec6_title: "Notas de arquitectura y referencia del paquete Python",
    spec_1_dt: "Autoridad federada (El coordinador propone; el nodo decide)",
    spec_1_dd: 'El coordinador mantiene el registro de capacidades versionadas por época (<code class="mono">CapabilityProfile.epoch</code>), ejecuta el emparejamiento explicable y genera propuestas (<code class="mono">PROPOSED</code>). Ningún servidor remoto puede sortear interlocks mecánicos, alertas meteorológicas, modo mantenimiento ni límites de política del agente local (<code class="mono">ron-node</code>).',
    spec_2_dt: "Red distribuida ≠ Interferómetro",
    spec_2_dd: "El núcleo trabaja con observaciones independientes, espectros, series temporales y metadatos calibrados. No exige oscilador local compartido, coherencia de fase ni intercambio de voltaje baseband. Si en un flujo futuro varios nodos capturaran baseband coherente, los manifiestos podrían exportarse a un correlador externo.",
    spec_3_dt: "Operación sin conectividad (Store-and-Forward)",
    spec_3_dd: 'Una caída del coordinador o del enlace a Internet no detiene el calendario local ya aceptado. El agente local ejecuta, valida QC y retiene los resultados en cola (<code class="mono">QUEUED_LOCAL</code>) hasta restablecer la sincronización.',
    spec_4_dt: "Astrometría posicional implementada",
    spec_4_dd: 'El motor calcula Fecha Juliana (JD), Tiempo Sidéreo Medio de Greenwich (GMST), Tiempo Sidéreo Local (<code class="mono">LST = GMST + λ</code>) y ángulo horario (<code class="mono">H = LST − α</code>), obteniendo altura y azimut locales mediante trigonometría esférica:<div class="formula-block">sin(Alt) = sin(φ)·sin(δ) + cos(φ)·cos(δ)·cos(H)<br>tan(Az) = [ −cos(δ)·sin(H) ] / [ sin(δ)·cos(φ) − cos(δ)·sin(φ)·cos(H) ]</div>La distancia de gran círculo entre estaciones usa la fórmula de Haversine sobre radio terrestre medio <code class="mono">R = 6371 km</code> exclusivamente para cuantificar separación geográfica y contraste de RFI local.',
    spec_5_dt: "Paquete Python, coordinador FastAPI y pruebas",
    spec_5_dd: 'El repositorio incluye los modelos Pydantic (<code class="mono">core/models.py</code>), el emparejador explicable (<code class="mono">core/matcher.py</code>), el planificador (<code class="mono">core/scheduler.py</code>), el agente local (<code class="mono">node/agent.py</code>), la API FastAPI (<code class="mono">coordinator/app.py</code>) y la CLI Typer:<pre class="cli-block"># Suite de pruebas del motor JavaScript
node tests/test_network_engine.js

# Demostración de la red sintética en Python
uv run python -m radio_observatory_network.cli demo</pre>',
    footer_p1: '<strong>radio-observatory-network</strong> — Obra original dedicada al dominio público bajo <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">CC0 1.0 Universal (CC0-1.0)</a> (texto legal completo en <a href="LICENSE">LICENSE</a>). Repositorio: <a href="https://github.com/lorenhey/radio-observatory-network" target="_blank" rel="noopener noreferrer">lorenhey/radio-observatory-network</a>.',
    footer_p2: 'Alcance de la dedicación: todo el código fuente propio, pruebas, documentación y esta interfaz web estática (sin activos ni CDN de terceros) se dedican al dominio público. Las dependencias externas de Python declaradas en <code class="mono">pyproject.toml</code> conservan sus respectivas licencias originales.'
  },
  en: {
    page_title: "radio-observatory-network — Federated Observatory Registry & Campaign Scheduler",
    kicker: "FEDERATED REGISTRY AND RADIO ASTRONOMY CAMPAIGN SCHEDULER",
    lang_group_aria: "Language",
    theme_group_aria: "Color theme",
    theme_system: "System",
    theme_dark: "Dark",
    theme_light: "Light",
    meta_offline: "Zero external dependencies (offline)",
    subtitle: "Distributed coordination for independent radio observatories using versioned capability profiles, local execution sovereignty, and Store-and-Forward synchronization.",
    scope_note: "<strong>Design principle:</strong> a network of independent radio telescopes <strong>is not an interferometer</strong> and does not require phase coherence or a VLBI correlator. The coordinator proposes; each observatory evaluates its own interlocks, weather, and local policy before accepting or executing.",
    sidebar_aria: "Index and UTC ephemeris",
    toc_aria: "Section index",
    toc_heading: "Contents",
    toc_1: "Campaign & request",
    toc_2: "Matching & local cycle",
    toc_3: "24 h coverage & geography",
    toc_4: "Registry & local control",
    toc_5: "Public JSON manifest",
    toc_6: "Architecture & CLI",
    eph_heading: "Astrometric reference",
    eph_utc_label: "UTC epoch",
    eph_jd_label: "Julian Date (JD)",
    eph_subsolar_label: "Subsolar point",
    eph_counts_label: "Nodes / Local queue",
    sec1_title: "Campaign and request parameters",
    sec1_lead: "Select a reference campaign or adjust request parameters and UTC epoch to verify in real time which stations cover frequency, mode, horizon visibility, and timing tolerance.",
    req_legend: "ObservationRequest parameters",
    lbl_preset: "Preset campaign",
    lbl_utc: "Planning epoch (UTC)",
    btn_minus_title: "Step back 3 hours UTC",
    btn_now: "Now",
    btn_now_title: "Set to current UTC time",
    btn_plus_title: "Step forward 3 hours UTC",
    lbl_target: "Radio source / target",
    lbl_ra: "Right ascension α (h)",
    lbl_dec: "Declination δ (°)",
    lbl_freq: "Center frequency (MHz)",
    lbl_mode: "Required mode",
    lbl_duration: "Requested duration (min)",
    lbl_clock: "Max. clock (ms)",
    ph_no_req: "No requirement",
    lbl_policy: "Data policy",
    lbl_solar_eph: "Solar ephemeris",
    btn_solar_sync: "Load solar α/δ UTC",
    btn_propose: "1. Propose & evaluate local sovereignty",
    btn_execute: "2. Execute locally & run QC",
    btn_sync: "3. Sync Store-and-Forward queue",
    btn_reset: "Reset cycle",
    sec2_title: "Capability matching and Store-and-Forward lifecycle",
    sec2_lead: 'Each row shows the coordinator's auditable match (<code class="mono">MATCH</code>, <code class="mono">CONDITIONAL</code>, <code class="mono">NO_MATCH</code>) and the independent decision of the local node agent (<code class="mono">ron-node</code>). Offline stations execute and validate locally while holding their manifest in <code class="mono">QUEUED_LOCAL</code>.',
    th_station: "Station",
    th_coordinator: "Coordinator",
    th_agent: "Local agent",
    th_qc: "Local QC",
    th_notes: "Reason / notes",
    log_summary_prefix: "Federation decision log (",
    log_summary_suffix: " events)",
    sec3_title: "24 h longitudinal coverage and geographic diversity",
    sec3_lead: "Horizon visibility across the 24 UTC hours of the selected day for all stations covering the requested frequency band, public geographic distribution with real solar terminator, and geodesic site separation for local RFI cross-checking.",
    elev_canvas_aria: "24-hour UTC elevation curves by station",
    fig31_cap: "<strong>Figure 3.1.</strong> Altitude above the horizon (0°–90°) over 24 h UTC for nodes whose spectral coverage includes the requested frequency. The dashed horizontal line marks the nominal horizon mask (15°) and the vertical line marks the selected UTC epoch.",
    geo_canvas_aria: "Equirectangular map of public stations and UTC solar terminator",
    leg_eligible: "Eligible / Conditional",
    leg_online: "Online (not eligible at this epoch)",
    leg_blocked: "Local interlock / Offline",
    leg_terminator: "UTC solar terminator (shaded: night)",
    fig32_cap: '<strong>Figure 3.2.</strong> Equirectangular projection of stations with <code class="mono">PUBLIC_EXACT</code> or <code class="mono">PUBLIC_APPROXIMATE</code> privacy. Stations with <code class="mono">PRIVATE</code> policy are omitted from the public map. No interferometric baselines are drawn because the network operates on independent observations.',
    sep_heading: "Geodesic separation between participating stations (local RFI discrimination)",
    th_pair: "Station pair",
    th_dist: "Great-circle distance",
    th_dlon: "Longitudinal separation Δλ",
    th_priv_note: "Privacy / scope note",
    sep_footnote: "A coincident detection across stations separated by thousands of kilometers reduces the local-RFI hypothesis, but multi-site correlation <strong>does not automatically prove astronomical origin</strong> nor constitute phase-coherent interferometry.",
    sec4_title: "Station registry and sovereign local controls",
    sec4_lead: "Each observatory maintains its own physical interlocks, policy limits, local RFI bands, and Internet link state. Toggle any station's local controls to verify that its local agent overrides coordinator proposals.",
    th_station_epoch: "Station / Epoch",
    th_priv_loc: "Privacy / Location",
    th_band_modes: "Band & modes",
    th_clock_max: "Clock / Max.",
    th_rfi: "Local RFI",
    th_local_ctrl: "Local control",
    sec5_title: "Public campaign manifest (JSON)",
    sec5_lead: 'Reproducible export of the current campaign and node state. <code class="mono">PRIVATE</code> locations are explicitly redacted (<code class="mono">null</code> + <code class="mono">location_redacted: true</code>) and <code class="mono">PUBLIC_APPROXIMATE</code> coordinates are rounded to 0.5°.',
    btn_export: "Download JSON manifest",
    btn_copy: "Copy JSON",
    sec6_title: "Architecture notes and Python package reference",
    spec_1_dt: "Federated authority (Coordinator proposes; node decides)",
    spec_1_dd: 'The coordinator maintains epoch-versioned capability profiles (<code class="mono">CapabilityProfile.epoch</code>), runs explainable matching, and issues proposals (<code class="mono">PROPOSED</code>). No remote server can override mechanical interlocks, weather alerts, maintenance locks, or local policy limits in <code class="mono">ron-node</code>.',
    spec_2_dt: "Distributed network ≠ Interferometer",
    spec_2_dd: "The core operates on independent observations, spectra, time series, and calibrated metadata. It does not require a shared local oscillator, phase coherence, or baseband voltage exchange. If future workflows capture coherent baseband across nodes, manifests can be exported to an external correlator.",
    spec_3_dt: "Disconnected operation (Store-and-Forward)",
    spec_3_dd: 'A coordinator or Internet outage does not halt an already accepted local schedule. The local agent executes, validates QC, and holds results in its local queue (<code class="mono">QUEUED_LOCAL</code>) until connectivity returns.',
    spec_4_dt: "Implemented positional astrometry",
    spec_4_dd: 'The engine computes Julian Date (JD), Greenwich Mean Sidereal Time (GMST), Local Sidereal Time (<code class="mono">LST = GMST + λ</code>), and hour angle (<code class="mono">H = LST − α</code>), obtaining local altitude and azimuth via spherical trigonometry:<div class="formula-block">sin(Alt) = sin(φ)·sin(δ) + cos(φ)·cos(δ)·cos(H)<br>tan(Az) = [ −cos(δ)·sin(H) ] / [ sin(δ)·cos(φ) − cos(δ)·sin(φ)·cos(H) ]</div>Great-circle distance between stations uses the Haversine formula with mean Earth radius <code class="mono">R = 6371 km</code> strictly to quantify geographic separation and local RFI discrimination.',
    spec_5_dt: "Python package, FastAPI coordinator, and tests",
    spec_5_dd: 'The repository includes Pydantic models (<code class="mono">core/models.py</code>), explainable matcher (<code class="mono">core/matcher.py</code>), scheduler (<code class="mono">core/scheduler.py</code>), local node agent (<code class="mono">node/agent.py</code>), FastAPI API (<code class="mono">coordinator/app.py</code>), and Typer CLI:<pre class="cli-block"># JavaScript engine test suite
node tests/test_network_engine.js

# Python synthetic network demo
uv run python -m radio_observatory_network.cli demo</pre>',
    footer_p1: '<strong>radio-observatory-network</strong> — Original work dedicated to the public domain under <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">CC0 1.0 Universal (CC0-1.0)</a> (full legal text in <a href="LICENSE">LICENSE</a>). Repository: <a href="https://github.com/lorenhey/radio-observatory-network" target="_blank" rel="noopener noreferrer">lorenhey/radio-observatory-network</a>.',
    footer_p2: 'Scope of dedication: all original source code, tests, documentation, and this static web interface (zero third-party assets or CDNs) are dedicated to the public domain. External Python dependencies declared in <code class="mono">pyproject.toml</code> retain their respective original licenses.'
  }
};

function isEn() {
  return state.lang === "en";
}

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.es[key] || key;
}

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
    configEpoch: "2022-01",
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
    knownRfiBandsMhz: [{ minMhz: 1400, maxMhz: 1404, source: "enlace fijo local", sourceEn: "local fixed link" }],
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
    countryEn: "South Africa",
    configEpoch: "2021-11",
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
    knownRfiBandsMhz: [{ minMhz: 1226, maxMhz: 1230, source: "armónico GNSS L2", sourceEn: "GNSS L2 harmonic" }],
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
    configEpoch: "2022-02",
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
    configEpoch: "2022-01",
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
    countryEn: "Spain",
    configEpoch: "2021-04",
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
    knownRfiBandsMhz: [{ minMhz: 144, maxMhz: 148, source: "banda radioaficionados 2 m", sourceEn: "2 m amateur band" }],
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
    configEpoch: "2021-09",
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
    knownRfiBandsMhz: [{ minMhz: 148, maxMhz: 152, source: "transmisiones VHF urbanas", sourceEn: "urban VHF transmissions" }],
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
    countryEn: "USA",
    configEpoch: "2022-01",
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
    nameEn: "Neutral hydrogen survey (HI 21 cm — 1420.4 MHz)",
    description:
      "Observación espectral independiente de la línea HI de 1420.405 MHz en el plano galáctico (región Sgr A*) para contraste multi-sitio y cobertura longitudinal.",
    descriptionEn:
      "Independent spectral observation of the 1420.405 MHz HI line in the Galactic plane (Sgr A* region) for multi-site cross-checking and longitudinal coverage.",
    dataPolicy: "PUBLIC",
    target: {
      name: "Plano Galáctico (Sgr A*)",
      nameEn: "Galactic Plane (Sgr A*)",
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
    nameEn: "Continuous 24 h solar patrol (VHF 150 MHz)",
    description:
      "Seguimiento distribuido de ráfagas solares tipo II/III en 150 MHz rotando custodia entre estaciones en luz diurna y discriminando RFI local.",
    descriptionEn:
      "Distributed tracking of Type II/III solar bursts at 150 MHz handing off custody across sunlit stations while discriminating local RFI.",
    dataPolicy: "CAMPAIGN",
    target: {
      name: "Sol (ráfagas VHF)",
      nameEn: "Sun (VHF bursts)",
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
    nameEn: "Independent L-band timing (PSR B0329+54)",
    description:
      "Plegado de pulsos independiente en cada estación (sin correlación interferométrica) con marca de tiempo ≤ 2 ms para comparar perfiles y deriva de dispersión.",
    descriptionEn:
      "Independent pulse folding at each station (no interferometric correlation) with ≤ 2 ms timestamping to compare profiles and dispersion drift.",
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
  lang: "es",
  nodes: structuredClone(INITIAL_NODES),
  activeCampaignKey: "hi_21cm",
  selectedUtc: new Date(),
  request: null,
  matchResults: [],
  jobsByNode: {},
  cycleStage: "IDLE", // IDLE -> EVALUATED -> EXECUTED
  eventLog: []
};

function getCampaignName(camp) {
  return isEn() && camp.nameEn ? camp.nameEn : camp.name;
}

function getCampaignDesc(camp) {
  return isEn() && camp.descriptionEn ? camp.descriptionEn : camp.description;
}

function getTargetName(camp) {
  return isEn() && camp.target.nameEn ? camp.target.nameEn : camp.target.name;
}

function getNodeCountry(node) {
  return isEn() && node.countryEn ? node.countryEn : node.country;
}

function populateCampaignSelector() {
  const campaignSelect = document.getElementById("campaign-selector");
  const current = state.activeCampaignKey;
  campaignSelect.innerHTML = Object.keys(CAMPAIGNS)
    .map((k) => `<option value="${escapeHtml(k)}">${escapeHtml(getCampaignName(CAMPAIGNS[k]))}</option>`)
    .join("");
  campaignSelect.value = current;
}

function applyLanguage(lang, persist = true) {
  const prevLang = state.lang;
  const validLang = lang === "en" ? "en" : "es";
  state.lang = validLang;
  document.documentElement.lang = validLang;
  document.title = t("page_title");

  if (persist) {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, validLang);
    } catch {}
  }

  document.querySelectorAll(".lang-btn[data-lang-choice]").forEach((btn) => {
    const isActive = btn.getAttribute("data-lang-choice") === validLang;
    btn.setAttribute("aria-pressed", isActive ? "true" : "false");
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.innerHTML = t(el.getAttribute("data-i18n-html"));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.setAttribute("title", t(el.getAttribute("data-i18n-title")));
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
    el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria-label")));
  });

  const camp = CAMPAIGNS[state.activeCampaignKey];
  if (camp) {
    populateCampaignSelector();
    document.getElementById("camp-desc").textContent = getCampaignDesc(camp);
    const targetInput = document.getElementById("target-name-input");
    if (targetInput) {
      const prevDefault = prevLang === "en" && camp.target.nameEn ? camp.target.nameEn : camp.target.name;
      if (targetInput.value === prevDefault) {
        targetInput.value = getTargetName(camp);
      }
    }
  }

  if (state.request) {
    renderEventLog();
    recomputeAll();
  }
}

function initLangSwitcher() {
  let saved = "es";
  try {
    const raw = localStorage.getItem(LANG_STORAGE_KEY);
    if (raw === "en" || raw === "es") saved = raw;
  } catch {
    saved = "es";
  }

  document.querySelectorAll(".lang-btn[data-lang-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang-choice"), true);
    });
  });

  applyLanguage(saved, false);
}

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
  if (hours === null || hours === undefined || Number.isNaN(hours)) return isEn() ? "UNKNOWN" : "DESCONOCIDO";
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
  if (deg === null || deg === undefined || Number.isNaN(deg)) return isEn() ? "UNKNOWN" : "DESCONOCIDO";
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
    name: getCampaignName(base),
    description: getCampaignDesc(base),
    dataPolicy: document.getElementById("target-policy-select").value,
    target: {
      name: document.getElementById("target-name-input").value.trim() || getTargetName(base),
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
  document.getElementById("camp-desc").textContent = getCampaignDesc(camp);
  document.getElementById("target-name-input").value = getTargetName(camp);
  document.getElementById("target-ra-input").value = camp.target.raHours;
  document.getElementById("target-dec-input").value = camp.target.decDeg;
  document.getElementById("target-freq-input").value = camp.target.frequencyMhz;
  document.getElementById("target-mode-select").value = camp.target.mode;
  document.getElementById("target-duration-input").value = camp.target.durationMin;
  document.getElementById("target-clock-input").value = camp.target.maxClockUncertaintyMs ?? "";
  document.getElementById("target-policy-select").value = camp.dataPolicy;

  resetCycleState(false);
  recomputeAll();
  appendLog("COORDINATOR", isEn() ? `Campaign selected: ${camp.id} (${camp.target.frequencyMhz} MHz, ${camp.target.mode}).` : `Campaña seleccionada: ${camp.id} (${camp.target.frequencyMhz} MHz, ${camp.target.mode}).`);
}

function resetCycleState(logAction = true) {
  state.jobsByNode = {};
  state.cycleStage = "IDLE";
  updateActionButtons();
  if (logAction) {
    appendLog("COORDINATOR", isEn() ? "Cycle reset; ready for new coordination proposals." : "Ciclo reiniciado; pendientes nuevas propuestas de coordinación.");
  }
}

function recomputeAll() {
  const campaign = buildCurrentCampaignObject();
  state.request = campaign;

  state.matchResults = state.nodes.map((node) =>
    FederationCoordinator.matchNodeForTarget(node, campaign.target, state.selectedUtc, state.lang)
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
  execBtn.textContent = acceptedCount > 0 ? `${t("btn_execute")} (${acceptedCount})` : t("btn_execute");

  syncBtn.disabled = queuedCount === 0;
  syncBtn.textContent = queuedCount > 0 ? `${t("btn_sync")} (${queuedCount})` : t("btn_sync");
}

function handleProposeAndEvaluate() {
  const campaign = buildCurrentCampaignObject();
  state.request = campaign;
  state.matchResults = state.nodes.map((node) =>
    FederationCoordinator.matchNodeForTarget(node, campaign.target, state.selectedUtc, state.lang)
  );

  const proposals = FederationCoordinator.scheduleCampaign(state.nodes, campaign, state.selectedUtc, state.lang);
  state.jobsByNode = {};

  if (proposals.length === 0) {
    appendLog("COORDINATOR", isEn() ? `No eligible stations for ${campaign.target.name} at this UTC epoch.` : `Sin estaciones elegibles para ${campaign.target.name} en esta época UTC.`);
  } else {
    appendLog("COORDINATOR", isEn() ? `Proposals issued (${proposals.length}): ${proposals.map((p) => p.nodeId).join(", ")}.` : `Propuestas emitidas (${proposals.length}): ${proposals.map((p) => p.nodeId).join(", ")}.`);
  }

  proposals.forEach((proposal) => {
    const node = state.nodes.find((n) => n.id === proposal.nodeId);
    const evaluated = NodeAgentEngine.evaluateProposal(node, proposal, state.lang);
    state.jobsByNode[node.id] = evaluated;

    if (evaluated.status === "ACCEPTED") {
      const offlineSuffix =
        node.localControls.networkLink === "OFFLINE_STORE_FORWARD"
          ? (isEn() ? " (link offline: will queue locally)" : " (enlace caído: pasará a cola local)")
          : "";
      appendLog(node.id, isEn() ? `ACCEPTED — proposal accepted locally${offlineSuffix}.` : `ACCEPTED — propuesta aceptada localmente${offlineSuffix}.`);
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
    const updated = NodeAgentEngine.executeLocalJob(node, job, state.lang);
    state.jobsByNode[node.id] = updated;
    executedCount += 1;

    if (updated.status === "PUBLISHED") {
      appendLog(node.id, isEn() ? `PUBLISHED — observation complete, QC=${updated.qcResult}, synced to archive.` : `PUBLISHED — observación completada, QC=${updated.qcResult}, sincronizada con archivo.`);
    } else if (updated.status === "QUEUED_LOCAL") {
      appendLog(node.id, isEn() ? `QUEUED_LOCAL — executed offline (QC=${updated.qcResult}); held in Store-and-Forward queue.` : `QUEUED_LOCAL — ejecutada sin red (QC=${updated.qcResult}); retenida en cola Store-and-Forward.`);
    } else if (updated.status === "CANCELLED") {
      appendLog(node.id, `CANCELLED — ${updated.declineReason}.`);
    }
  });

  if (executedCount === 0) {
    appendLog("COORDINATOR", isEn() ? "No ACCEPTED jobs available to execute." : "No hay tareas en estado ACCEPTED para ejecutar.");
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
    appendLog(id, isEn() ? "PUBLISHED — Store-and-Forward queue synced after link recovery." : "PUBLISHED — cola Store-and-Forward sincronizada tras recuperar enlace.");
  });

  result.stillOfflineIds.forEach((id) => {
    appendLog(id, isEn() ? "QUEUED_LOCAL — still offline; set network link to 'Connected' in section 4 to sync." : "QUEUED_LOCAL — sigue sin enlace de red; cambie el enlace a 'Conectado' en la sección 4 para sincronizar.");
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
  document.getElementById("eph-counts").textContent = isEn() ? `${state.nodes.length} nodes · ${queued} queued` : `${state.nodes.length} nodos · ${queued} en cola`;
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

      let localStatusText = m.eligible ? (isEn() ? "Pending" : "Sin evaluar") : "—";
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
      m.warnings.forEach((txt) => notes.push(isEn() ? `Warning: ${txt}` : `Advertencia: ${txt}`));
      if (job && job.declineReason) {
        notes.push(isEn() ? `Local decision: ${job.declineReason}` : `Decisión local: ${job.declineReason}`);
      } else if (job && job.status === "QUEUED_LOCAL") {
        notes.push(isEn() ? "Validated locally offline; pending Store-and-Forward sync." : "Validada localmente sin red; pendiente de sincronización Store-and-Forward.");
      } else if (job && job.status === "PUBLISHED") {
        notes.push(isEn() ? "Synced to federated archive." : "Sincronizada con el archivo federado.");
      } else if (job && job.status === "ACCEPTED") {
        const netHint =
          node.localControls.networkLink === "OFFLINE_STORE_FORWARD"
            ? (isEn() ? "Accepted locally (offline; will execute without network)." : "Aceptada localmente (sin red; ejecutará offline).")
            : (isEn() ? "Accepted under local policy and interlocks." : "Aceptada por política e interlocks locales.");
        notes.push(netHint);
      } else if (m.eligible && !job) {
        if (node.localControls.weatherInterlock) {
          notes.push(isEn() ? "Local weather interlock active (will decline on proposal)." : "Interlock meteorológico local activo (rechazará al proponer).");
        } else if (node.localControls.maintenanceLock) {
          notes.push(isEn() ? "Local maintenance lock active (will decline on proposal)." : "Mantenimiento local activo (rechazará al proponer).");
        } else if (node.localControls.maxDurationMin < state.request.target.durationMin) {
          notes.push(isEn() ? `Local policy limited to ${node.localControls.maxDurationMin} min.` : `Política local limitada a ${node.localControls.maxDurationMin} min.`);
        } else if (node.localControls.networkLink === "OFFLINE_STORE_FORWARD") {
          notes.push(isEn() ? "Network link down (will operate in Store-and-Forward mode)." : "Enlace de red caído (operará en Store-and-Forward).");
        } else {
          notes.push(isEn() ? "Capabilities compatible; ready to receive proposal." : "Capacidades compatibles; listo para recibir propuesta.");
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
            <span class="station-sub">${escapeHtml(node.name)} (${escapeHtml(getNodeCountry(node))})</span>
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

  summary.innerHTML = isEn()
    ? `<span>Coordinator: <strong>${matchCount}</strong> MATCH · <strong>${condCount}</strong> CONDITIONAL · <strong>${noMatchCount}</strong> NO_MATCH</span>
    <span>Nodes: <strong>${acceptedCount}</strong> accepted · <strong>${declinedCount}</strong> declined · <strong>${queuedCount}</strong> queued locally · <strong>${publishedCount}</strong> published</span>`
    : `<span>Coordinador: <strong>${matchCount}</strong> MATCH · <strong>${condCount}</strong> CONDITIONAL · <strong>${noMatchCount}</strong> NO_MATCH</span>
    <span>Nodos: <strong>${acceptedCount}</strong> aceptadas · <strong>${declinedCount}</strong> rechazadas · <strong>${queuedCount}</strong> en cola local · <strong>${publishedCount}</strong> publicadas</span>`;
}

function renderEventLog() {
  const ol = document.getElementById("event-log");
  const countEl = document.getElementById("log-count");
  countEl.textContent = String(state.eventLog.length);

  if (state.eventLog.length === 0) {
    ol.innerHTML = isEn() ? "<li>No events recorded yet.</li>" : "<li>Sin eventos registrados todavía.</li>";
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
  ctx.fillText(isEn() ? "UTC Time (00:00 – 24:00)" : "Hora UTC (00:00 – 24:00)", pad.left + plotW / 2, H - 15);

  ctx.save();
  ctx.translate(15, pad.top + plotH / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(isEn() ? "Altitude (°)" : "Altura (°)", 0, 0);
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
      isEn() ? `No registered station covers ${fReq} MHz in this network.` : `Ninguna estación registrada cubre ${fReq} MHz en esta red.`,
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

      const maxLabel = vis.maxAltitudeDeg > 0 ? (isEn() ? `max ${vis.maxAltitudeDeg.toFixed(0)}°` : `máx ${vis.maxAltitudeDeg.toFixed(0)}°`) : (isEn() ? "not visible" : "no visible");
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
    : (isEn() ? `<span class="st-muted">No in-band stations for ${escapeHtml(fReq)} MHz.</span>` : `<span class="st-muted">Sin estaciones en banda para ${escapeHtml(fReq)} MHz.</span>`);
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
  ctx.fillText(isEn() ? "Sun" : "Sol", sunX + 8, sunY);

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

  privacyNote.textContent = privateIds.length ? (isEn() ? `Omitted for PRIVATE policy: ${privateIds.join(", ")}` : `Omitidas por privacidad PRIVATE: ${privateIds.join(", ")}`) : "";
}

function renderSeparationTable() {
  const tbody = document.getElementById("separation-tbody");
  const eligibleIds = state.matchResults.filter((m) => m.eligible).map((m) => m.nodeId);

  if (eligibleIds.length < 2) {
    tbody.innerHTML = isEn()
      ? `<tr><td colspan="4" class="st-muted">At least 2 eligible stations at this UTC epoch are required to compare multi-site separations (currently: ${eligibleIds.length}). Try stepping UTC with -3 h / +3 h.</td></tr>`
      : `<tr><td colspan="4" class="st-muted">Se requieren al menos 2 estaciones elegibles en esta época UTC para comparar separaciones multi-sitio (actualmente: ${eligibleIds.length}). Pruebe avanzar/retroceder la hora UTC con los botones -3 h / +3 h.</td></tr>`;
    return;
  }

  const pairs = FederationCoordinator.computeSiteSeparations(state.nodes, eligibleIds, state.lang);
  tbody.innerHTML = pairs
    .map((p) => {
      const redactedLabel = isEn() ? "REDACTED" : "OMITIDA";
      const locale = isEn() ? "en-US" : "es-AR";
      const distCell = p.redacted
        ? `<span class="st-muted">${redactedLabel}</span>`
        : `${p.approximate ? "≈ " : ""}${p.distanceKm.toLocaleString(locale)} km`;
      const dLonCell = p.redacted ? `<span class="st-muted">${redactedLabel}</span>` : `${p.deltaLonDeg.toFixed(1)}°`;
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
        locDisplay = `<span class="st-muted mono">PRIVATE</span><br><span class="station-sub">${isEn() ? "redacted publicly" : "redactada en público"}</span>`;
      } else if (n.locationPrivacy === "PUBLIC_APPROXIMATE") {
        const latR = Math.round(n.latitude * 2) / 2;
        const lonR = Math.round(n.longitude * 2) / 2;
        locDisplay = `<span class="mono">APPROX (±0.5°)</span><br><span class="num">≈ ${formatSignedDeg(latR)}, ${formatSignedDeg(lonR)}</span>`;
      } else {
        locDisplay = `<span class="mono">PUBLIC_EXACT</span><br><span class="num">${formatSignedDeg(n.latitude)}, ${formatSignedDeg(n.longitude)}</span>`;
      }

      const clockStr = n.clockPrecisionMs === null ? `<span class="st st-warn">${isEn() ? "UNKNOWN" : "DESCONOCIDO"}</span>` : `±${n.clockPrecisionMs} ms`;
      const rfiStr =
        n.knownRfiBandsMhz.length > 0
          ? n.knownRfiBandsMhz.map((b) => `${b.minMhz}–${b.maxMhz} MHz (${isEn() && b.sourceEn ? b.sourceEn : b.source})`).join("; ")
          : (isEn() ? "None" : "Ninguno");
      const maxLbl = isEn() ? "max." : "máx.";
      const weatherLbl = isEn() ? "Weather interlock" : "Interlock clima";
      const maintLbl = isEn() ? "Maintenance" : "Mantenimiento";
      const netAria = isEn() ? `Network link for ${n.id}` : `Enlace de red de ${n.id}`;
      const netConnLbl = isEn() ? "Net: Connected" : "Red: Conectada";
      const netOffLbl = isEn() ? "Net: Offline" : "Red: Sin enlace";

      return `
        <tr>
          <td>
            <span class="station-id">${escapeHtml(n.id)}</span>
            <span class="station-sub">${escapeHtml(n.name)} (${escapeHtml(getNodeCountry(n))})</span>
            <span class="station-sub mono">${escapeHtml(n.configEpoch)} · ${n.dishM.toFixed(1)} m</span>
          </td>
          <td>${locDisplay}</td>
          <td>
            <span class="num">${n.freqMinMhz}–${n.freqMaxMhz} MHz</span><br>
            <span class="station-sub mono">${escapeHtml(n.modes.join(", "))} · el ≥ ${n.minElevationDeg}°</span>
          </td>
          <td class="num-right">
            ${clockStr}<br>
            <span class="station-sub">${maxLbl} ${n.localControls.maxDurationMin} min</span>
          </td>
          <td>${escapeHtml(rfiStr)}</td>
          <td>
            <div class="control-stack">
              <label for="ctrl-weather-${escapeHtml(n.id)}">
                <input id="ctrl-weather-${escapeHtml(n.id)}" name="weather_${escapeHtml(n.id)}" type="checkbox" data-node="${escapeHtml(n.id)}" data-ctrl="weatherInterlock" ${n.localControls.weatherInterlock ? "checked" : ""}>
                ${weatherLbl}
              </label>
              <label for="ctrl-maint-${escapeHtml(n.id)}">
                <input id="ctrl-maint-${escapeHtml(n.id)}" name="maint_${escapeHtml(n.id)}" type="checkbox" data-node="${escapeHtml(n.id)}" data-ctrl="maintenanceLock" ${n.localControls.maintenanceLock ? "checked" : ""}>
                ${maintLbl}
              </label>
              <select id="ctrl-net-${escapeHtml(n.id)}" name="net_${escapeHtml(n.id)}" class="inline-select" aria-label="${escapeHtml(netAria)}" data-node="${escapeHtml(n.id)}" data-ctrl="networkLink">
                <option value="CONNECTED" ${n.localControls.networkLink === "CONNECTED" ? "selected" : ""}>${netConnLbl}</option>
                <option value="OFFLINE_STORE_FORWARD" ${n.localControls.networkLink === "OFFLINE_STORE_FORWARD" ? "selected" : ""}>${netOffLbl}</option>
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
  appendLog("COORDINATOR", isEn() ? `Public manifest exported (${a.download}).` : `Manifiesto público exportado (${a.download}).`);
}

async function copyManifestToClipboard() {
  const feedback = document.getElementById("copy-feedback");
  const text = document.getElementById("manifest-preview").textContent;
  try {
    await navigator.clipboard.writeText(text);
    feedback.textContent = isEn() ? "JSON copied to clipboard." : "JSON copiado al portapapeles.";
    setTimeout(() => {
      feedback.textContent = "";
    }, 2500);
  } catch {
    feedback.textContent = isEn() ? "Unable to access clipboard in this context." : "No fue posible acceder al portapapeles en este contexto.";
  }
}

function attachEventListeners() {
  const campaignSelect = document.getElementById("campaign-selector");
  populateCampaignSelector();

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
    appendLog("COORDINATOR", isEn() ? `Coordinates updated to UTC solar ephemeris (α=${sun.raHours.toFixed(2)}h, δ=${formatSignedDeg(sun.decDeg)}).` : `Coordenadas actualizadas a efeméride solar UTC (α=${sun.raHours.toFixed(2)}h, δ=${formatSignedDeg(sun.decDeg)}).`);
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
      const label = ctrl === "weatherInterlock" ? (isEn() ? "Weather interlock" : "Interlock meteorológico") : (isEn() ? "Maintenance lock" : "Bloqueo de mantenimiento");
      const statusTxt = target.checked ? (isEn() ? "ENABLED" : "ACTIVADO") : (isEn() ? "disabled" : "desactivado");
      appendLog(node.id, isEn() ? `${label} ${statusTxt} locally.` : `${label} ${statusTxt} localmente.`);
    } else if (ctrl === "networkLink") {
      node.localControls.networkLink = target.value;
      appendLog(
        node.id,
        target.value === "CONNECTED"
          ? (isEn() ? "Network link restored (ready to sync Store-and-Forward queue)." : "Enlace de red restablecido (listo para sincronizar cola Store-and-Forward).")
          : (isEn() ? "Network link disconnected (Store-and-Forward mode active)." : "Enlace de red desconectado (modo Store-and-Forward activo).")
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
  initLangSwitcher();
  attachEventListeners();
  loadCampaignIntoForm(state.activeCampaignKey);
});
