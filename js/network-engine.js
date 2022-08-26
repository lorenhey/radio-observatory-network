/**
 * network-engine.js — Motor determinista de coordinación federada para radio-observatory-network.
 *
 * Implementa:
 * - Astrometría posicional (Fecha Juliana, GMST, LST, Alt/Az, terminador solar).
 * - Separación geodésica entre observatorios (diversidad geográfica y discriminación de RFI).
 * - Emparejador explicable de capacidades (MATCH / CONDITIONAL / NO_MATCH).
 * - Soberanía local de nodos (políticas, interlocks) y cola Store-and-Forward.
 * - Exportación de manifiesto público con respeto estricto de privacidad de ubicación.
 *
 * Alcance: una red federada de observatorios independientes NO constituye un interferómetro
 * ni requiere coherencia de fase entre estaciones.
 */

class AstroPosEngine {
  static DEG2RAD = Math.PI / 180;
  static RAD2DEG = 180 / Math.PI;

  /**
   * Fecha Juliana (JD) a partir de un instante UTC.
   */
  static dateToJulianDate(date) {
    const d = new Date(date);
    return (d.getTime() / 86400000) + 2440587.5;
  }

  /**
   * Tiempo Sidéreo Medio de Greenwich (GMST) en grados [0, 360).
   */
  static calculateGMST(date) {
    const jd = this.dateToJulianDate(date);
    const d = jd - 2451545.0; // Días julianos desde J2000.0
    let gmst = 280.46061837 + 360.98564736629 * d;
    gmst = ((gmst % 360) + 360) % 360;
    return gmst;
  }

  /**
   * Tiempo Sidéreo Local (LST) en horas [0, 24).
   * LST(deg) = GMST + longitudeDeg (Este positivo).
   */
  static calculateLST(date, longitudeDeg) {
    const gmst = this.calculateGMST(date);
    let lstDeg = gmst + Number(longitudeDeg);
    lstDeg = ((lstDeg % 360) + 360) % 360;
    return lstDeg / 15.0;
  }

  /**
   * Coordenadas horizontales locales (Altura y Azimut desde Norte hacia Este).
   * haHours: ángulo horario H = LST - RA en horas.
   */
  static calculateAltAz(latDeg, decDeg, haHours, minElevationDeg = 15.0) {
    const phi = Number(latDeg) * this.DEG2RAD;
    const delta = Number(decDeg) * this.DEG2RAD;
    const h = (Number(haHours) * 15.0) * this.DEG2RAD;

    const sinAlt = Math.sin(phi) * Math.sin(delta) + Math.cos(phi) * Math.cos(delta) * Math.cos(h);
    const altRad = Math.asin(Math.max(-1, Math.min(1, sinAlt)));
    const altDeg = altRad * this.RAD2DEG;

    const cosAlt = Math.cos(altRad);
    const cosPhi = Math.cos(phi);
    let azDeg = 0;
    if (cosAlt > 1e-6 && Math.abs(cosPhi) > 1e-9) {
      const cosAz = (Math.sin(delta) - Math.sin(phi) * sinAlt) / (cosPhi * cosAlt);
      const sinAz = (-Math.cos(delta) * Math.sin(h)) / cosAlt;
      azDeg = Math.atan2(sinAz, cosAz) * this.RAD2DEG;
      azDeg = ((azDeg % 360) + 360) % 360;
    }

    return {
      altitudeDeg: Math.round(altDeg * 100) / 100,
      azimuthDeg: Math.round(azDeg * 100) / 100,
      isVisible: altDeg >= Number(minElevationDeg)
    };
  }

  /**
   * Distancia geodésica de gran círculo (km) entre dos sitios.
   * Útil para cuantificar diversidad geográfica y separación de RFI local;
   * no implica operación interferométrica.
   */
  static baselineDistanceKm(lat1, lon1, lat2, lon2) {
    const R = 6371.0;
    const dLat = (lat2 - lat1) * this.DEG2RAD;
    const dLon = (lon2 - lon1) * this.DEG2RAD;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * this.DEG2RAD) *
        Math.cos(lat2 * this.DEG2RAD) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c);
  }

  /**
   * Punto subsolar aproximado (efeméride solar de baja precisión, ~0.01° entre 1950 y 2050).
   */
  static calculateSubsolarPoint(date) {
    const jd = this.dateToJulianDate(date);
    const n = jd - 2451545.0;
    const L = ((280.460 + 0.9856474 * n) % 360 + 360) % 360;
    const g = ((357.528 + 0.9856003 * n) % 360 + 360) % 360;
    const gRad = g * this.DEG2RAD;

    const lambdaDeg = L + 1.915 * Math.sin(gRad) + 0.020 * Math.sin(2 * gRad);
    const lambdaRad = lambdaDeg * this.DEG2RAD;
    const epsilonRad = (23.439 - 0.0000004 * n) * this.DEG2RAD;

    const sinDec = Math.sin(epsilonRad) * Math.sin(lambdaRad);
    const decRad = Math.asin(Math.max(-1, Math.min(1, sinDec)));
    const decDeg = decRad * this.RAD2DEG;

    let raDeg = Math.atan2(Math.cos(epsilonRad) * Math.sin(lambdaRad), Math.cos(lambdaRad)) * this.RAD2DEG;
    raDeg = ((raDeg % 360) + 360) % 360;

    const gmst = this.calculateGMST(date);
    let lonDeg = ((raDeg - gmst) % 360 + 540) % 360 - 180;

    return {
      latitudeDeg: Math.round(decDeg * 100) / 100,
      longitudeDeg: Math.round(lonDeg * 100) / 100,
      raHours: Math.round((raDeg / 15.0) * 1000) / 1000,
      decDeg: Math.round(decDeg * 100) / 100
    };
  }

  /**
   * Curva del terminador solar geométrico (Alt_sol = 0°) para un instante UTC.
   */
  static calculateTerminatorCurve(date, stepLonDeg = 4) {
    const subsolar = this.calculateSubsolarPoint(date);
    const decRad = subsolar.latitudeDeg * this.DEG2RAD;
    const tanDec = Math.tan(decRad);
    const points = [];

    for (let lon = -180; lon <= 180; lon += stepLonDeg) {
      const hRad = (lon - subsolar.longitudeDeg) * this.DEG2RAD;
      let latDeg;
      if (Math.abs(tanDec) < 1e-4) {
        latDeg = Math.cos(hRad) >= 0 ? -89.5 : 89.5;
      } else {
        latDeg = Math.atan(-Math.cos(hRad) / tanDec) * this.RAD2DEG;
      }
      points.push({ lon, lat: latDeg });
    }

    return { subsolar, points };
  }

  /**
   * Visibilidad horaria (00:00 a 24:00 UTC del día de referencia) para un nodo y objetivo.
   */
  static compute24hVisibility(node, targetReq, baseUtcDate, stepMinutes = 30) {
    const coords = FederationCoordinator.resolveCoordinates(node);
    if (coords.latitude === null || coords.longitude === null) {
      return { samples: [], visibleHours: 0, maxAltitudeDeg: null, transitHourUtc: null };
    }

    const minEl = Number(node.minElevationDeg ?? 15.0);
    const d = new Date(baseUtcDate);
    const dayStartMs = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 0, 0, 0);

    const samples = [];
    let visibleSteps = 0;
    let maxAlt = -90;
    let transitHour = null;

    const totalSteps = Math.floor((24 * 60) / stepMinutes);
    for (let i = 0; i <= totalSteps; i++) {
      const hourUtc = (i * stepMinutes) / 60;
      const sampleDate = new Date(dayStartMs + i * stepMinutes * 60000);
      const lst = this.calculateLST(sampleDate, coords.longitude);
      const ha = (lst - Number(targetReq.raHours) + 24) % 24;
      const horiz = this.calculateAltAz(coords.latitude, Number(targetReq.decDeg), ha, minEl);

      samples.push({
        hourUtc,
        altitudeDeg: horiz.altitudeDeg,
        azimuthDeg: horiz.azimuthDeg,
        visible: horiz.isVisible
      });

      if (i < totalSteps && horiz.isVisible) {
        visibleSteps += 1;
      }
      if (horiz.altitudeDeg > maxAlt) {
        maxAlt = horiz.altitudeDeg;
        transitHour = hourUtc;
      }
    }

    return {
      samples,
      visibleHours: Math.round(((visibleSteps * stepMinutes) / 60) * 10) / 10,
      maxAltitudeDeg: Math.round(maxAlt * 10) / 10,
      transitHourUtc: transitHour
    };
  }
}

class FederationCoordinator {
  static resolveCoordinates(node) {
    const lat = node.latitude !== undefined ? node.latitude : node.lat;
    const lon = node.longitude !== undefined ? node.longitude : node.lon;
    return {
      latitude: lat === null || lat === undefined ? null : Number(lat),
      longitude: lon === null || lon === undefined ? null : Number(lon)
    };
  }

  static resolveClockPrecisionMs(node) {
    if (node.clockPrecisionMs !== undefined && node.clockPrecisionMs !== null) {
      return Number(node.clockPrecisionMs);
    }
    if (node.clockPrecisionUs !== undefined && node.clockPrecisionUs !== null) {
      return Number(node.clockPrecisionUs) / 1000.0;
    }
    if (node.clockUs !== undefined && node.clockUs !== null) {
      return Number(node.clockUs) / 1000.0;
    }
    return null;
  }

  static checkLocalRfiOverlap(node, frequencyMhz) {
    const bands = Array.isArray(node.knownRfiBandsMhz) ? node.knownRfiBandsMhz : [];
    const f = Number(frequencyMhz);
    for (const band of bands) {
      if (f >= band.minMhz && f <= band.maxMhz) {
        return band;
      }
    }
    return null;
  }

  /**
   * Emparejador explicable de capacidades (Capability Matcher).
   * Devuelve MATCH, CONDITIONAL o NO_MATCH con razones auditables.
   */
  static matchNodeForTarget(node, targetReq, currentUtcDate, lang = "es") {
    const en = lang === "en";
    const issues = [];
    const warnings = [];
    const coords = this.resolveCoordinates(node);
    const minEl = Number(node.minElevationDeg ?? 15.0);

    // 1. Estado registrado de la estación
    if (node.status === "OFFLINE") {
      issues.push(en ? "Station offline in registry" : "Estación fuera de servicio en el registro");
    } else if (node.status === "WEATHER_ALERT") {
      issues.push(en ? "Weather alert reported (wind or storm)" : "Alerta meteorológica reportada (viento o tormenta)");
    } else if (node.status === "MAINTENANCE") {
      issues.push(en ? "Station declared in maintenance" : "Estación declarada en mantenimiento");
    }

    // 2. Cobertura de frecuencia
    const fReq = Number(targetReq.frequencyMhz);
    if (fReq < Number(node.freqMinMhz) || fReq > Number(node.freqMaxMhz)) {
      issues.push(
        en
          ? `Frequency out of band (${fReq} MHz outside [${node.freqMinMhz}, ${node.freqMaxMhz}] MHz)`
          : `Frecuencia fuera de banda (${fReq} MHz fuera de [${node.freqMinMhz}, ${node.freqMaxMhz}] MHz)`
      );
    }

    // 3. Modo de observación (si el nodo declara modos y la solicitud pide uno)
    if (targetReq.mode && Array.isArray(node.modes) && node.modes.length > 0) {
      if (!node.modes.includes(targetReq.mode)) {
        issues.push(
          en
            ? `Mode '${targetReq.mode}' not supported (available: ${node.modes.join(", ")})`
            : `Modo '${targetReq.mode}' no soportado (disponibles: ${node.modes.join(", ")})`
        );
      }
    }

    // 4. Visibilidad y altura sobre el horizonte local
    let lst = null;
    let haSigned = null;
    let horiz = { altitudeDeg: null, azimuthDeg: null, isVisible: false };

    if (coords.latitude === null || coords.longitude === null) {
      issues.push(en ? "Station coordinates unknown; cannot compute visibility" : "Coordenadas de estación desconocidas; no es posible calcular visibilidad");
    } else {
      lst = AstroPosEngine.calculateLST(currentUtcDate, coords.longitude);
      const ha = (lst - Number(targetReq.raHours) + 24) % 24;
      haSigned = ha > 12 ? ha - 24 : ha;
      horiz = AstroPosEngine.calculateAltAz(coords.latitude, Number(targetReq.decDeg), ha, minEl);

      if (horiz.altitudeDeg < minEl) {
        issues.push(
          en
            ? `Below local horizon (Alt ${horiz.altitudeDeg.toFixed(1)}° < ${minEl.toFixed(1)}°)`
            : `Bajo el horizonte local (Alt ${horiz.altitudeDeg.toFixed(1)}° < ${minEl.toFixed(1)}°)`
        );
      }
    }

    // 5. Incertidumbre de reloj (marcado de tiempo entre estaciones independientes)
    const nodeClockMs = this.resolveClockPrecisionMs(node);
    let conditionalClock = false;

    if (targetReq.maxClockUncertaintyMs !== undefined && targetReq.maxClockUncertaintyMs !== null && targetReq.maxClockUncertaintyMs !== "") {
      const reqMs = Number(targetReq.maxClockUncertaintyMs);
      if (nodeClockMs === null) {
        conditionalClock = true;
        warnings.push(
          en
            ? `Local clock precision UNKNOWN (request requires ±${reqMs} ms)`
            : `Precisión de reloj local DESCONOCIDA (solicitud pide ±${reqMs} ms)`
        );
      } else if (nodeClockMs > reqMs) {
        issues.push(
          en
            ? `Insufficient clock precision (±${nodeClockMs} ms > ±${reqMs} ms required)`
            : `Reloj insuficiente (±${nodeClockMs} ms > ±${reqMs} ms requeridos)`
        );
      }
    } else if (targetReq.requiresInterferometry) {
      // Compatibilidad hacia atrás con llamadas heredadas que pasen requiresInterferometry
      const clockUs = nodeClockMs !== null ? nodeClockMs * 1000.0 : null;
      if (clockUs === null || clockUs > 5.0) {
        issues.push(en ? "Insufficient clock precision for high-precision reference (< 5 µs)" : "Precisión de reloj insuficiente para referencia de alta precisión (< 5 µs)");
      }
    }

    // 6. Superposición con banda RFI local declarada (advertencia no bloqueante)
    const rfiBand = this.checkLocalRfiOverlap(node, fReq);
    if (rfiBand) {
      const rfiSrc = en && rfiBand.sourceEn ? rfiBand.sourceEn : rfiBand.source;
      warnings.push(
        en
          ? `Known local RFI in ${rfiBand.minMhz}–${rfiBand.maxMhz} MHz (${rfiSrc}); requires multi-site cross-check`
          : `RFI local conocido en ${rfiBand.minMhz}–${rfiBand.maxMhz} MHz (${rfiBand.source}); requiere contraste multi-sitio`
      );
    }

    let matchType = "NO_MATCH";
    if (issues.length === 0) {
      matchType = conditionalClock ? "CONDITIONAL" : "MATCH";
    }

    const eligible = matchType === "MATCH" || matchType === "CONDITIONAL";
    return {
      nodeId: node.id,
      nodeName: node.name,
      eligible,
      matchType,
      issues,
      warnings,
      hasLocalRfiOverlap: Boolean(rfiBand),
      rfiBand,
      altitudeDeg: horiz.altitudeDeg,
      azimuthDeg: horiz.azimuthDeg,
      lstHours: lst !== null ? Math.round(lst * 100) / 100 : null,
      haHours: haSigned !== null ? Math.round(haSigned * 100) / 100 : null
    };
  }

  /**
   * Genera propuestas de observación (PROPOSED) para los nodos elegibles o condicionales.
   * El coordinador únicamente propone; no fuerza ejecución.
   */
  static scheduleCampaign(nodes, campaign, currentUtcDate, lang = "es") {
    const proposals = [];
    const durationMin = Number(campaign.target.durationMin ?? Math.round((campaign.target.integrationSec || 600) / 60));
    const dataPolicy = campaign.dataPolicy || "CAMPAIGN";

    nodes.forEach((node) => {
      const match = this.matchNodeForTarget(node, campaign.target, currentUtcDate, lang);
      if (match.eligible) {
        proposals.push({
          jobId: `JOB_${campaign.id}_${node.id}`,
          campaignId: campaign.id,
          campaignName: campaign.name,
          nodeId: node.id,
          nodeName: node.name,
          targetName: campaign.target.name,
          frequencyMhz: Number(campaign.target.frequencyMhz),
          integrationSec: campaign.target.integrationSec || durationMin * 60,
          durationMin,
          dataPolicy,
          altitudeDeg: match.altitudeDeg,
          azimuthDeg: match.azimuthDeg,
          matchType: match.matchType,
          warnings: match.warnings,
          hasLocalRfiOverlap: match.hasLocalRfiOverlap,
          status: "PROPOSED", // PROPOSED -> ACCEPTED / DECLINED -> RUNNING -> VALIDATING -> QUEUED_LOCAL / PUBLISHED
          qcResult: "NOT_RUN",
          declineReason: null,
          localSyncState: "PENDING",
          progressPct: 0
        });
      }
    });

    return proposals;
  }

  /**
   * Calcula separaciones geodésicas entre estaciones elegibles para evaluar
   * diversidad geográfica y discriminación de RFI local.
   * Respeta LocationPrivacy.PRIVATE omitiendo distancias que permitirían trilaterar el sitio.
   */
  static computeSiteSeparations(nodes, participantIds, lang = "es") {
    const en = lang === "en";
    const selected = nodes.filter((n) => participantIds.includes(n.id));
    const pairs = [];

    for (let i = 0; i < selected.length; i++) {
      for (let j = i + 1; j < selected.length; j++) {
        const a = selected[i];
        const b = selected[j];
        const aPrivate = a.locationPrivacy === "PRIVATE";
        const bPrivate = b.locationPrivacy === "PRIVATE";

        if (aPrivate || bPrivate) {
          pairs.push({
            nodeA: a.id,
            nodeB: b.id,
            distanceKm: null,
            deltaLonDeg: null,
            redacted: true,
            note: en ? "Redacted to preserve location privacy (PRIVATE)" : "Omitido para preservar privacidad de ubicación (PRIVATE)"
          });
          continue;
        }

        const cA = this.resolveCoordinates(a);
        const cB = this.resolveCoordinates(b);
        const approx = a.locationPrivacy === "PUBLIC_APPROXIMATE" || b.locationPrivacy === "PUBLIC_APPROXIMATE";
        const dist = AstroPosEngine.baselineDistanceKm(cA.latitude, cA.longitude, cB.latitude, cB.longitude);
        let dLon = Math.abs(cA.longitude - cB.longitude);
        if (dLon > 180) dLon = 360 - dLon;

        pairs.push({
          nodeA: a.id,
          nodeB: b.id,
          distanceKm: dist,
          deltaLonDeg: Math.round(dLon * 10) / 10,
          redacted: false,
          approximate: approx,
          note: approx
            ? (en ? "Approximate (includes node with PUBLIC_APPROXIMATE privacy)" : "Aproximado (incluye nodo con privacidad PUBLIC_APPROXIMATE)")
            : (en ? "Geodesic separation" : "Separación geodésica")
        });
      }
    }

    return pairs;
  }

  /**
   * Construye el manifiesto público de campaña aplicando las políticas de privacidad
   * de ubicación (PUBLIC_EXACT, PUBLIC_APPROXIMATE, PRIVATE).
   */
  static buildPublicManifest(campaign, nodes, matchResults, jobs, utcDate) {
    const sanitizedNodes = nodes.map((node) => {
      const coords = this.resolveCoordinates(node);
      const privacy = node.locationPrivacy || "PUBLIC_EXACT";
      let exportedLocation;

      if (privacy === "PRIVATE") {
        exportedLocation = {
          privacy: "PRIVATE",
          latitude: null,
          longitude: null,
          location_redacted: true
        };
      } else if (privacy === "PUBLIC_APPROXIMATE") {
        exportedLocation = {
          privacy: "PUBLIC_APPROXIMATE",
          latitude: coords.latitude !== null ? Math.round(coords.latitude * 2) / 2 : null,
          longitude: coords.longitude !== null ? Math.round(coords.longitude * 2) / 2 : null,
          precision_note: "rounded_0.5_deg"
        };
      } else {
        exportedLocation = {
          privacy: "PUBLIC_EXACT",
          latitude: coords.latitude,
          longitude: coords.longitude
        };
      }

      return {
        node_id: node.id,
        name: node.name,
        organization: node.organization || "UNKNOWN",
        country: node.country,
        configuration_epoch: node.configEpoch || "UNKNOWN",
        location: exportedLocation,
        frequency_mhz: [node.freqMinMhz, node.freqMaxMhz],
        modes: node.modes || [],
        clock_precision_ms: this.resolveClockPrecisionMs(node),
        known_rfi_bands_mhz: node.knownRfiBandsMhz || []
      };
    });

    return {
      schema: "radio-observatory-network/campaign-manifest/v1",
      generated_utc: new Date(utcDate).toISOString(),
      federation_scope: {
        interferometry: false,
        phase_coherence_required: false,
        coordinator_authority: "propose_only"
      },
      campaign: {
        id: campaign.id,
        name: campaign.name,
        data_policy: campaign.dataPolicy || "CAMPAIGN",
        target: campaign.target
      },
      nodes: sanitizedNodes,
      capability_matching: matchResults.map((m) => ({
        node_id: m.nodeId,
        result: m.matchType,
        eligible: m.eligible,
        altitude_deg: m.altitudeDeg,
        azimuth_deg: m.azimuthDeg,
        issues: m.issues,
        warnings: m.warnings
      })),
      jobs: jobs.map((j) => ({
        job_id: j.jobId,
        node_id: j.nodeId,
        status: j.status,
        qc_result: j.qcResult,
        decline_reason: j.declineReason,
        local_sync_state: j.localSyncState
      }))
    };
  }
}

class NodeAgentEngine {
  /**
   * Evaluación soberana del nodo local sobre una propuesta del coordinador.
   * El coordinador nunca puede anular interlocks, mantenimiento ni política local.
   */
  static evaluateProposal(node, job, lang = "es") {
    const en = lang === "en";
    const controls = node.localControls || {};

    if (controls.maintenanceLock) {
      return {
        ...job,
        status: "DECLINED",
        declineReason: en ? "Local maintenance lock active" : "Bloqueo local de mantenimiento activo",
        localSyncState: "DECLINED_LOCAL",
        progressPct: 0
      };
    }

    if (controls.weatherInterlock) {
      return {
        ...job,
        status: "DECLINED",
        declineReason: en ? "Local weather interlock (wind / storm)" : "Interlock meteorológico local (viento / tormenta)",
        localSyncState: "DECLINED_LOCAL",
        progressPct: 0
      };
    }

    if (controls.allowPublicData === false && job.dataPolicy === "PUBLIC") {
      return {
        ...job,
        status: "DECLINED",
        declineReason: en ? "Local policy declines PUBLIC data campaigns" : "Política local rechaza campañas con datos PUBLIC",
        localSyncState: "DECLINED_LOCAL",
        progressPct: 0
      };
    }

    if (controls.maxDurationMin && job.durationMin > controls.maxDurationMin) {
      return {
        ...job,
        status: "DECLINED",
        declineReason: en
          ? `Duration ${job.durationMin} min exceeds local policy (max. ${controls.maxDurationMin} min)`
          : `Duración ${job.durationMin} min excede política local (máx. ${controls.maxDurationMin} min)`,
        localSyncState: "DECLINED_LOCAL",
        progressPct: 0
      };
    }

    return {
      ...job,
      status: "ACCEPTED",
      declineReason: null,
      localSyncState: controls.networkLink === "OFFLINE_STORE_FORWARD" ? "ACCEPTED_LOCAL_OFFLINE" : "ACCEPTED",
      progressPct: 25
    };
  }

  /**
   * Ejecución y validación QC local. Sobrevive pérdida de conectividad mediante Store-and-Forward.
   */
  static executeLocalJob(node, job, lang = "es") {
    const en = lang === "en";
    if (job.status !== "ACCEPTED") {
      return job;
    }

    const controls = node.localControls || {};
    // Verificación pre-ejecución de seguridad local (no delegable)
    if (controls.maintenanceLock || controls.weatherInterlock) {
      return {
        ...job,
        status: "CANCELLED",
        declineReason: controls.maintenanceLock
          ? (en ? "Cancelled pre-execution: maintenance lock" : "Cancelado pre-ejecución: bloqueo de mantenimiento")
          : (en ? "Cancelled pre-execution: weather interlock" : "Cancelado pre-ejecución: interlock meteorológico"),
        qcResult: "NOT_RUN",
        localSyncState: "CANCELLED_LOCAL",
        progressPct: 0
      };
    }

    const qcResult = job.hasLocalRfiOverlap ? "WARN_LOCAL_RFI" : "PASS";
    const isOffline = controls.networkLink === "OFFLINE_STORE_FORWARD";

    return {
      ...job,
      status: isOffline ? "QUEUED_LOCAL" : "PUBLISHED",
      qcResult,
      localSyncState: isOffline ? "QUEUED_OFFLINE" : "SYNCED",
      progressPct: 100
    };
  }

  /**
   * Sincroniza la cola local Store-and-Forward de los nodos que recuperaron enlace de red.
   */
  static syncQueuedJobs(nodesById, jobs) {
    const syncedIds = [];
    const stillOfflineIds = [];

    const updated = jobs.map((job) => {
      if (job.status !== "QUEUED_LOCAL") {
        return job;
      }
      const node = nodesById[job.nodeId];
      const isOffline = node?.localControls?.networkLink === "OFFLINE_STORE_FORWARD";
      if (isOffline) {
        stillOfflineIds.push(job.nodeId);
        return job;
      }
      syncedIds.push(job.nodeId);
      return {
        ...job,
        status: "PUBLISHED",
        localSyncState: "SYNCED"
      };
    });

    return { jobs: updated, syncedIds, stillOfflineIds };
  }
}

// Exportación compatible con Node.js y navegador
if (typeof module !== "undefined" && module.exports) {
  module.exports = { AstroPosEngine, FederationCoordinator, NodeAgentEngine };
}
