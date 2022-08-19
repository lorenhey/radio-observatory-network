const assert = require("assert");
const { AstroPosEngine, FederationCoordinator, NodeAgentEngine } = require("../js/network-engine.js");

console.log("=== INICIANDO SUITE DE PRUEBAS PARA RADIO-OBSERVATORY-NETWORK ===");

// TEST 1: Posición y Tiempo Sidéreo
console.log("Test 1: Tiempo Sidéreo y Fecha Juliana");
const testDate = new Date("2026-10-26T12:00:00Z");
const jd = AstroPosEngine.dateToJulianDate(testDate);
assert.ok(jd > 2460000, `Fecha Juliana debe ser > 2460000 (obtenido ${jd})`);

const lstBUE = AstroPosEngine.calculateLST(testDate, -58.4);
assert.ok(lstBUE >= 0 && lstBUE < 24, `LST debe estar en [0, 24) horas (obtenido ${lstBUE})`);
console.log(`  -> OK: LST Buenos Aires calculado en ${lstBUE.toFixed(2)} h.`);

// TEST 2: Altura y Azimut
console.log("Test 2: Coordenadas Horizontales (Alt / Az)");
const zen = AstroPosEngine.calculateAltAz(-34.6, -34.6, 0);
assert.ok(Math.abs(zen.altitudeDeg - 90.0) < 0.1, `Cenit debe tener Alt ~90° (obtenido ${zen.altitudeDeg})`);
assert.strictEqual(zen.isVisible, true, "Objeto en el cenit debe ser visible");

const below = AstroPosEngine.calculateAltAz(-34.6, 60.0, 12.0);
assert.ok(below.altitudeDeg < 0, `Estrella circumpolar norte debe estar bajo el horizonte en BsAs (obtenido ${below.altitudeDeg})`);
assert.strictEqual(below.isVisible, false, "Objeto bajo el horizonte no es visible");
console.log("  -> OK: Transformaciones horizontales validadas.");

// TEST 3: Separación Geodésica (Diversidad Geográfica)
console.log("Test 3: Distancia geodésica entre observatorios");
const dist = AstroPosEngine.baselineDistanceKm(-34.6, -58.4, -33.9, 18.4);
assert.ok(dist >= 6800 && dist <= 7000, `Separación transatlántica debe rondar ~6870 km (obtenido ${dist} km)`);
console.log(`  -> OK: Separación geodésica BUE - CPT calculada: ${dist} km.`);

// TEST 4: Capability Matcher y Elegibilidad (incluyendo alias lat/lon, CONDITIONAL y RFI local)
console.log("Test 4: Emparejador explicable de capacidades");
const sampleNode = {
  id: "AR-BUE-01",
  name: "Buenos Aires Radio Node",
  latitude: -34.6,
  longitude: -58.4,
  freqMinMhz: 1000,
  freqMaxMhz: 1600,
  minElevationDeg: 15.0,
  modes: ["tracking", "drift_scan"],
  status: "ONLINE",
  clockPrecisionMs: 0.5,
  knownRfiBandsMhz: [{ minMhz: 1419, maxMhz: 1421, source: "armónico local de prueba" }]
};

const targetOk = {
  name: "HI Galactic Center",
  frequencyMhz: 1420.4,
  raHours: lstBUE,
  decDeg: -29.0,
  mode: "tracking",
  maxClockUncertaintyMs: 5.0
};
const match1 = FederationCoordinator.matchNodeForTarget(sampleNode, targetOk, testDate);
assert.strictEqual(match1.eligible, true, "Nodo debe ser elegible para HI line visible");
assert.strictEqual(match1.matchType, "MATCH", "Debe clasificar como MATCH");
assert.strictEqual(match1.hasLocalRfiOverlap, true, "Debe detectar superposición con banda RFI local");
assert.ok(!Number.isNaN(match1.altitudeDeg), "Altura nunca debe ser NaN");

// Alias lat/lon
const aliasNode = {
  id: "ALIAS-01",
  name: "Alias Coord Node",
  lat: -34.6,
  lon: -58.4,
  freqMinMhz: 1000,
  freqMaxMhz: 1600,
  minElevationDeg: 15.0,
  status: "ONLINE",
  clockPrecisionMs: null
};
const matchAlias = FederationCoordinator.matchNodeForTarget(aliasNode, targetOk, testDate);
assert.strictEqual(matchAlias.matchType, "CONDITIONAL", "Reloj desconocido debe devolver CONDITIONAL");
assert.strictEqual(matchAlias.eligible, true, "CONDITIONAL debe quedar elegible con advertencia");
assert.ok(!Number.isNaN(matchAlias.altitudeDeg), "Alias lat/lon debe producir altura válida");

// Fuera de banda
const targetWrongFreq = {
  name: "Solar Burst VHF",
  frequencyMhz: 150.0,
  raHours: lstBUE,
  decDeg: -20.0
};
const match2 = FederationCoordinator.matchNodeForTarget(sampleNode, targetWrongFreq, testDate);
assert.strictEqual(match2.eligible, false, "Nodo debe ser rechazado si la frecuencia está fuera de cobertura");
assert.strictEqual(match2.matchType, "NO_MATCH");
assert.ok(match2.issues.length > 0, "Debe registrar motivo de exclusión");
console.log("  -> OK: Capability matching explicable validado.");

// TEST 5: Scheduler de Campaña
console.log("Test 5: Planificador federado de campaña");
const campaign = {
  id: "CAMP_SOLAR_01",
  name: "24h Solar Radio Monitoring",
  dataPolicy: "PUBLIC",
  target: { ...targetOk, durationMin: 60 }
};
const proposals = FederationCoordinator.scheduleCampaign([sampleNode], campaign, testDate);
assert.strictEqual(proposals.length, 1, "Debe generar 1 propuesta para el nodo elegible");
assert.strictEqual(proposals[0].status, "PROPOSED", "Estado inicial debe ser PROPOSED");
console.log(`  -> OK: Campaña planificada con job ${proposals[0].jobId}.`);

// TEST 6: Soberanía local del nodo y Store-and-Forward
console.log("Test 6: Soberanía local (interlocks, política) y cola Store-and-Forward");
const weatherNode = {
  ...sampleNode,
  id: "ZA-CPT-01",
  localControls: { weatherInterlock: true, maintenanceLock: false, allowPublicData: true, maxDurationMin: 120, networkLink: "CONNECTED" }
};
const declinedWeather = NodeAgentEngine.evaluateProposal(weatherNode, proposals[0]);
assert.strictEqual(declinedWeather.status, "DECLINED", "Interlock meteorológico local debe rechazar propuesta");

const offlineNode = {
  ...sampleNode,
  id: "AU-PKS-01",
  localControls: { weatherInterlock: false, maintenanceLock: false, allowPublicData: true, maxDurationMin: 120, networkLink: "OFFLINE_STORE_FORWARD" }
};
const acceptedOffline = NodeAgentEngine.evaluateProposal(offlineNode, { ...proposals[0], nodeId: "AU-PKS-01" });
assert.strictEqual(acceptedOffline.status, "ACCEPTED", "Nodo offline debe poder aceptar y ejecutar localmente");
const queuedJob = NodeAgentEngine.executeLocalJob(offlineNode, acceptedOffline);
assert.strictEqual(queuedJob.status, "QUEUED_LOCAL", "Sin enlace de red debe quedar en QUEUED_LOCAL");
assert.strictEqual(queuedJob.qcResult, "WARN_LOCAL_RFI", "QC local debe conservar advertencia de RFI local");

// Restaurar enlace y sincronizar
offlineNode.localControls.networkLink = "CONNECTED";
const syncRes = NodeAgentEngine.syncQueuedJobs({ "AU-PKS-01": offlineNode }, [queuedJob]);
assert.deepStrictEqual(syncRes.syncedIds, ["AU-PKS-01"]);
assert.strictEqual(syncRes.jobs[0].status, "PUBLISHED", "Al reconectar debe pasar a PUBLISHED");
console.log("  -> OK: Soberanía local y ciclo Store-and-Forward validados.");

// TEST 7: Privacidad de ubicación en manifiesto público y terminador solar
console.log("Test 7: Privacidad PRIVATE en manifiesto público y efeméride solar");
const privateNode = {
  ...sampleNode,
  id: "ES-MAD-01",
  locationPrivacy: "PRIVATE",
  latitude: 40.4,
  longitude: -3.7
};
const manifest = FederationCoordinator.buildPublicManifest(campaign, [sampleNode, privateNode], [match1], proposals, testDate);
const exportedPriv = manifest.nodes.find((n) => n.node_id === "ES-MAD-01");
assert.strictEqual(exportedPriv.location.latitude, null, "Latitud PRIVATE debe omitirse en manifiesto público");
assert.strictEqual(exportedPriv.location.longitude, null, "Longitud PRIVATE debe omitirse en manifiesto público");
assert.strictEqual(exportedPriv.location.location_redacted, true);
assert.strictEqual(manifest.federation_scope.interferometry, false);

const seps = FederationCoordinator.computeSiteSeparations([sampleNode, privateNode], ["AR-BUE-01", "ES-MAD-01"]);
assert.strictEqual(seps[0].redacted, true, "Distancia a nodo PRIVATE debe omitirse para evitar trilateración");

const term = AstroPosEngine.calculateTerminatorCurve(testDate);
assert.ok(term.points.length > 50, "Curva de terminador solar debe contener muestras");
assert.ok(Math.abs(term.subsolar.latitudeDeg) <= 23.5, "Declinación solar debe estar dentro de ±23.5°");
console.log("  -> OK: Privacidad de ubicación y terminador solar validados.");

console.log("\n========================================================");
console.log(" TODOS LOS TESTS DE RADIO-OBSERVATORY-NETWORK PASARON (7/7)");
console.log("========================================================");
