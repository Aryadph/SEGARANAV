/**
 * SEGARA-NAV — Fondasi Offline-First (Local Cache, GPS Satelit, & Alarm Darurat)
 * Bekerja 100% di sisi klien (Browser / PWA / WebView) tanpa membutuhkan sinyal internet.
 */

const SegaraOfflineGuard = (() => {
  const STORAGE_KEY = "segaranav_offline_snapshot_v1";
  let audioCtx = null;
  let lastAlarmTime = 0;
  let gpsWatchId = null;

  // 1. LOCAL CACHE (Penyimpanan Zona Bahaya di Memori Perangkat)
  function saveSnapshot(volcanoKey, data) {
    try {
      const store = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      store[volcanoKey] = {
        savedAt: new Date().toLocaleString("id-ID"),
        timestamp: Date.now(),
        level: data.level,
        ashDir: data.ashDir,
        ashReach: data.ashReach,
        liveMagmaInfo: data.liveMagmaInfo || null,
        overpassRoutes: Array.isArray(data.overpassRoutes) ? data.overpassRoutes : []
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      return true;
    } catch (err) {
      console.warn("[SegaraOfflineGuard] Gagal menyimpan snapshot ke localStorage:", err);
      return false;
    }
  }

  function loadSnapshot(volcanoKey) {
    try {
      const store = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return store[volcanoKey] || null;
    } catch (err) {
      console.warn("[SegaraOfflineGuard] Gagal membaca snapshot:", err);
      return null;
    }
  }

  // 2. ALARM BROWSER (Sirine Web Audio API + Getar HP)
  function unlockAudioContext() {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }
    } catch (_) {}
  }

  function triggerAlarm(severity = "DANGER") {
    const now = Date.now();
    if (now - lastAlarmTime < 5000) return;
    lastAlarmTime = now;

    if ("vibrate" in navigator) {
      if (severity === "DANGER") {
        navigator.vibrate([500, 150, 500, 150, 800]);
      } else {
        navigator.vibrate([250, 150, 250]);
      }
    }

    try {
      unlockAudioContext();
      if (!audioCtx) return;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const t0 = audioCtx.currentTime;

      if (severity === "DANGER") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(680, t0);
        osc.frequency.linearRampToValueAtTime(1020, t0 + 0.35);
        osc.frequency.linearRampToValueAtTime(680, t0 + 0.7);
        osc.frequency.linearRampToValueAtTime(1020, t0 + 1.05);
        gain.gain.setValueAtTime(0.2, t0);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + 1.25);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(t0);
        osc.stop(t0 + 1.25);
      } else {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(520, t0);
        osc.frequency.setValueAtTime(640, t0 + 0.25);
        gain.gain.setValueAtTime(0.15, t0);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.55);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.55);
      }
    } catch (err) {
      console.info("[SegaraOfflineGuard] Audio menunggu interaksi klik pengguna:", err.message);
    }
  }

  // 3. GPS SATELIT OFFLINE (Pelacakan Berkelanjutan watchPosition)
  function startSatelliteTracking(onPositionUpdate, onTrackingError) {
    if (!("geolocation" in navigator)) {
      if (onTrackingError) onTrackingError("Perangkat tidak mendukung GPS.");
      return false;
    }

    unlockAudioContext();

    if (gpsWatchId !== null) {
      navigator.geolocation.clearWatch(gpsWatchId);
    }

    gpsWatchId = navigator.geolocation.watchPosition(
      (pos) => {
        const coords = {
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
          accuracyM: pos.coords.accuracy,
          speedKnots: pos.coords.speed ? (pos.coords.speed * 1.94384).toFixed(1) : "0.0",
          timestamp: pos.timestamp
        };
        if (onPositionUpdate) onPositionUpdate(coords);
      },
      (err) => {
        if (onTrackingError) onTrackingError(err.message || "Gagal mengunci sinyal satelit GPS.");
      },
      {
        enableHighAccuracy: true,
        maximumAge: 3000,
        timeout: 10000
      }
    );

    return true;
  }

  function stopSatelliteTracking() {
    if (gpsWatchId !== null && "geolocation" in navigator) {
      navigator.geolocation.clearWatch(gpsWatchId);
      gpsWatchId = null;
    }
  }

  return {
    saveSnapshot,
    loadSnapshot,
    unlockAudioContext,
    triggerAlarm,
    startSatelliteTracking,
    stopSatelliteTracking
  };
})();