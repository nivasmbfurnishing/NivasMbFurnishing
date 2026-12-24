"use client";

import { useEffect, useRef, useState } from "react";

const key = "nivas-music";
const level = 0.24;
const labels = {
  off: "Play NIVAS music",
  loading: "Cancel loading NIVAS music",
  playing: "Pause NIVAS music",
  error: "Music unavailable. Retry playback",
};

function createPlayer() {
  const context = new AudioContext({ sampleRate: 32000 });
  const volume = context.createGain();
  volume.gain.value = 0;
  const source = context.createBufferSource();
  source.loop = true;
  source.connect(volume).connect(context.destination);
  return { context, volume, source, request: new AbortController(), loading: false };
}

export function Ambience() {
  const [status, setStatus] = useState<keyof typeof labels>("off");
  const chooseMusic = useRef<(enabled: boolean) => void>(null);
  const active = status === "playing" || status === "loading";

  useEffect(() => {
    let enabled = false;
    try { enabled = localStorage.getItem(key) === "on"; } catch { /* Storage is optional. */ }

    let player: ReturnType<typeof createPlayer> | null = null;
    let fadeTimer: number | undefined;
    const available = () => enabled && !document.hidden && !document.querySelector(".viewer[open]");

    function dispose() {
      player?.request.abort();
      player?.source.disconnect();
      player?.volume.disconnect();
      void player?.context.close();
      player = null;
    }

    async function start() {
      if (!available()) return;
      clearTimeout(fadeTimer);
      player ??= createPlayer();
      const current = player;
      const { context, source, volume, request } = current;
      try {
        // A blocked resume can stay pending until a real user gesture. Wait
        // for permission before downloading audio or showing a playing state.
        await context.resume();
        if (player !== current || !available() || context.state !== "running" || current.loading) return;
        if (!source.buffer) {
          // A click can release both the initial and the gesture resume promises.
          current.loading = true;
          setStatus("loading");
          const response = await fetch("/audio/clavier-music-waltz-in-a-minor-chopin-268549.mp3", { signal: request.signal, priority: "low" });
          if (!response.ok) throw new Error("Track unavailable");
          const buffer = await context.decodeAudioData(await response.arrayBuffer());
          if (player !== current) return;
          source.buffer = buffer;
          source.start();
          current.loading = false;
        }
        if (!available()) return;
        volume.gain.setTargetAtTime(level, context.currentTime, .52);
        setStatus("playing");
      } catch (error) {
        if (player !== current || (error instanceof DOMException && error.name === "NotAllowedError")) return;
        throw error;
      }
    }

    function sync() {
      if (!available()) {
        if (player && !player.source.buffer) {
          dispose();
          setStatus("off");
        }
        else if (player) {
          player.volume.gain.cancelScheduledValues(player.context.currentTime);
          player.volume.gain.setValueAtTime(0, player.context.currentTime);
          void player.context.suspend();
        }
        return;
      }
      void start().catch(() => {
        dispose();
        enabled = false;
        setStatus("error");
      });
    }

    function unlock(event: Event) {
      if (!enabled || player?.context.state === "running") return;
      if (event.target instanceof Element && event.target.closest(".sound")) return;
      if (event instanceof KeyboardEvent && (event.repeat || event.ctrlKey || event.metaKey || event.altKey)) return;
      sync();
    }

    chooseMusic.current = (on) => {
      enabled = on;
      try { localStorage.setItem(key, on ? "on" : "off"); } catch { /* Private browsing. */ }
      if (on) return sync();

      setStatus("off");
      if (!player?.source.buffer) return dispose();
      const { context, volume } = player;
      volume.gain.setTargetAtTime(0, context.currentTime, .05);
      fadeTimer = window.setTimeout(() => { void context.suspend(); }, 300);
    };

    const frame = requestAnimationFrame(sync);
    document.addEventListener("click", unlock, true);
    document.addEventListener("keydown", unlock, true);
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("nivas:viewer", sync);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(fadeTimer);
      document.removeEventListener("click", unlock, true);
      document.removeEventListener("keydown", unlock, true);
      document.removeEventListener("visibilitychange", sync);
      document.removeEventListener("nivas:viewer", sync);
      dispose();
    };
  }, []);

  return (
    <button className="sound" type="button" title={labels[status]} aria-label={labels[status]}
      aria-pressed={active} onClick={() => chooseMusic.current?.(!active)}>
      <i /><i /><i /><i /><i />
      <span role="status" className="sr-only">{status === "error" ? labels.error : ""}</span>
    </button>
  );
}
