/**
 * SEGARA-NAV — Fondasi Offline-First (Local Cache, GPS Satelit, & Alarm Darurat)
 * Bekerja 100% di sisi klien (Browser / PWA / WebView) tanpa membutuhkan sinyal internet.
 */

const SegaraOfflineGuard = (() => {
  const STORAGE_KEY = "segaranav_offline_snapshot_v1";
  let audioCtx = null;
  let gpsWatchId = null;
  let alarmInterval = null;
  let isAlarmMutedByUser = false;
  let activeSeverity = null;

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

  // 2. ALARM BROWSER & WEBVIEW (Sirine Berkelanjutan + Popup Konfirmasi + Getar HP)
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

  function playBuzzerPulse(severity = "DANGER") {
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

      const toneSelect = document.getElementById("alarmToneSelect");
      const toneType = toneSelect ? toneSelect.value : "siren";
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const t0 = audioCtx.currentTime;

      if (toneType === "foghorn") {
        // Klakson Kabut Kapal (Foghorn Berat)
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(severity === "DANGER" ? 165 : 195, t0);
        osc.frequency.linearRampToValueAtTime(severity === "DANGER" ? 148 : 178, t0 + 1.0);
        gain.gain.setValueAtTime(0.001, t0);
        gain.gain.exponentialRampToValueAtTime(0.32, t0 + 0.08);
        gain.gain.setValueAtTime(0.32, t0 + 0.9);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + 1.08);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(t0);
        osc.stop(t0 + 1.1);
      } else if (toneType === "sonar") {
        // Buzzer Sonar Radar Cepat (Double Ping)
        osc.type = "sine";
        osc.frequency.setValueAtTime(1320, t0);
        osc.frequency.setValueAtTime(1580, t0 + 0.22);
        gain.gain.setValueAtTime(0.001, t0);
        gain.gain.exponentialRampToValueAtTime(0.3, t0 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.16);
        gain.gain.setValueAtTime(0.001, t0 + 0.21);
        gain.gain.exponentialRampToValueAtTime(0.3, t0 + 0.23);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.42);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.45);
      } else {
        // Default: Sirine Darurat Maritim (Hi-Lo Sweep)
        if (severity === "DANGER") {
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(680, t0);
          osc.frequency.linearRampToValueAtTime(1020, t0 + 0.35);
          osc.frequency.linearRampToValueAtTime(680, t0 + 0.7);
          osc.frequency.linearRampToValueAtTime(1020, t0 + 1.05);
          gain.gain.setValueAtTime(0.24, t0);
          gain.gain.exponentialRampToValueAtTime(0.001, t0 + 1.2);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(t0);
          osc.stop(t0 + 1.2);
        } else {
          osc.type = "triangle";
          osc.frequency.setValueAtTime(520, t0);
          osc.frequency.setValueAtTime(680, t0 + 0.3);
          gain.gain.setValueAtTime(0.18, t0);
          gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.65);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(t0);
          osc.stop(t0 + 0.65);
        }
      }
    } catch (err) {
      console.info("[SegaraOfflineGuard] Audio menunggu interaksi klik pengguna:", err.message);
    }
  }

  function triggerAlarm(severity = "DANGER", customMessage = "") {
    if (isAlarmMutedByUser && activeSeverity === severity) return;
    activeSeverity = severity;

    const modal = document.getElementById("alarmModal");
    const modalText = document.getElementById("alarmModalText");
    if (modal) {
      if (modalText) {
        modalText.textContent =
          customMessage ||
          (severity === "DANGER"
            ? "BAHAYA! Kapal memasuki Zona KRB / Eksklusi Kawah. Segera ubah haluan keluar dari zona bahaya!"
            : "WASPADA! Kapal berada di jalur sebaran abu vulkanik VONA. Tutup ventilasi mesin & aktifkan radar kabut.");
      }
      modal.style.display = "flex";
    }

    if (alarmInterval) return;

    playBuzzerPulse(severity);
    alarmInterval = setInterval(() => {
      playBuzzerPulse(activeSeverity || severity);
    }, 1300);
  }

  function stopAlarm(byUser = false) {
    if (alarmInterval) {
      clearInterval(alarmInterval);
      alarmInterval = null;
    }
    if (byUser) {
      isAlarmMutedByUser = true;
    } else {
      isAlarmMutedByUser = false;
      activeSeverity = null;
    }
    const modal = document.getElementById("alarmModal");
    if (modal) {
      modal.style.display = "none";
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

  document.addEventListener("DOMContentLoaded", () => {
    const btnStop = document.getElementById("btnStopAlarm");
    if (btnStop) {
      btnStop.addEventListener("click", () => stopAlarm(true));
    }

    const toneSelect = document.getElementById("alarmToneSelect");
    if (toneSelect) {
      toneSelect.addEventListener("change", () => {
        playBuzzerPulse(activeSeverity || "DANGER");
      });
    }
  });

  return {
    saveSnapshot,
    loadSnapshot,
    unlockAudioContext,
    triggerAlarm,
    stopAlarm,
    startSatelliteTracking,
    stopSatelliteTracking
  };
})();